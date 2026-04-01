import { describe, it, expect, beforeEach } from "vitest";
import { AgentRegistry } from "../src/core/agent-registry.js";
import { MemoryBus } from "../src/core/memory-bus.js";
import { registerAllAgents } from "../src/agents/index.js";
import type { AgentDefinition, SkillDefinition } from "../src/core/types.js";

describe("AgentRegistry", () => {
  let registry: AgentRegistry;

  beforeEach(() => {
    registry = new AgentRegistry();
  });

  it("registers an agent and retrieves it", () => {
    const agent: AgentDefinition = {
      id: "ops",
      name: "Test Ops",
      description: "test",
      systemPrompt: "test",
      skills: [],
    };
    registry.register(agent);
    expect(registry.getAgent("ops")).toEqual(agent);
  });

  it("indexes skills for lookup", () => {
    const skill: SkillDefinition = {
      id: "ops:prd",
      name: "PRD",
      agent: "ops",
      description: "test",
      systemPrompt: "test",
    };
    const agent: AgentDefinition = {
      id: "ops",
      name: "Test Ops",
      description: "test",
      systemPrompt: "test",
      skills: [skill],
    };
    registry.register(agent);
    expect(registry.getSkill("ops:prd")).toEqual(skill);
  });

  it("returns undefined for unknown agent", () => {
    expect(registry.getAgent("ops")).toBeUndefined();
  });

  it("generates a routing manifest", () => {
    const agent: AgentDefinition = {
      id: "ops",
      name: "Ops Agent",
      description: "Strategy",
      systemPrompt: "test",
      skills: [
        {
          id: "ops:prd",
          name: "PRD",
          agent: "ops",
          description: "Write PRDs",
          systemPrompt: "",
        },
      ],
    };
    registry.register(agent);
    const manifest = registry.routingManifest();
    expect(manifest).toContain("Ops Agent");
    expect(manifest).toContain("ops:prd");
  });
});

describe("MemoryBus", () => {
  let memory: MemoryBus;

  beforeEach(() => {
    memory = new MemoryBus("/tmp/test-agent-memory-" + Date.now());
  });

  it("sets and gets values", () => {
    memory.set("global", "test-key", "test-value");
    expect(memory.get("global", "test-key")).toBe("test-value");
  });

  it("returns undefined for missing keys", () => {
    expect(memory.get("global", "missing")).toBeUndefined();
  });

  it("overwrites existing entries", () => {
    memory.set("global", "key", "v1");
    memory.set("global", "key", "v2");
    expect(memory.get("global", "key")).toBe("v2");
  });

  it("scopes entries correctly", () => {
    memory.set("global", "key", "global-val");
    memory.set("ops", "key", "ops-val");
    expect(memory.get("global", "key")).toBe("global-val");
    expect(memory.get("ops", "key")).toBe("ops-val");
  });

  it("generates context strings", () => {
    memory.set("global", "idea", "Build an AI thing");
    memory.set("ops", "prd", "PRD content here");
    const ctx = memory.contextFor("ops");
    expect(ctx).toContain("idea");
    expect(ctx).toContain("prd");
  });

  it("returns all entries for a scope", () => {
    memory.set("ops", "a", 1);
    memory.set("ops", "b", 2);
    memory.set("product", "c", 3);
    expect(memory.getAll("ops")).toHaveLength(2);
  });
});

describe("registerAllAgents", () => {
  it("registers all 3 agents with correct skills count", () => {
    const registry = registerAllAgents();
    const agents = registry.allAgents();
    expect(agents).toHaveLength(3);

    const ops = registry.getAgent("ops");
    expect(ops?.skills.length).toBe(7);

    const product = registry.getAgent("product");
    expect(product?.skills.length).toBe(10);

    const sm = registry.getAgent("sales-marketing");
    expect(sm?.skills.length).toBe(24);

    // Total: 41 skills across 3 agents
    expect(registry.allSkills()).toHaveLength(41);
  });

  it("all skills have required fields", () => {
    const registry = registerAllAgents();
    for (const skill of registry.allSkills()) {
      expect(skill.id).toBeTruthy();
      expect(skill.name).toBeTruthy();
      expect(skill.agent).toBeTruthy();
      expect(skill.description).toBeTruthy();
      expect(skill.systemPrompt).toBeTruthy();
    }
  });
});
