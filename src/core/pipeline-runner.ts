import { nanoid } from "nanoid";
import type {
  PipelineRunState,
  PipelineStepState,
  PipelineStepStatus,
  ApprovalDecision,
  PipelinePhaseId,
} from "./types.js";
import {
  PIPELINE_PHASES,
  allSteps,
  nextStep,
  getStepDefinition,
} from "./pipeline-definition.js";
import type { Orchestrator } from "./orchestrator.js";
import { logger } from "./logger.js";

export type StepUpdateCallback = (
  runId: string,
  stepId: string,
  status: PipelineStepStatus,
  output?: string,
) => void;

export class PipelineRunner {
  private orchestrator: Orchestrator;
  private onStepUpdate: StepUpdateCallback | null = null;

  constructor(orchestrator: Orchestrator) {
    this.orchestrator = orchestrator;
  }

  setStepUpdateCallback(cb: StepUpdateCallback): void {
    this.onStepUpdate = cb;
  }

  /** Create a new pipeline run and execute the first step */
  async start(ideaId: string, rawInput: string): Promise<PipelineRunState> {
    const flat = allSteps();
    const firstStep = flat[0];
    if (!firstStep) throw new Error("Pipeline has no steps");

    // Initialize all step states
    const steps: Record<string, PipelineStepState> = {};
    for (const s of flat) {
      steps[s.stepId] = {
        stepId: s.stepId,
        status: "pending",
        output: null,
        userFeedback: null,
        revisionCount: 0,
        startedAt: null,
        completedAt: null,
      };
    }

    const run: PipelineRunState = {
      id: `run_${nanoid(10)}`,
      ideaId,
      rawInput,
      currentPhaseId: firstStep.phaseId as PipelinePhaseId,
      currentStepId: firstStep.stepId,
      steps,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    // Execute first step
    await this.executeStep(run, firstStep.stepId);
    return run;
  }

  /** Submit approval for the current step. Advances or revises. */
  async submitApproval(
    run: PipelineRunState,
    decision: ApprovalDecision,
  ): Promise<PipelineRunState> {
    const stepState = run.steps[run.currentStepId];
    if (!stepState) throw new Error(`Step not found: ${run.currentStepId}`);

    if (stepState.status !== "awaiting_approval") {
      throw new Error(
        `Step ${run.currentStepId} is ${stepState.status}, not awaiting_approval`,
      );
    }

    if (decision.decision === "approve") {
      stepState.status = "approved";
      stepState.completedAt = Date.now();
      run.updatedAt = Date.now();

      this.notify(run.id, run.currentStepId, "approved");

      // Store approved output in memory
      if (stepState.output) {
        this.orchestrator.memory.set(
          "global",
          `pipeline:${run.id}:${run.currentStepId}`,
          stepState.output,
        );
        await this.orchestrator.memory.flush();
      }

      // Advance to next step
      const next = nextStep(run.currentStepId);
      if (!next) {
        // Pipeline complete
        logger.info({ runId: run.id }, "Pipeline complete");
        return run;
      }

      run.currentPhaseId = next.phaseId as PipelinePhaseId;
      run.currentStepId = next.stepId;
      await this.executeStep(run, next.stepId);
      return run;
    }

    if (decision.decision === "revision") {
      stepState.status = "revision_requested";
      stepState.userFeedback = decision.feedback ?? null;
      stepState.revisionCount++;
      run.updatedAt = Date.now();

      this.notify(run.id, run.currentStepId, "revision_requested");

      // Re-run the step with feedback
      await this.executeStep(run, run.currentStepId, decision.feedback);
      return run;
    }

    if (decision.decision === "reject") {
      stepState.status = "rejected";
      stepState.completedAt = Date.now();
      run.updatedAt = Date.now();
      this.notify(run.id, run.currentStepId, "rejected");
      logger.info(
        { runId: run.id, stepId: run.currentStepId },
        "Step rejected — pipeline halted",
      );
      return run;
    }

    return run;
  }

  /** Resume a pipeline — returns the state for UI rendering */
  resume(run: PipelineRunState): PipelineRunState {
    return run;
  }

  /** Check if pipeline is complete */
  isComplete(run: PipelineRunState): boolean {
    const flat = allSteps();
    const lastStep = flat[flat.length - 1];
    if (!lastStep) return true;
    const state = run.steps[lastStep.stepId];
    return state?.status === "approved";
  }

  // ── Internal ─────────────────────────────────────────────────────

  private async executeStep(
    run: PipelineRunState,
    stepId: string,
    revisionFeedback?: string,
  ): Promise<void> {
    const stepDef = getStepDefinition(stepId);
    if (!stepDef) throw new Error(`Step definition not found: ${stepId}`);

    const stepState = run.steps[stepId];
    if (!stepState) throw new Error(`Step state not found: ${stepId}`);

    stepState.status = "running";
    stepState.startedAt = Date.now();
    run.updatedAt = Date.now();
    this.notify(run.id, stepId, "running");

    // Build accumulated context from all approved steps
    const context = this.buildContext(run, stepId);

    // Build the prompt
    let prompt = `## Original Idea\n${run.rawInput}\n\n`;
    prompt += `## Context from Previous Steps\n${context}\n\n`;
    prompt += `## Current Task: ${stepDef.name}\n${stepDef.description}\n\n`;
    prompt += `Produce a comprehensive deliverable for: ${stepDef.name}`;

    if (revisionFeedback) {
      prompt += `\n\n## Revision Request\nThe user reviewed your previous output and provided this feedback:\n"${revisionFeedback}"\n\nPrevious output:\n${stepState.output ?? "(none)"}\n\nPlease revise accordingly.`;
    }

    try {
      // Special case: idea evaluation uses the evaluator
      if (stepId === "eval:idea") {
        const evaluation = await this.orchestrator.processIdea(run.rawInput);
        stepState.output = JSON.stringify(evaluation, null, 2);
      } else {
        // Run skills sequentially, concatenate outputs
        const outputs: string[] = [];
        for (const skillId of stepDef.skillIds) {
          // Skip skills that don't exist yet (new ones not implemented)
          const skill = this.orchestrator.registry.getSkill(skillId);
          if (!skill) {
            outputs.push(
              `[Skill ${skillId} — not yet implemented, using general agent]`,
            );
            // Fall back to the agent the skill belongs to
            const agentId = skillId.split(":")[0];
            if (agentId === "sm") {
              const result = await this.orchestrator.runSkill(
                "sm:documentation",
                prompt,
              );
              outputs.push(result);
            } else {
              const result = await this.orchestrator.delegateToAgent(
                agentId as "ops" | "product" | "sales-marketing",
                prompt,
                "high",
              );
              outputs.push(result);
            }
            continue;
          }
          const result = await this.orchestrator.runSkill(skillId, prompt);
          outputs.push(`### ${skill.name}\n\n${result}`);
        }
        stepState.output = outputs.join("\n\n---\n\n");
      }

      stepState.status = "awaiting_approval";
      run.updatedAt = Date.now();
      this.notify(run.id, stepId, "awaiting_approval", stepState.output ?? undefined);

      logger.info(
        { runId: run.id, stepId, outputLen: stepState.output?.length },
        "Step complete — awaiting approval",
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      stepState.output = `Error: ${message}`;
      stepState.status = "awaiting_approval"; // Still show to user so they can retry
      run.updatedAt = Date.now();
      this.notify(run.id, stepId, "awaiting_approval", stepState.output);
      logger.error({ runId: run.id, stepId, error: message }, "Step failed");
    }
  }

  private buildContext(run: PipelineRunState, currentStepId: string): string {
    const flat = allSteps();
    const currentIdx = flat.findIndex((s) => s.stepId === currentStepId);
    const parts: string[] = [];

    for (let i = 0; i < currentIdx; i++) {
      const s = flat[i]!;
      const state = run.steps[s.stepId];
      if (state?.status === "approved" && state.output) {
        // For older steps (>5 steps back), include only a summary
        if (currentIdx - i > 5) {
          const truncated =
            state.output.length > 500
              ? state.output.slice(0, 500) + "...[truncated]"
              : state.output;
          parts.push(`### ${s.stepName} (summary)\n${truncated}`);
        } else {
          parts.push(`### ${s.stepName}\n${state.output}`);
        }
      }
    }

    return parts.length > 0
      ? parts.join("\n\n")
      : "No previous steps completed yet.";
  }

  private notify(
    runId: string,
    stepId: string,
    status: PipelineStepStatus,
    output?: string,
  ): void {
    if (this.onStepUpdate) {
      this.onStepUpdate(runId, stepId, status, output);
    }
  }
}
