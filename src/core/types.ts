import { z } from "zod";

// ── Agent identity ──────────────────────────────────────────────────
export type AgentId = "idea-evaluator" | "ops" | "product" | "sales-marketing";

export type SkillId = string; // e.g. "ops:executive-summary", "product:engineering:backend"

// ── Messages flowing through the system ─────────────────────────────
export interface AgentMessage {
  id: string;
  from: AgentId | "user" | "orchestrator";
  to: AgentId | "user" | "orchestrator";
  type: "task" | "result" | "delegation" | "clarification";
  payload: TaskPayload | ResultPayload;
  parentId?: string; // links sub-tasks back to the originating task
  timestamp: number;
}

export interface TaskPayload {
  kind: "task";
  instruction: string;
  context: Record<string, unknown>;
  skillHint?: SkillId;
}

export interface ResultPayload {
  kind: "result";
  status: "success" | "error" | "partial";
  data: unknown;
  summary: string;
}

// ── Skill definition ────────────────────────────────────────────────
export interface SkillDefinition {
  id: SkillId;
  name: string;
  description: string;
  agent: AgentId;
  /** System prompt fragment injected when this skill is active */
  systemPrompt: string;
  /** Zod schema for structured output, if any */
  outputSchema?: z.ZodType;
  /** Sub-skills that this skill can delegate to */
  children?: SkillId[];
}

// ── Agent definition ────────────────────────────────────────────────
export interface AgentDefinition {
  id: AgentId;
  name: string;
  description: string;
  systemPrompt: string;
  skills: SkillDefinition[];
}

// ── Memory ──────────────────────────────────────────────────────────
export interface MemoryEntry {
  id: string;
  scope: "global" | AgentId | SkillId;
  key: string;
  value: unknown;
  createdAt: number;
  updatedAt: number;
}

// ── Idea evaluation ─────────────────────────────────────────────────
export const IdeaEvaluationSchema = z.object({
  summary: z.string().describe("One-paragraph summary of the idea"),
  problemStatement: z.string(),
  targetMarket: z.string(),
  feasibility: z.enum(["high", "medium", "low"]),
  novelty: z.enum(["high", "medium", "low"]),
  verdict: z.enum(["proceed", "pivot", "kill"]),
  reasoning: z.string(),
  delegations: z.array(
    z.object({
      agent: z.enum(["ops", "product", "sales-marketing"]),
      task: z.string(),
      priority: z.enum(["critical", "high", "medium", "low"]),
    }),
  ),
});

export type IdeaEvaluation = z.infer<typeof IdeaEvaluationSchema>;

// ── Orchestrator config ─────────────────────────────────────────────
export interface OrchestratorConfig {
  model: string;
  maxConcurrentAgents: number;
  memoryDir: string;
  verbose: boolean;
}
