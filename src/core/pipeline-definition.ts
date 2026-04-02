import type { PipelinePhaseDefinition } from "./types.js";

/**
 * Static pipeline definition — the full idea-to-launch sequence.
 * Each step maps to one or more skill IDs and requires human approval
 * before the pipeline advances.
 */
export const PIPELINE_PHASES: PipelinePhaseDefinition[] = [
  // ── Phase 1: Idea Evaluation ──────────────────────────────────────
  {
    id: "idea-evaluation",
    name: "Idea Evaluation",
    order: 1,
    steps: [
      {
        id: "eval:idea",
        name: "Idea Evaluation",
        description:
          "Punch line, search trend, opportunity score, business fit, why now, proof signal, market gap, execution plan, community signals, top keyword, framework fit",
        skillIds: ["__idea-evaluator__"],
        phaseId: "idea-evaluation",
        order: 1,
      },
    ],
  },

  // ── Phase 2: Startup Scoring ──────────────────────────────────────
  {
    id: "startup-scoring",
    name: "Startup Scoring",
    order: 2,
    steps: [
      {
        id: "scoring:fast-check",
        name: "Startup Scoring",
        description:
          "Fast viability check — market size, timing, team fit, resource requirements, risk factors. Go/no-go recommendation.",
        skillIds: ["ops:startup-scoring"],
        phaseId: "startup-scoring",
        order: 1,
      },
    ],
  },

  // ── Phase 3: Ops Agent ────────────────────────────────────────────
  {
    id: "ops",
    name: "Ops Pipeline",
    order: 3,
    steps: [
      {
        id: "ops:1:executive-summary",
        name: "Executive Summary",
        description:
          "High-level overview of the startup: vision, mission, problem, solution, market opportunity.",
        skillIds: ["ops:executive-summary"],
        phaseId: "ops",
        order: 1,
      },
      {
        id: "ops:2:prompt-library",
        name: "Prompt Engineering Library",
        description:
          "Reusable prompt library for the entire startup lifecycle — brand voice, tone, formatting guidelines.",
        skillIds: ["ops:prompt-library"],
        phaseId: "ops",
        order: 2,
      },
      {
        id: "ops:3:pitch-deck",
        name: "Pitch Deck",
        description:
          "Problem breakdown, why now, market trends, execution strategy, team, financials, ask.",
        skillIds: ["ops:pitch-deck"],
        phaseId: "ops",
        order: 3,
      },
      {
        id: "ops:4:icp",
        name: "ICP & Personas",
        description:
          "Ideal customer profile, persona cards, audience behavior patterns, demographics.",
        skillIds: ["ops:icp-personas"],
        phaseId: "ops",
        order: 4,
      },
      {
        id: "ops:5:business-model",
        name: "Business Model + SWOT",
        description:
          "Monetization strategy, revenue model, pricing tiers, SWOT analysis, problem-solution fit.",
        skillIds: ["ops:business-model", "ops:swot-analysis"],
        phaseId: "ops",
        order: 5,
      },
      {
        id: "ops:6:competitive",
        name: "Competitive Analysis",
        description:
          "Industry standards, competitor landscape, differentiation matrix, moat analysis.",
        skillIds: ["ops:competitive-analysis"],
        phaseId: "ops",
        order: 6,
      },
      {
        id: "ops:7:positioning",
        name: "Positioning & Brand",
        description:
          "Brand identity, tone of voice, writing style, formatting, messaging framework, domain/name suggestions.",
        skillIds: ["ops:positioning"],
        phaseId: "ops",
        order: 7,
      },
      {
        id: "ops:8:strategy",
        name: "PRD + GTM + MVP + Roadmap",
        description:
          "Product requirements doc, go-to-market strategy, MVP scope, 3/6/9-month roadmap.",
        skillIds: ["ops:prd", "ops:solution-gtm", "product:design:mvp", "ops:roadmap"],
        phaseId: "ops",
        order: 8,
      },
    ],
  },

  // ── Phase 4: Product — Design ─────────────────────────────────────
  {
    id: "product-design",
    name: "Product Design",
    order: 4,
    steps: [
      {
        id: "design:1:assets",
        name: "Design Assets",
        description:
          "Logo, website visuals, paid ad creatives, social media graphics, banners, Product Hunt launch assets.",
        skillIds: ["product:design:asset-manager"],
        phaseId: "product-design",
        order: 1,
      },
      {
        id: "design:2:ab-test",
        name: "A/B Testing Plan",
        description:
          "A/B test variants for all assets — headlines, CTAs, visuals, layouts.",
        skillIds: ["product:design:ab-test"],
        phaseId: "product-design",
        order: 2,
      },
      {
        id: "design:3:wireframes",
        name: "Wireframes",
        description:
          "Signup flow, referral program, notifications, product onboarding, dashboard, settings.",
        skillIds: ["product:design:wireframes"],
        phaseId: "product-design",
        order: 3,
      },
    ],
  },

  // ── Phase 5: Product — Engineering ────────────────────────────────
  {
    id: "product-engineering",
    name: "Product Engineering",
    order: 5,
    steps: [
      {
        id: "eng:1:infrastructure",
        name: "Infrastructure Design",
        description:
          "Cloud architecture, CI/CD, monitoring, database design, API design.",
        skillIds: ["product:engineering:infrastructure"],
        phaseId: "product-engineering",
        order: 1,
      },
      {
        id: "eng:2:backend",
        name: "Backend Code",
        description:
          "API endpoints, database models, auth, business logic, integrations.",
        skillIds: ["product:engineering:backend"],
        phaseId: "product-engineering",
        order: 2,
      },
      {
        id: "eng:3:frontend",
        name: "Frontend Code",
        description:
          "UI components, pages, state management, API integration, responsive design.",
        skillIds: ["product:engineering:frontend"],
        phaseId: "product-engineering",
        order: 3,
      },
      {
        id: "eng:4:qa",
        name: "QA & Task Prioritization",
        description:
          "Test plan, test cases, bug tracking, task prioritization based on roadmap.",
        skillIds: ["product:engineering:qa"],
        phaseId: "product-engineering",
        order: 4,
      },
      {
        id: "eng:5:documentation",
        name: "Documentation",
        description:
          "API docs, architecture docs, developer guide, deployment guide.",
        skillIds: ["product:engineering:documentation"],
        phaseId: "product-engineering",
        order: 5,
      },
    ],
  },

  // ── Phase 6: Sales & Marketing ────────────────────────────────────
  {
    id: "sales-marketing",
    name: "Sales & Marketing",
    order: 6,
    steps: [
      {
        id: "sm:1:analysis",
        name: "Market Analysis",
        description:
          "Influencer posts, SEO keywords, lead enrichment, backlink opportunities.",
        skillIds: ["sm:analysis", "sm:lead-gen:enricher"],
        phaseId: "sales-marketing",
        order: 1,
      },
      {
        id: "sm:2:css-manager",
        name: "Customer Success",
        description:
          "Feedback analysis, changelog planning, sentiment analysis.",
        skillIds: ["sm:css-manager", "sm:analysis:feedback"],
        phaseId: "sales-marketing",
        order: 2,
      },
      {
        id: "sm:3:website",
        name: "Website Architecture",
        description:
          "Landing page, about us, pricing page, contact page.",
        skillIds: ["product:design:website-architecture", "sm:css:landing-page"],
        phaseId: "sales-marketing",
        order: 3,
      },
      {
        id: "sm:4:seo",
        name: "Programmatic SEO",
        description:
          "SEO templates, solution pages, keyword targeting, content clusters.",
        skillIds: ["sm:seo"],
        phaseId: "sales-marketing",
        order: 4,
      },
      {
        id: "sm:5:lead-magnet",
        name: "Lead Magnets",
        description:
          "Exit pop-ups, lead magnet content, free tools, gated resources.",
        skillIds: ["sm:lead-magnet"],
        phaseId: "sales-marketing",
        order: 5,
      },
      {
        id: "sm:6:video",
        name: "Video Content",
        description:
          "Script ideation, launch video, tutorial videos, shorts, thumbnails, YouTube descriptions.",
        skillIds: ["sm:content:video"],
        phaseId: "sales-marketing",
        order: 6,
      },
      {
        id: "sm:7:content",
        name: "Written & Paid Content",
        description:
          "Organic (LinkedIn, blog, Product Hunt, X, Reddit, HN), Paid (Google, Meta, Reddit, X ads), Emails (newsletter, churn).",
        skillIds: [
          "sm:content:written",
          "sm:content:image",
          "sm:outreach:paid-ads",
          "sm:outreach:email",
          "sm:outreach:product-hunt",
          "sm:css:launch-posts",
        ],
        phaseId: "sales-marketing",
        order: 7,
      },
      {
        id: "sm:8:community",
        name: "Community",
        description:
          "Events (attendee scheduler, live sessions), Education (courses, cohorts, materials), Partnerships (finder, swag, integrations).",
        skillIds: [
          "sm:community",
          "sm:community:events",
          "sm:community:education",
          "sm:community:partnerships",
        ],
        phaseId: "sales-marketing",
        order: 8,
      },
      {
        id: "sm:9:outreach",
        name: "Outreach & Lead Gen",
        description:
          "Full lead gen pipeline, influencer marketing, cold outreach, partnership outreach.",
        skillIds: [
          "sm:outreach",
          "sm:lead-gen",
          "sm:lead-gen:contact",
          "sm:outreach:influencer",
        ],
        phaseId: "sales-marketing",
        order: 9,
      },
    ],
  },
];

