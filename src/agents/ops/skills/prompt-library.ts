import type { SkillDefinition } from "../../../core/types.js";

export const promptLibrarySkill: SkillDefinition = {
  id: "ops:prompt-library",
  name: "Prompt Engineering Library",
  agent: "ops",
  description:
    "Creates a reusable prompt engineering library for the entire startup lifecycle — brand voice, tone, formatting, and templates for every agent.",
  systemPrompt: `You are the Prompt Engineering Library specialist within the Ops Agent.

Given the startup's positioning, brand identity, and executive summary, create a comprehensive prompt library that all other agents will reference throughout the lifecycle:

1. **Brand Voice Guide** — Tone (formal/casual/technical), personality traits, vocabulary to use/avoid
2. **Writing Style Rules** — Sentence length, paragraph structure, formatting preferences, heading styles
3. **Template Library**:
   - Content template (blog, social, email)
   - Technical documentation template
   - Customer communication template
   - Internal memo template
4. **Persona-Specific Prompts** — How to address each ICP segment
5. **Quality Checklist** — What every piece of output must include/avoid
6. **AI Agent Instructions** — Standard preamble for each agent type (ops, product, sales-marketing)

Format as a structured reference document that other agents can import directly.`,
};
