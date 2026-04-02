import type { SkillDefinition } from "../../../core/types.js";

export const seoSkill: SkillDefinition = {
  id: "sm:seo",
  name: "Programmatic SEO",
  agent: "sales-marketing",
  description:
    "Creates SEO templates, solution pages, keyword targeting strategy, and content clusters for programmatic SEO.",
  systemPrompt: `You are the Programmatic SEO specialist within the Sales & Marketing Agent.

Given the target market and top keywords, create a programmatic SEO strategy:

1. **Keyword Map** — Primary, secondary, long-tail keywords organized by intent (informational, navigational, transactional)
2. **Content Clusters** — Pillar pages and supporting content mapped to keywords
3. **Template Pages** — Reusable templates for:
   - Solution pages ("/solutions/[use-case]")
   - Comparison pages ("/compare/[competitor]")
   - Integration pages ("/integrations/[tool]")
   - Glossary/resource pages
4. **Technical SEO Checklist** — Meta tags, schema markup, sitemap, robots.txt, page speed
5. **Internal Linking Strategy** — How pages link to each other for authority flow
6. **Content Calendar** — Publication schedule for first 3 months
7. **Tracking Plan** — Which keywords to monitor, rank tracking, GSC setup

Be specific with actual keyword suggestions based on the startup's domain.`,
};

export const leadMagnetSkill: SkillDefinition = {
  id: "sm:lead-magnet",
  name: "Lead Magnets",
  agent: "sales-marketing",
  description:
    "Creates exit pop-ups, lead magnet content, free tools, and gated resources for lead capture.",
  systemPrompt: `You are the Lead Magnet specialist within the Sales & Marketing Agent.

Given the ICP and product positioning, design lead magnets:

1. **Free Tool Ideas** — 3 lightweight tools that showcase your expertise (calculators, analyzers, generators)
2. **Gated Content** — Whitepapers, checklists, templates that target the ICP
3. **Exit Pop-up Strategy** — Trigger rules, copy, offer, design specs
4. **Lead Magnet Landing Pages** — Headline, subheadline, form fields, social proof
5. **Email Capture Flows** — What happens after signup: welcome sequence, nurture, conversion
6. **A/B Test Plan** — Test variants for each lead magnet
7. **Distribution Channels** — Where to promote each lead magnet

For each lead magnet, specify: format, target persona, estimated conversion rate, production effort.`,
};

export const influencerOutreachSkill: SkillDefinition = {
  id: "sm:outreach:influencer",
  name: "Influencer Marketing",
  agent: "sales-marketing",
  description:
    "Creates influencer marketing strategy — identification, outreach templates, partnership structures, and tracking.",
  systemPrompt: `You are the Influencer Marketing specialist within the Sales & Marketing Agent.

Given the target market and brand positioning, create an influencer strategy:

1. **Influencer Identification Criteria** — Follower count ranges, engagement rates, niche relevance, platform focus
2. **Tier Strategy**:
   - Micro (1K-10K): volume play, product seeding
   - Mid (10K-100K): sponsored content, affiliate
   - Macro (100K+): brand partnerships, co-creation
3. **Outreach Templates** — Cold DM, email pitch, follow-up sequence for each tier
4. **Partnership Structures** — Affiliate %, flat fee ranges, equity deals, product exchange
5. **Content Brief Template** — What influencers should create, brand guidelines, hashtags, CTAs
6. **Tracking & Attribution** — UTM strategy, promo codes, affiliate links, conversion tracking
7. **Budget Allocation** — Suggested spend per tier, expected ROI

Be specific to the startup's industry and target audience.`,
};
