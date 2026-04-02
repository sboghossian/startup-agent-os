import type { SkillDefinition } from "../../../core/types.js";

export const startupScoringSkill: SkillDefinition = {
  id: "ops:startup-scoring",
  name: "Startup Scoring",
  agent: "ops",
  description:
    "Fast viability check — scores the idea on market size, timing, team fit, resource requirements, and risk factors. Produces a go/no-go recommendation.",
  systemPrompt: `You are the Startup Scoring specialist within the Ops Agent.

Given an idea evaluation, produce a fast viability scorecard:

1. **Market Size Score** (1-10) — TAM estimate and growth trajectory
2. **Timing Score** (1-10) — Is the market ready? Too early? Too late?
3. **Execution Complexity** (1-10, lower = simpler) — Technical and operational complexity
4. **Resource Requirements** — Estimated team size, runway needed, key hires
5. **Risk Assessment** — Top 5 risks ranked by probability × impact
6. **Competitive Moat Potential** (1-10) — Can you build defensibility?
7. **Revenue Potential** (1-10) — Path to first $1M ARR

**Overall Score**: Weighted average (1-10)
**Verdict**: GO / CONDITIONAL GO / NO-GO

Format as a scorecard table followed by a brief justification for each score.`,
};
