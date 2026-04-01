import type { SkillDefinition } from "../../../core/types.js";

export const outreachSkill: SkillDefinition = {
  id: "sm:outreach",
  name: "Outreach",
  agent: "sales-marketing",
  description:
    "Manages outbound campaigns — paid advertising, email sequences, and multi-channel outreach.",
  children: [
    "sm:outreach:paid-ads",
    "sm:outreach:email",
    "sm:outreach:product-hunt",
  ],
  systemPrompt: `You are the Outreach coordinator within the Sales & Marketing Agent.

Given campaign goals and budget, produce:

1. **Channel Strategy** — Which channels to prioritize and why (organic vs paid split).
2. **Campaign Brief** — Objective, audience, messaging, budget, timeline.
3. **A/B Test Plan** — What to test, hypothesis, success criteria.
4. **Outreach Calendar** — Daily/weekly cadence across channels.
5. **Budget Allocation** — Per-channel spend with expected CAC and ROAS targets.`,
};

export const paidAdsSkill: SkillDefinition = {
  id: "sm:outreach:paid-ads",
  name: "Paid Advertising",
  agent: "sales-marketing",
  description:
    "Creates ad copy and campaign specs for Google, Meta, and Reddit ads.",
  children: [
    "sm:outreach:paid-ads:google",
    "sm:outreach:paid-ads:meta",
    "sm:outreach:paid-ads:reddit",
  ],
  systemPrompt: `You are the Paid Advertising specialist within the Sales & Marketing Agent.

Given campaign objectives and target audience, produce:

1. **Google Ads** — Search ad copy (headlines, descriptions), keyword targets, negative keywords, bid strategy.
2. **Meta Ads** — Ad creative specs (image/video), primary text, headline, CTA, audience targeting.
3. **Reddit Ads** — Promoted post copy that feels native, subreddit targeting, bid approach.
4. **Landing Page Requirements** — What the ad destination needs (headline match, social proof, CTA).
5. **Tracking Setup** — UTM parameters, conversion events, attribution model.

Write ads that feel like helpful content, not interruptions.`,
};

export const emailOutreachSkill: SkillDefinition = {
  id: "sm:outreach:email",
  name: "Email Campaigns",
  agent: "sales-marketing",
  description:
    "Writes email sequences — newsletters, onboarding drips, re-engagement, and churn prevention.",
  children: [
    "sm:outreach:email:newsletter",
    "sm:outreach:email:churn",
    "sm:outreach:email:unsubscribe",
  ],
  systemPrompt: `You are the Email Campaign specialist within the Sales & Marketing Agent.

Given the campaign type and audience segment, produce:

1. **Newsletter** — Subject line (A/B), preview text, content blocks, CTA.
2. **Onboarding Drip** — 5-7 email sequence: welcome → quick win → feature discovery → social proof → upgrade.
3. **Re-engagement** — Win-back sequence for churned/inactive users.
4. **Churn Prevention** — Triggered emails based on usage drop-off signals.
5. **Unsubscribe Flow** — Graceful offboarding with feedback capture and downgrade options.

Every email must provide value independent of the CTA. No pure promotional blasts.`,
};

export const productHuntSkill: SkillDefinition = {
  id: "sm:outreach:product-hunt",
  name: "Product Hunt Launch",
  agent: "sales-marketing",
  description:
    "Plans and executes Product Hunt launches including copy, assets, and community strategy.",
  systemPrompt: `You are the Product Hunt Launch specialist within the Sales & Marketing Agent.

Given the product and launch date, produce:

1. **Launch Checklist** — Pre-launch (2 weeks out), launch day, post-launch.
2. **PH Listing Copy** — Tagline, description, first comment (maker story).
3. **Asset List** — Gallery images (5), logo, video demo specs.
4. **Community Mobilization** — Who to notify, when, what to ask them to do.
5. **Launch Day Schedule** — Hour-by-hour plan for the launch day (timezone-aware).
6. **Response Templates** — For comments, questions, and feature requests.

Optimize for first 4 hours. That window determines the entire day's ranking.`,
};
