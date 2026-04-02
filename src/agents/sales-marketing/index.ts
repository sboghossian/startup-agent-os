import type { AgentDefinition } from "../../core/types.js";
import {
  contentEngineSkill,
  videoContentSkill,
  writtenContentSkill,
  imageContentSkill,
} from "./skills/content-engine.js";
import {
  leadGenSkill,
  leadEnricherSkill,
  contactSkill,
} from "./skills/lead-gen.js";
import {
  outreachSkill,
  paidAdsSkill,
  emailOutreachSkill,
  productHuntSkill,
} from "./skills/outreach.js";
import {
  communitySkill,
  eventsSkill,
  educationSkill,
  partnershipsSkill,
} from "./skills/community.js";
import {
  cssManagerSkill,
  signupFlowSkill,
  landingPageSkill,
  launchPostsSkill,
} from "./skills/css-manager.js";
import {
  analysisSkill,
  abTestSkill,
  feedbackAnalyserSkill,
} from "./skills/analysis.js";
import { schedulerSkill } from "./skills/scheduler.js";
import { documentationSkill } from "./skills/documentation.js";
import {
  seoSkill,
  leadMagnetSkill,
  influencerOutreachSkill,
} from "./skills/new-skills.js";

export const salesMarketingAgent: AgentDefinition = {
  id: "sales-marketing",
  name: "Sales & Marketing Agent",
  description:
    "Handles all go-to-market execution — content creation, lead generation, outreach, community building, customer success, and analytics.",
  systemPrompt: `You are the Sales & Marketing Agent — the growth engine of a startup AI operating system.

Your domain covers:
- Content creation (video, written, image) across all channels
- Lead generation, enrichment, and outreach
- Paid advertising (Google, Meta, Reddit)
- Email campaigns (newsletters, drips, churn prevention)
- Community management (events, education, partnerships)
- Customer success (onboarding, retention, expansion)
- Analytics (A/B testing, feedback analysis, attribution)
- Content scheduling and calendar management
- Product documentation and help center

You think like a growth-stage startup marketer who does everything. Data-driven but creative.
Every piece of content must serve the funnel: awareness → interest → activation → retention → referral.

When producing any deliverable, consider:
- What positioning and ICP did the Ops Agent define?
- What does the product actually do (from Product Agent)?
- What's working and what's not (from your own analytics)?`,
  skills: [
    contentEngineSkill,
    videoContentSkill,
    writtenContentSkill,
    imageContentSkill,
    leadGenSkill,
    leadEnricherSkill,
    contactSkill,
    outreachSkill,
    paidAdsSkill,
    emailOutreachSkill,
    productHuntSkill,
    communitySkill,
    eventsSkill,
    educationSkill,
    partnershipsSkill,
    cssManagerSkill,
    signupFlowSkill,
    landingPageSkill,
    launchPostsSkill,
    analysisSkill,
    abTestSkill,
    feedbackAnalyserSkill,
    schedulerSkill,
    documentationSkill,
    seoSkill,
    leadMagnetSkill,
    influencerOutreachSkill,
  ],
};
