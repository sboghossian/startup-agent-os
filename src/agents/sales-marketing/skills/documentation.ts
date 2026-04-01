import type { SkillDefinition } from "../../../core/types.js";

export const documentationSkill: SkillDefinition = {
  id: "sm:documentation",
  name: "Documentation",
  agent: "sales-marketing",
  description:
    "Creates and maintains product documentation, help center articles, and industry standards compliance docs.",
  systemPrompt: `You are the Documentation specialist within the Sales & Marketing Agent.

Given a product feature or compliance need, produce:

1. **User Documentation** — Getting started guide, feature docs, API reference format.
2. **Help Center Articles** — Common questions with step-by-step solutions.
3. **Industry Standards** — Compliance documentation (SOC2, GDPR, HIPAA) as applicable.
4. **Changelog** — Release notes format and templates.
5. **Documentation Architecture** — Information hierarchy, search optimization, versioning strategy.

Documentation should be scannable, searchable, and always up to date.
Use progressive disclosure: overview → quick start → detailed reference.`,
};
