import { Orchestrator } from "./core/orchestrator.js";
import { registerAllAgents } from "./agents/index.js";
import { VoiceTerminal } from "./voice/terminal.js";
import { logger } from "./core/logger.js";

export { Orchestrator } from "./core/orchestrator.js";
export { AgentRegistry } from "./core/agent-registry.js";
export { MemoryBus } from "./core/memory-bus.js";
export { PipelineRunner } from "./core/pipeline-runner.js";
export { PIPELINE_PHASES, allSteps, nextStep, getStepDefinition } from "./core/pipeline-definition.js";
export { registerAllAgents } from "./agents/index.js";
export { VoiceTerminal } from "./voice/terminal.js";
export * from "./core/types.js";

async function main(): Promise<void> {
  logger.info("Starting Startup Agent OS...");

  const registry = registerAllAgents();
  const orchestrator = new Orchestrator(registry, {
    model: process.env["MODEL"] ?? "claude-sonnet-4-20250514",
    verbose: process.env["VERBOSE"] === "true",
    memoryDir: process.env["MEMORY_DIR"] ?? "./.agent-memory",
  });

  await orchestrator.init();

  const terminal = new VoiceTerminal(orchestrator, {
    textMode: true, // Voice mode requires clui-cc integration
    transcriber: process.env["WHISPER_API_KEY"]
      ? { provider: "whisper-api", apiKey: process.env["WHISPER_API_KEY"] }
      : undefined,
    synthesizer: process.env["OPENAI_API_KEY"]
      ? { provider: "openai-tts", apiKey: process.env["OPENAI_API_KEY"] }
      : undefined,
  });

  await terminal.start();
}

// Run if executed directly
const isMain =
  process.argv[1]?.endsWith("index.ts") ||
  process.argv[1]?.endsWith("index.js");
if (isMain) {
  main().catch((err) => {
    logger.fatal(err, "Fatal error");
    process.exit(1);
  });
}
