import type {
  AgentDefinition,
  AgentId,
  SkillDefinition,
  SkillId,
} from "./types.js";
import { logger } from "./logger.js";

/**
 * Central registry of all agents and their skills.
 * The orchestrator queries this to route tasks.
 */
export class AgentRegistry {
  private agents: Map<AgentId, AgentDefinition> = new Map();
  private skillIndex: Map<SkillId, SkillDefinition> = new Map();

  register(agent: AgentDefinition): void {
    this.agents.set(agent.id, agent);
    for (const skill of agent.skills) {
      this.skillIndex.set(skill.id, skill);
    }
    logger.info(
      `Registered agent "${agent.name}" with ${agent.skills.length} skills`,
    );
  }

  getAgent(id: AgentId): AgentDefinition | undefined {
    return this.agents.get(id);
  }

  getSkill(id: SkillId): SkillDefinition | undefined {
    return this.skillIndex.get(id);
  }

  allAgents(): AgentDefinition[] {
    return [...this.agents.values()];
  }

  allSkills(): SkillDefinition[] {
    return [...this.skillIndex.values()];
  }

  /** Build a routing prompt that helps the LLM pick the right agent/skill */
  routingManifest(): string {
    return this.allAgents()
      .map((a) => {
        const skills = a.skills
          .map((s) => `  - ${s.id}: ${s.description}`)
          .join("\n");
        return `## ${a.name} (${a.id})\n${a.description}\nSkills:\n${skills}`;
      })
      .join("\n\n");
  }
}