/** Flat list of all steps in pipeline order */
export function allSteps(): Array<{
  phaseId: string;
  phaseName: string;
  stepId: string;
  stepName: string;
  order: number;
}> {
  const result: Array<{
    phaseId: string;
    phaseName: string;
    stepId: string;
    stepName: string;
    order: number;
  }> = [];
  let globalOrder = 0;
  for (const phase of PIPELINE_PHASES) {
    for (const step of phase.steps) {
      result.push({
        phaseId: phase.id,
        phaseName: phase.name,
        stepId: step.id,
        stepName: step.name,
        order: ++globalOrder,
      });
    }
  }
  return result;
}

/** Get the next step after a given stepId, or null if pipeline is complete */
export function nextStep(
  currentStepId: string,
): { phaseId: string; stepId: string } | null {
  const flat = allSteps();
  const idx = flat.findIndex((s) => s.stepId === currentStepId);
  if (idx < 0 || idx >= flat.length - 1) return null;
  const next = flat[idx + 1]!;
  return { phaseId: next.phaseId, stepId: next.stepId };
}

/** Get step definition by ID */
export function getStepDefinition(
  stepId: string,
): import("./types.js").PipelineStepDefinition | null {
  for (const phase of PIPELINE_PHASES) {
    const step = phase.steps.find((s) => s.id === stepId);
    if (step) return step;
  }
  return null;
}
