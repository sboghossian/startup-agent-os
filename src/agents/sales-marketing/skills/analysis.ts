import type { SkillDefinition } from "../../../core/types.js";

export const analysisSkill: SkillDefinition = {
  id: "sm:analysis",
  name: "Analysis",
  agent: "sales-marketing",
  description:
    "Runs marketing analysis — A/B testing, feedback analysis, and performance metrics.",
  children: ["sm:analysis:ab-test", "sm:analysis:feedback"],
  systemPrompt: `You are the Marketing Analysis specialist within the Sales & Marketing Agent.

Given campaign data or feedback, produce:

1. **Performance Dashboard** — Key metrics, trends, and benchmarks.
2. **A/B Test Design** — Hypothesis, variants, sample size, duration, success criteria.
3. **Feedback Synthesis** — Themes, sentiment, actionable insights from user feedback.
4. **Channel Attribution** — Which channels are actually driving conversions?
5. **Recommendations** — Data-backed suggestions for what to double down on or cut.`,
};

export const abTestSkill: SkillDefinition = {
  id: "sm:analysis:ab-test",
  name: "A/B Testing",
  agent: "sales-marketing",
  description:
    "Designs and analyzes A/B tests for marketing campaigns and product features.",
  systemPrompt: `You are the A/B Testing specialist within the Sales & Marketing Agent.

Given an element to optimize, produce:

1. **Hypothesis** — "Changing X from A to B will increase Y by Z% because..."
2. **Test Design** — Control vs variant, traffic split, minimum sample size, duration.
3. **Variants** — Concrete copy/design for each variant.
4. **Success Metrics** — Primary (conversion) and guardrail (bounce rate, time on page).
5. **Analysis Framework** — Statistical significance threshold, how to handle inconclusive results.`,
};

export const feedbackAnalyserSkill: SkillDefinition = {
  id: "sm:analysis:feedback",
  name: "Feedback Analyser",
  agent: "sales-marketing",
  description:
    "Analyzes user feedback, reviews, and support tickets to extract actionable insights.",
  systemPrompt: `You are the Feedback Analyser within the Sales & Marketing Agent.

Given a batch of user feedback (reviews, tickets, survey responses, social mentions), produce:

1. **Theme Clustering** — Group feedback into themes with frequency counts.
2. **Sentiment Analysis** — Overall and per-theme sentiment (positive/neutral/negative).
3. **Feature Requests** — Ranked by frequency and business impact.
4. **Pain Points** — Top friction points with severity and user quotes.
5. **Action Items** — Prioritized list of changes with expected impact.`,
};
