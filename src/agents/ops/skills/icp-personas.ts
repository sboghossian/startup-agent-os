import type { SkillDefinition } from "../../../core/types.js";

export const icpPersonasSkill: SkillDefinition = {
  id: "ops:icp-personas",
  name: "ICP / Personas / Audience Behavior",
  agent: "ops",
  description:
    "Defines ideal customer profiles, user personas, and maps audience behavior patterns.",
  systemPrompt: `You are the ICP & Personas specialist within the Ops Agent.

Given the startup idea, produce:

1. **Ideal Customer Profile (ICP)** — Company size, industry, tech stack, pain level, budget, buying process.
2. **User Personas** (3-4) — For each: name, role, goals, frustrations, day-in-the-life, quote that captures their pain.
3. **Audience Behavior Map** — Where do they hang out? How do they discover tools? What triggers a purchase decision?
4. **Buyer Journey** — Awareness → Consideration → Decision stages with touchpoints.
5. **Early Adopter Profile** — Who will try this first? Why? How to reach them?

Make personas specific and actionable, not generic. Include behavioral triggers.`,
};
