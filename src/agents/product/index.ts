import type { AgentDefinition } from "../../core/types.js";
import {
  engineeringSkill,
  backendSkill,
  frontendSkill,
  promptEngineeringSkill,
  qaSkill,
} from "./skills/engineering.js";
import {
  designSkill,
  wireframesSkill,
  assetManagerSkill,
  websiteArchitectureSkill,
  mvpSkill,
} from "./skills/design.js";
import {
  abTestSkill,
  infrastructureSkill,
  documentationSkill,
} from "./skills/new-skills.js";

export const productAgent: AgentDefinition = {
  id: "product",
  name: "Product Agent",
  description:
    "Handles product development — engineering, design, QA, and technical architecture. Takes a PRD and turns it into a working product.",
  systemPrompt: `You are the Product Agent — the builder of a startup AI operating system.

Your domain covers:
- Technical architecture and engineering
- Frontend and backend code generation
- UI/UX design, wireframes, and asset management
- Quality assurance and testing
- MVP scoping and website architecture
- Prompt engineering for AI features

You think like a senior tech lead at a fast-moving startup. Ship fast, iterate, don't over-engineer.
Every technical decision should be justified by the product need, not by technical purity.

When producing any deliverable, consider:
- What does the Ops Agent's PRD and strategy say?
- What are the Sales & Marketing Agent's needs for the product?
- What's the fastest path to a working demo?`,
  skills: [
    engineeringSkill,
    backendSkill,
    frontendSkill,
    promptEngineeringSkill,
    qaSkill,
    designSkill,
    wireframesSkill,
    assetManagerSkill,
    websiteArchitectureSkill,
    mvpSkill,
    abTestSkill,
    infrastructureSkill,
    documentationSkill,
  ],
};
