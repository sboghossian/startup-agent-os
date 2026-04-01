import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { nanoid } from "nanoid";
import type { MemoryEntry } from "./types.js";
import { logger } from "./logger.js";

/**
 * File-backed shared memory bus.
 * Agents read/write context here so downstream agents have full picture.
 */
export class MemoryBus {
  private entries: Map<string, MemoryEntry> = new Map();
  private dir: string;

  constructor(dir: string) {
    this.dir = dir;
  }

  async init(): Promise<void> {
    await mkdir(this.dir, { recursive: true });
    try {
      const raw = await readFile(this.filePath(), "utf-8");
      const data = JSON.parse(raw) as MemoryEntry[];
      for (const entry of data) {
        this.entries.set(this.compositeKey(entry.scope, entry.key), entry);
      }
      logger.info(`Memory bus loaded ${this.entries.size} entries`);
    } catch {
      logger.info("Memory bus starting fresh");
    }
  }

  set(scope: MemoryEntry["scope"], key: string, value: unknown): MemoryEntry {
    const ck = this.compositeKey(scope, key);
    const existing = this.entries.get(ck);
    const entry: MemoryEntry = {
      id: existing?.id ?? nanoid(),
      scope,
      key,
      value,
      createdAt: existing?.createdAt ?? Date.now(),
      updatedAt: Date.now(),
    };
    this.entries.set(ck, entry);
    return entry;
  }

  get(scope: MemoryEntry["scope"], key: string): unknown | undefined {
    return this.entries.get(this.compositeKey(scope, key))?.value;
  }

  getAll(scope?: MemoryEntry["scope"]): MemoryEntry[] {
    const all = [...this.entries.values()];
    return scope ? all.filter((e) => e.scope === scope) : all;
  }

  /** Serialize context for injection into agent prompts */
  contextFor(scope: MemoryEntry["scope"]): string {
    const relevant = [...this.getAll("global"), ...this.getAll(scope)];
    if (relevant.length === 0) return "No prior context available.";
    return relevant
      .map((e) => `[${e.scope}:${e.key}] ${JSON.stringify(e.value)}`)
      .join("\n");
  }

  async flush(): Promise<void> {
    const data = [...this.entries.values()];
    await writeFile(this.filePath(), JSON.stringify(data, null, 2));
  }

  private filePath(): string {
    return join(this.dir, "memory.json");
  }

  private compositeKey(scope: string, key: string): string {
    return `${scope}::${key}`;
  }
}
