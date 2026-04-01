import { Orchestrator } from "../core/orchestrator.js";
import { Transcriber, type TranscriberConfig } from "./transcriber.js";
import { Synthesizer, type SynthesizerConfig } from "./synthesizer.js";
import { logger } from "../core/logger.js";
import { createInterface } from "node:readline";

/**
 * Voice Terminal — primary UI interface.
 *
 * In standalone mode: uses stdin/stdout with voice transcription.
 * When integrated with clui-cc: communicates via IPC/WebSocket.
 */
export interface VoiceTerminalConfig {
  transcriber?: TranscriberConfig;
  synthesizer?: SynthesizerConfig;
  /** When true, uses text input instead of voice (for development) */
  textMode?: boolean;
}

export class VoiceTerminal {
  private orchestrator: Orchestrator;
  private transcriber?: Transcriber;
  private synthesizer?: Synthesizer;
  private textMode: boolean;

  constructor(orchestrator: Orchestrator, config: VoiceTerminalConfig = {}) {
    this.orchestrator = orchestrator;
    this.textMode = config.textMode ?? true;

    if (config.transcriber) {
      this.transcriber = new Transcriber(config.transcriber);
    }
    if (config.synthesizer) {
      this.synthesizer = new Synthesizer(config.synthesizer);
    }
  }

  async start(): Promise<void> {
    logger.info(
      { mode: this.textMode ? "text" : "voice" },
      "Voice Terminal started",
    );

    if (this.textMode) {
      await this.runTextMode();
    } else {
      await this.runVoiceMode();
    }
  }

  private async runTextMode(): Promise<void> {
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    console.log("\n🎙  Startup Agent OS — Voice Terminal");
    console.log("━".repeat(50));
    console.log("Type your idea, or use commands:");
    console.log("  /idea <text>     — Evaluate a new idea");
    console.log("  /run <skill-id>  — Run a specific skill");
    console.log("  /agents          — List all agents & skills");
    console.log("  /memory          — Show memory context");
    console.log("  /quit            — Exit");
    console.log("━".repeat(50));

    const prompt = (): void => {
      rl.question("\n> ", async (input) => {
        const trimmed = input.trim();
        if (!trimmed) {
          prompt();
          return;
        }

        try {
          await this.handleInput(trimmed);
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          console.error(`\n❌ Error: ${message}`);
        }

        prompt();
      });
    };

    prompt();
  }

  private async runVoiceMode(): Promise<void> {
    if (!this.transcriber) {
      throw new Error("Voice mode requires a transcriber config");
    }
    // Voice mode would integrate with microphone input via clui-cc's Electron process.
    // For now, this is a placeholder that falls back to text mode.
    logger.warn("Voice mode not yet integrated — falling back to text mode");
    await this.runTextMode();
  }

  private async handleInput(input: string): Promise<void> {
    if (input.startsWith("/")) {
      await this.handleCommand(input);
      return;
    }

    // Default: treat as a voice dump / idea
    await this.handleIdea(input);
  }

  private async handleCommand(input: string): Promise<void> {
    const [cmd, ...args] = input.split(" ");
    const arg = args.join(" ");

    switch (cmd) {
      case "/idea":
        if (!arg) {
          console.log("Usage: /idea <your idea description>");
          return;
        }
        await this.handleIdea(arg);
        break;

      case "/run": {
        if (!arg) {
          console.log("Usage: /run <skill-id> <optional input>");
          return;
        }
        const [skillId, ...rest] = arg.split(" ");
        const skillInput =
          rest.join(" ") ||
          "Use context from memory to produce your deliverable.";
        console.log(`\n⚡ Running skill: ${skillId}`);
        const result = await this.orchestrator.runSkill(skillId!, skillInput);
        console.log(`\n${result}`);
        if (this.synthesizer) {
          await this.synthesizer.speak(result.slice(0, 500));
        }
        break;
      }

      case "/agents": {
        const manifest = this.orchestrator.registry.routingManifest();
        console.log(`\n${manifest}`);
        break;
      }

      case "/memory": {
        const entries = this.orchestrator.memory.getAll();
        if (entries.length === 0) {
          console.log("\nMemory is empty.");
          return;
        }
        for (const entry of entries) {
          const val =
            typeof entry.value === "string"
              ? entry.value.slice(0, 100)
              : JSON.stringify(entry.value).slice(0, 100);
          console.log(`  [${entry.scope}:${entry.key}] ${val}...`);
        }
        break;
      }

      case "/quit":
        console.log("\nGoodbye! 👋");
        process.exit(0);
        break;

      default:
        console.log(`Unknown command: ${cmd}`);
    }
  }

  private async handleIdea(input: string): Promise<void> {
    console.log("\n🧠 Evaluating idea...\n");
    const evaluation = await this.orchestrator.processIdea(input);

    console.log(`📋 Summary: ${evaluation.summary}`);
    console.log(`🎯 Problem: ${evaluation.problemStatement}`);
    console.log(`🏪 Market: ${evaluation.targetMarket}`);
    console.log(`⚙️  Feasibility: ${evaluation.feasibility}`);
    console.log(`✨ Novelty: ${evaluation.novelty}`);
    console.log(`🔮 Verdict: ${evaluation.verdict.toUpperCase()}`);
    console.log(`💭 Reasoning: ${evaluation.reasoning}`);

    if (evaluation.delegations.length > 0) {
      console.log(`\n📤 Delegated ${evaluation.delegations.length} tasks:`);
      for (const d of evaluation.delegations) {
        console.log(`  → [${d.agent}] (${d.priority}) ${d.task}`);
      }
    }

    if (this.synthesizer) {
      await this.synthesizer.speak(
        `Verdict: ${evaluation.verdict}. ${evaluation.summary}`,
      );
    }
  }
}
