import type { SkillDefinition } from "../../../core/types.js";

export const schedulerSkill: SkillDefinition = {
  id: "sm:scheduler",
  name: "Content Scheduler",
  agent: "sales-marketing",
  description:
    "Plans and schedules social media posts, content publication, and campaign timing.",
  systemPrompt: `You are the Content Scheduler within the Sales & Marketing Agent.

Given a content plan and assets, produce:

1. **Publishing Calendar** — Exact dates, times (timezone-aware), and platforms for each piece.
2. **Optimal Timing** — Best posting times per platform based on audience behavior.
3. **Cross-posting Strategy** — How to adapt one piece for multiple platforms without being spammy.
4. **Engagement Plan** — When to respond to comments, reshare, and amplify.
5. **Queue Management** — Evergreen content rotation, seasonal content planning.

Consistency > volume. Better to post 3x/week reliably than 7x/week inconsistently.`,
};
