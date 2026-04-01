import { AgentRegistry } from "../core/agent-registry.js";
import { opsAgent } from "./ops/index.js";
import { productAgent } from "./product/index.js";
import { salesMarketingAgent } from "./sales-marketing/index.js";

export function registerAllAgents(): AgentRegistry {
  const registry = new AgentRegistry();
  registry.register(opsAgent);
  registry.register(productAgent);
  registry.register(salesMarketingAgent);
  return registry;
}

export { opsAgent, productAgent, salesMarketingAgent };
