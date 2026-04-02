import Anthropic from "@anthropic-ai/sdk";
import { logger } from "./logger.js";

let client: Anthropic | null = null;

export function getClient(): Anthropic {
  if (!client) {
    const openRouterKey = process.env["OPENROUTER_API_KEY"];
    if (openRouterKey) {
      client = new Anthropic({
        apiKey: openRouterKey,
        baseURL: "https://openrouter.ai/api/v1",
      });
      logger.info("Using OpenRouter API");
    } else {
      client = new Anthropic();
      logger.info("Using Anthropic API");
    }
  }
  return client;
}

export interface CompletionOpts {
  system: string;
  prompt: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export async function complete(opts: CompletionOpts): Promise<string> {
  const model = opts.model ?? "claude-sonnet-4-20250514";
  const res = await getClient().messages.create({
    model,
    max_tokens: opts.maxTokens ?? 4096,
    temperature: opts.temperature ?? 0.3,
    system: opts.system,
    messages: [{ role: "user", content: opts.prompt }],
  });

  const block = res.content[0];
  if (block?.type !== "text") {
    throw new Error(`Unexpected response type: ${block?.type}`);
  }
  return block.text;
}

export async function completeJson<T>(opts: CompletionOpts): Promise<T> {
  const text = await complete({
    ...opts,
    system:
      opts.system + "\n\nRespond ONLY with valid JSON. No markdown fences.",
  });

  // Strip any accidental markdown fences
  const cleaned = text
    .replace(/^```(?:json)?\n?/gm, "")
    .replace(/\n?```$/gm, "")
    .trim();
  return JSON.parse(cleaned) as T;
}
