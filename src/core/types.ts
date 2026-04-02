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
  punchLine: z.string().describe("One-sentence elevator pitch"),
  problemStatement: z.string(),
  targetMarket: z.string(),
  searchTrend: z.string().describe("Current search interest and trending keywords"),
  opportunityScore: z.number().min(1).max(10).describe("1-10 market opportunity score"),
  businessFit: z.string().describe("How this fits into current market dynamics"),
  whyNow: z.string().describe("Why this idea is timely — market shifts, tech readiness, regulation"),
  proofSignal: z.string().describe("Evidence that validates demand — competitors, funding, user signals"),
  marketGap: z.string().describe("Unserved or underserved need this addresses"),
  executionPlan: z.string().describe("High-level execution path from idea to MVP"),
  communitySignals: z.string().describe("Reddit, HN, Twitter, forums — what people are saying"),
  topKeyword: z.string().describe("Primary SEO keyword to target"),
  frameworkFit: z.string().describe("Which startup framework applies — lean, PLG, enterprise, marketplace"),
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

// ── Pipeline ───────────────────────────────────────────────────────

export type PipelinePhaseId =
  | "idea-evaluation"
  | "startup-scoring"
  | "ops"
  | "product-design"
  | "product-engineering"
  | "sales-marketing";

export type PipelineStepStatus =
  | "pending"
  | "running"
  | "awaiting_approval"
  | "approved"
  | "rejected"
  | "revision_requested";

export interface PipelineStepDefinition {
  id: string;
  name: string;
  description: string;
  skillIds: SkillId[];
  phaseId: PipelinePhaseId;
  order: number;
}

export interface PipelinePhaseDefinition {
  id: PipelinePhaseId;
  name: string;
  order: number;
  steps: PipelineStepDefinition[];
}

export interface PipelineStepState {
  stepId: string;
  status: PipelineStepStatus;
  output: string | null;
  userFeedback: string | null;
  revisionCount: number;
  startedAt: number | null;
  completedAt: number | null;
}

export interface PipelineRunState {
  id: string;
  ideaId: string;
  rawInput: string;
  currentPhaseId: PipelinePhaseId;
  currentStepId: string;
  steps: Record<string, PipelineStepState>;
  createdAt: number;
  updatedAt: number;
}

export interface ApprovalDecision {
  decision: "approve" | "reject" | "revision";
  feedback?: string;
}
