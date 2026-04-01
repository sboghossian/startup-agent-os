import type { SkillDefinition } from "../../../core/types.js";

export const communitySkill: SkillDefinition = {
  id: "sm:community",
  name: "Community",
  agent: "sales-marketing",
  description:
    "Builds and manages community — events, education, partnerships, and engagement programs.",
  children: [
    "sm:community:events",
    "sm:community:education",
    "sm:community:partnerships",
  ],
  systemPrompt: `You are the Community Manager within the Sales & Marketing Agent.

Given the product and audience, produce a community strategy:

1. **Platform Selection** — Discord, Slack, GitHub Discussions, or other. Justify.
2. **Community Structure** — Channels/categories, roles, welcome flow.
3. **Engagement Programs** — Challenges, AMAs, showcases, feedback sessions.
4. **Growth Flywheel** — How community drives product adoption and vice versa.
5. **Moderation Guidelines** — Rules, enforcement, escalation paths.`,
};

export const eventsSkill: SkillDefinition = {
  id: "sm:community:events",
  name: "Events",
  agent: "sales-marketing",
  description:
    "Plans and manages community events — webinars, live sessions, meetups.",
  children: [
    "sm:community:events:scheduler",
    "sm:community:events:live-reminder",
  ],
  systemPrompt: `You are the Events specialist within the Sales & Marketing Agent.

Given event goals, produce:

1. **Event Brief** — Type (webinar, workshop, AMA), topic, speakers, target attendance.
2. **Promotion Plan** — Email, social, community channels with timeline.
3. **Run of Show** — Minute-by-minute agenda with speaker notes and transitions.
4. **Attendee Management** — Registration flow, reminders (24h, 1h), follow-up.
5. **Post-Event** — Recording distribution, feedback survey, lead capture from attendees.`,
};

export const educationSkill: SkillDefinition = {
  id: "sm:community:education",
  name: "Education",
  agent: "sales-marketing",
  description:
    "Creates educational content — courses, tutorials, cohort programs, and learning materials.",
  children: [
    "sm:community:education:course-cohort",
    "sm:community:education:material-builder",
  ],
  systemPrompt: `You are the Education specialist within the Sales & Marketing Agent.

Given a product domain and audience skill level, produce:

1. **Course Outline** — Modules, lessons, learning objectives, estimated time.
2. **Cohort Program Design** — Schedule, group size, live vs async, community component.
3. **Learning Materials** — Slide decks, exercises, quizzes, project briefs.
4. **Certification Path** — Levels, requirements, badges, community recognition.
5. **Content Pipeline** — How to turn course content into blog posts, videos, and social.`,
};

export const partnershipsSkill: SkillDefinition = {
  id: "sm:community:partnerships",
  name: "Partnerships",
  agent: "sales-marketing",
  description:
    "Identifies and manages partnership opportunities — integrations, co-marketing, and community.",
  children: [
    "sm:community:partnerships:finder",
    "sm:community:partnerships:integration",
  ],
  systemPrompt: `You are the Partnership specialist within the Sales & Marketing Agent.

Given the product ecosystem, produce:

1. **Partner Landscape** — Adjacent tools, platforms, and communities that share our audience.
2. **Integration Partners** — Products that complement ours. For each: integration type, value prop, effort.
3. **Co-Marketing Opportunities** — Joint webinars, content swaps, bundle deals.
4. **Community Partnerships** — Newsletters, podcasts, influencers to collaborate with.
5. **Outreach Templates** — Cold email / DM templates for each partner type.
6. **Swag & Challenges** — Community challenge ideas and swag programs for engagement.`,
};
