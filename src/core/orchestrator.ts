import { nanoid } from "nanoid";
import type {
  AgentId,
  AgentMessage,
  IdeaEvaluation,
  OrchestratorConfig,
  ResultPayload,
  SkillId,
  TaskPayload,
} from "./types.js";
import { IdeaEvaluationSchema } from "./types.js";
import { AgentRegistry } from "./agent-registry.js";
import { MemoryBus } from "./memory-bus.js";
import { complete, completeJson } from "./llm.js";
import { logger } from "./logger.js";

const DEFAULT_CONFIG: OrchestratorConfig = {
  model: "claude-sonnet-4-20250514",
  maxConcurrentAgents: 3,
  memoryDir: "./.agent-memory",
  verbose: false,
};

export class Orchestrator {
  readonly registry: AgentRegistry;
  readonly memory: MemoryBus;
  private config: OrchestratorConfig;
  private messageLog: AgentMessage[] = [];

  constructor(
    registry: AgentRegistry,
    config: Partial<OrchestratorConfig> = {},
  ) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.registry = registry;
    this.memory = new MemoryBus(this.config.memoryDir);
  }

  async init(): Promise<void> {
    await this.memory.init();
    logger.info("Orchestrator initialized");
  }

  // ── Entry point: Voice Dump → Idea Evaluator → Agent delegation ───
  async processIdea(voiceDump: string): Promise<IdeaEvaluation> {
    logger.info("Processing voice dump → idea evaluation");

    this.memory.set("global", "voice-dump", voiceDump);

    const evaluation = await completeJson<IdeaEvaluation>({
      model: this.config.model,
      system: IDEA_EVALUATOR_PROMPT,
      prompt: voiceDump,
    });

    const parsed = IdeaEvaluationSchema.parse(evaluation);
    this.memory.set("global", "idea-evaluation", parsed);
    await this.memory.flush();

    logger.info(
      { verdict: parsed.verdict, delegations: parsed.delegations.length },
      "Idea evaluated",
    );

    if (parsed.verdict === "kill") {
      logger.warn("Idea killed — no delegations will be sent");
      return parsed;
    }

    // Delegate to agents
    for (const delegation of parsed.delegations) {
      await this.delegateToAgent(
        delegation.agent,
        delegation.task,
        delegation.priority,
      );
    }

    return parsed;
  }

  // ── Run a specific skill on an agent ──────────────────────────────
  async runSkill(
    skillId: SkillId,
    input: string,
    context?: Record<string, unknown>,
  ): Promise<string> {
    const skill = this.registry.getSkill(skillId);
    if (!skill) throw new Error(`Unknown skill: ${skillId}`);

    const agent = this.registry.getAgent(skill.agent);
    if (!agent) throw new Error(`Unknown agent: ${skill.agent}`);

    const memoryContext = this.memory.contextFor(skill.agent);

    const result = await complete({
      model: this.config.model,
      system: [
        agent.systemPrompt,
        skill.systemPrompt,
        "## Current context from memory:",
        memoryContext,
        context ? `## Additional context:\n${JSON.stringify(context)}` : "",
      ].join("\n\n"),
      prompt: input,
    });

    // Store result in memory
    this.memory.set(skill.agent, `skill:${skillId}:latest`, {
      input,
      result,
      timestamp: Date.now(),
    });
    await this.memory.flush();

    this.log({
      from: skill.agent,
      to: "orchestrator",
      type: "result",
      payload: {
        kind: "result",
        status: "success",
        data: result,
        summary: `Completed ${skillId}`,
      },
    });

    return result;
  }

  // ── Delegate a task to an agent ───────────────────────────────────
  async delegateToAgent(
    agentId: AgentId,
    task: string,
    priority: string,
  ): Promise<string> {
    const agent = this.registry.getAgent(agentId);
    if (!agent) throw new Error(`Unknown agent: ${agentId}`);

    logger.info({ agent: agentId, priority }, `Delegating: ${task}`);

    this.log({
      from: "orchestrator",
      to: agentId,
      type: "delegation",
      payload: { kind: "task", instruction: task, context: { priority } },
    });

    // Route to best matching skill
    const bestSkill = await this.routeToSkill(agentId, task);

    if (bestSkill) {
      return this.runSkill(bestSkill, task);
    }

    // Fallback: run against agent's general system prompt
    const memoryContext = this.memory.contextFor(agentId);
    return complete({
      model: this.config.model,
      system: `${agent.systemPrompt}\n\n## Context:\n${memoryContext}`,
      prompt: task,
    });
  }

  // ── Route a task to the best skill within an agent ────────────────
  private async routeToSkill(
    agentId: AgentId,
    task: string,
  ): Promise<SkillId | null> {
    const agent = this.registry.getAgent(agentId);
    if (!agent || agent.skills.length === 0) return null;

    const skillList = agent.skills
      .map((s) => `- ${s.id}: ${s.description}`)
      .join("\n");

    const result = await complete({
      model: this.config.model,
      maxTokens: 100,
      system:
        "You are a task router. Given a task and a list of skills, respond with ONLY the skill ID that best matches. If none match well, respond with NONE.",
      prompt: `Task: ${task}\n\nAvailable skills:\n${skillList}`,
    });

    const skillId = result.trim();
    if (skillId === "NONE") return null;

    // Validate that the returned skill actually exists
    const skill = this.registry.getSkill(skillId);
    return skill ? skillId : null;
  }

  private log(partial: Omit<AgentMessage, "id" | "timestamp">): void {
    const msg: AgentMessage = {
      ...partial,
      id: nanoid(),
      timestamp: Date.now(),
    };
    this.messageLog.push(msg);
    if (this.config.verbose) {
      logger.debug(msg, "Message logged");
    }
  }

  getMessageLog(): AgentMessage[] {
    return [...this.messageLog];
  }
}

// ── Idea Evaluator system prompt ────────────────────────────────────
const IDEA_EVALUATOR_PROMPT = `You are an Idea Evaluator for a startup AI operating system.

Your job is to take a raw "voice dump" — a stream-of-consciousness idea from a founder — and produce a structured evaluation.

Analyze the idea across these dimensions:
1. Problem clarity — is the problem well-defined?
2. Market & timing — is there a real market? Why now?
3. Feasibility — can this be built with current tech?
4. Novelty — is this differentiated from existing solutions?
5. Execution risks — what could go wrong?

Then decide: proceed, pivot, or kill.

If proceeding, create delegations to the appropriate agents:
- "ops" — for strategy, business model, competitive analysis, executive summary, PRD
- "product" — for engineering, design, wireframes, architecture, QA
- "sales-marketing" — for content, lead gen, outreach, community, customer success

Output valid JSON matching this schema:
{
  "summary": "string",
  "problemStatement": "string",
  "targetMarket": "string",
  "feasibility": "high" | "medium" | "low",
  "novelty": "high" | "medium" | "low",
  "verdict": "proceed" | "pivot" | "kill",
  "reasoning": "string",
  "delegations": [
    { "agent": "ops" | "product" | "sales-marketing", "task": "string", "priority": "critical" | "high" | "medium" | "low" }
  ]
}`;
