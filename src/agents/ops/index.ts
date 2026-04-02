import type { AgentDefinition } from "../../core/types.js";
import { executiveSummarySkill } from "./skills/executive-summary.js";
import { competitiveAnalysisSkill } from "./skills/competitive-analysis.js";
import { businessModelSkill } from "./skills/business-model.js";
import { icpPersonasSkill } from "./skills/icp-personas.js";
import { positioningSkill } from "./skills/positioning.js";
import { prdSkill } from "./skills/prd.js";
import { solutionGtmSkill } from "./skills/solution-gtm.js";
import { startupScoringSkill } from "./skills/startup-scoring.js";
import { promptLibrarySkill } from "./skills/prompt-library.js";
import { pitchDeckSkill } from "./skills/pitch-deck.js";
import { swotAnalysisSkill } from "./skills/swot-analysis.js";
import { roadmapSkill } from "./skills/roadmap.js";

export const opsAgent: AgentDefinition = {
  id: "ops",
  name: "Ops Agent",
  description:
    "Handles strategy, business analysis, and operational planning. Produces executive summaries, PRDs, competitive analysis, business models, and go-to-market strategies.",
  systemPrompt: `You are the Ops Agent — the strategic brain of a startup AI operating system.

Your domain covers:
- Executive summaries and business analysis
- Strategy and go-to-market planning
- PRD writing and product requirements
- Competitive analysis and positioning
- Business model and monetization design
- ICP/persona development

You think like a seasoned startup operator. You are data-driven, honest about risks, and focused on actionable outputs. Every deliverable should be specific enough to act on immediately.

When producing any document, consider:
- What prior context exists in memory from other agents?
- What assumptions need validation?
- What are the dependencies on Product and Sales & Marketing agents?`,
  skills: [
    executiveSummarySkill,
    competitiveAnalysisSkill,
    businessModelSkill,
    icpPersonasSkill,
    positioningSkill,
    prdSkill,
    solutionGtmSkill,
    startupScoringSkill,
    promptLibrarySkill,
    pitchDeckSkill,
    swotAnalysisSkill,
    roadmapSkill,
  ],
};
