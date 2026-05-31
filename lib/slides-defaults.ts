import type { SlidesConfig } from "./customize";

export const SLIDE_DEFAULTS: SlidesConfig = {
  cover: {
    eyebrow: "Seed Pitch · Confidential",
    subhead:
      "Halcyon turns the scattered signals of a go-to-market team into one trustworthy number — so revenue stops being a guess.",
  },

  problem: {
    eyebrow: "01 · The problem",
    headline: "Revenue forecasts are",
    headlineAccent: "fiction.",
    body:
      "Every quarter, RevOps teams stitch together six tools and a spreadsheet to answer one question — what will we close? The answer is wrong more often than it's right.",
    stat: { count: { to: 79, suffix: "%" }, label: "of B2B forecasts miss by >10% each quarter" },
  },

  solution: {
    title: "One source of truth for",
    titleAccent: "what's real.",
    subtitle:
      "Halcyon connects to your CRM, calls, and billing — then models the deals the way your best rep would, continuously.",
    pillars: [
      { name: "Capture", promise: "Every signal — emails, calls, usage — ingested automatically. No rep data entry." },
      { name: "Model",   promise: "A deal-level model scores risk and timing the way a seasoned VP would." },
      { name: "Decide",  promise: "One live number, with the why behind it, in the room where the call gets made." },
    ],
  },

  market: {
    title: "A category being",
    subtitle:
      "RevOps tooling is consolidating onto a system of record. The team that owns the forecast owns the stack.",
    rings: [
      { label: "TAM", value: "$48B", count: { to: 48, prefix: "$", suffix: "B" }, note: "Global revenue & sales tech spend" },
      { label: "SAM", value: "$9.2B", count: { to: 9.2, prefix: "$", suffix: "B", decimals: 1 }, note: "Mid-market + enterprise RevOps platforms" },
      { label: "SOM", value: "$640M", count: { to: 640, prefix: "$", suffix: "M" }, note: "Reachable in 5 yrs via PLG + design partners" },
    ],
    insight:
      "Legacy CRMs store data; they don't decide. The forecast layer is the wedge into the whole GTM stack.",
  },

  product: {
    title: "How Halcyon works.",
    subtitle: "Three steps, zero rep busywork. Live in a day, trusted in a week.",
    steps: [
      { n: "01", title: "Connect",  body: "OAuth into Salesforce/HubSpot, Gong, and your billing system. We backfill 24 months in minutes." },
      { n: "02", title: "Calibrate", body: "Halcyon learns your sales motion from closed-won/lost history — no manual rules." },
      { n: "03", title: "Call it",   body: "A live forecast with deal-level explanations updates the moment anything changes." },
    ],
  },

  traction: {
    title: "Growth that",
    titleAccent: "compounds.",
    subtitle: "18 months in, the curve is bending up and to the right — driven by expansion, not just new logos.",
    stats: [
      { label: "ARR",          value: "$2.4M", count: { to: 2.4, prefix: "$", suffix: "M", decimals: 1 }, delta: "▲ 22% MoM", deltaTone: "up" },
      { label: "Net retention", value: "141%", count: { to: 141, suffix: "%" }, delta: "▲ 9 pt", deltaTone: "up" },
      { label: "Paying teams",  value: "63",   count: { to: 63 }, delta: "+11 this qtr", deltaTone: "up" },
      { label: "Payback",       value: "7 mo", count: { to: 7, suffix: " mo" }, delta: "▼ from 13", deltaTone: "up" },
    ],
    series: [120, 180, 240, 330, 460, 640, 880, 1180, 1520, 1880, 2150, 2400],
    seriesLabels: ["", "", "", "Q2", "", "", "Q3", "", "", "Q4", "", "Now"],
    milestone: "Crossed $2M ARR with a 5-person team and zero paid acquisition.",
  },

  businessModel: {
    title: "We make money when our customers do.",
    subtitle: "Seat-based platform fee with usage expansion. Land with RevOps, expand to the whole revenue org.",
    tiers: [
      { name: "Team",       price: "$1.2k/mo", tagline: "Up to 15 seats · core forecast" },
      { name: "Growth",     price: "$4k/mo",   tagline: "Unlimited seats · scenarios · API", featured: true },
      { name: "Enterprise", price: "Custom",   tagline: "SSO, audit, dedicated model tuning" },
    ],
    unitEconomics: [
      { label: "ACV",          value: "$38K", count: { to: 38, prefix: "$", suffix: "K" } },
      { label: "Gross margin", value: "87%",  count: { to: 87, suffix: "%" } },
      { label: "LTV : CAC",    value: "5.4x", count: { to: 5.4, suffix: "x", decimals: 1 } },
      { label: "Logo churn",   value: "3%",   count: { to: 3, suffix: "%" } },
    ],
  },

  competition: {
    title: "Everyone reports. We decide.",
    subtitle: "Incumbents show you what happened. Halcyon tells you what's about to.",
    axisX: { low: "Backward-looking", high: "Predictive" },
    axisY: { low: "Point tool", high: "System of record" },
    players: [
      { name: "Halcyon",      x: 0.82, y: 0.80, size: 26, self: true },
      { name: "Legacy CRM",   x: 0.22, y: 0.78, size: 30 },
      { name: "BI dashboards", x: 0.30, y: 0.32, size: 18 },
      { name: "Forecast point tools", x: 0.62, y: 0.30, size: 16 },
      { name: "Spreadsheets", x: 0.14, y: 0.18, size: 14 },
    ],
    edge:
      "Our moat is the deal-outcome dataset — every forecast we score makes the next one sharper.",
  },

  team: {
    title: "Built by people who lived the problem.",
    subtitle: "Two-time operators from the teams that defined modern RevOps.",
    members: [
      { name: "Maya Okafor",  role: "Co-founder & CEO", bio: "Ran RevOps through a 0→$80M ARR scale.", prev: "ex-Stripe · ex-Gong" },
      { name: "Daniel Reyes", role: "Co-founder & CTO", bio: "Built forecasting ML for 2,000+ sales teams.", prev: "ex-Snowflake" },
      { name: "Priya Nair",   role: "Founding designer", bio: "Designed the analytics surface used daily by 1M+ reps.", prev: "ex-Linear" },
    ],
    backing: "Backed by operators from Stripe, Figma, and Datadog.",
  },

  roadmap: {
    title: "Where this goes.",
    subtitle: "From the forecast wedge to the revenue operating system.",
    phases: [
      { when: "Shipped",  title: "Forecast core", items: ["CRM + call ingestion", "Deal-level risk model", "Live forecast surface"], done: true },
      { when: "Now → Q3", title: "Decision layer", items: ["Scenario planning", "Pipeline what-ifs", "Slack + boardroom mode"] },
      { when: "Q4 → '27", title: "Revenue OS",     items: ["Quota & territory", "Comp modeling", "Open model API"] },
    ],
  },

  ask: {
    title: "Raising $3.5M to",
    titleAccent: "own the forecast.",
    subtitle: "18 months of runway to reach $8M ARR and category leadership in predictive RevOps.",
    useOfFunds: [
      { label: "Engineering & model", pct: 50 },
      { label: "Go-to-market",        pct: 32 },
      { label: "Operations",          pct: 18 },
    ],
    milestones: [
      { metric: "ARR",          target: "$2.4M → $8M" },
      { metric: "Paying teams", target: "63 → 200" },
      { metric: "Net retention", target: "hold ≥ 135%" },
    ],
    closingNote: "Let's talk · ",
  },
};
