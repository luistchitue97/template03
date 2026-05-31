import { SLIDE_DEFAULTS } from "./slides-defaults";

export const STORAGE_KEY = "template-03.customize.v1";

// ── THEME ─────────────────────────────────────────────────────────────────

export type DisplayFontId = "grotesk" | "sora" | "intertight";
export type SansFontId = "inter" | "manrope" | "plex";
export type BackgroundToneId = "obsidian" | "graphite" | "ivory" | "cream";

export type ThemeConfig = {
  accentRgb: string;
  backgroundTone: BackgroundToneId;
  displayFont: DisplayFontId;
  sansFont: SansFontId;
};

// ── TYPOGRAPHY (per-category text scale multipliers) ──────────────────────

export type TypographyConfig = {
  /** Hero / cover-page headlines. */
  scaleDisplay: number;
  /** Slide titles and h2-style headings. */
  scaleTitle: number;
  /** Lead paragraphs, slide subtitles. */
  scaleSubtitle: number;
  /** Body copy, paragraphs, list items. */
  scaleBody: number;
  /** Small uppercase eyebrows, tags, micro-labels. */
  scaleLabel: number;
};

export const DEFAULT_TYPOGRAPHY: TypographyConfig = {
  scaleDisplay: 1,
  scaleTitle: 1,
  scaleSubtitle: 1,
  scaleBody: 1,
  scaleLabel: 1,
};

export const TYPOGRAPHY_BOUNDS = { min: 0.7, max: 1.6, step: 0.05 } as const;

// ── IDENTITY (Cover + Ask callback) ───────────────────────────────────────

export type IdentityConfig = {
  companyName: string;
  oneLiner: string;
  presenter: string;
  presenterRole: string;
  roundLabel: string;
  raiseAmount: string;
  date: string;
  contactEmail: string;
  heroLineA: string;
  heroLineB: string;
};

// ── SHARED PRIMITIVES ─────────────────────────────────────────────────────

export type CountSpec = {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export type Tone = "up" | "down" | "neutral";

// ── PER-SLIDE TYPES ───────────────────────────────────────────────────────

export type Cover = { eyebrow: string; subhead: string };

export type ProblemStat = { count: CountSpec; label: string };
export type Problem = {
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  body: string;
  stat: ProblemStat;
};

export type SolutionPillar = { name: string; promise: string };
export type Solution = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  pillars: SolutionPillar[];
};

export type MarketRing = { label: string; value: string; count: CountSpec; note: string };
export type Market = {
  title: string;
  subtitle: string;
  rings: MarketRing[];
  insight: string;
};

export type ProductStep = { n: string; title: string; body: string };
export type Product = {
  title: string;
  subtitle: string;
  steps: ProductStep[];
};

export type TractionStat = {
  label: string;
  value: string;
  count: CountSpec;
  delta?: string;
  deltaTone?: Tone;
};
export type Traction = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  stats: TractionStat[];
  series: number[];
  seriesLabels: string[];
  milestone: string;
};

export type PricingTier = { name: string; price: string; tagline: string; featured?: boolean };
export type UnitMetric = { label: string; value: string; count: CountSpec };
export type BusinessModel = {
  title: string;
  subtitle: string;
  tiers: PricingTier[];
  unitEconomics: UnitMetric[];
};

export type CompPlayer = { name: string; x: number; y: number; size: number; self?: boolean };
export type AxisLabels = { low: string; high: string };
export type Competition = {
  title: string;
  subtitle: string;
  axisX: AxisLabels;
  axisY: AxisLabels;
  players: CompPlayer[];
  edge: string;
};

export type TeamMember = { name: string; role: string; bio: string; prev: string };
export type Team = {
  title: string;
  subtitle: string;
  members: TeamMember[];
  backing: string;
};

export type RoadmapPhase = { when: string; title: string; items: string[]; done?: boolean };
export type Roadmap = {
  title: string;
  subtitle: string;
  phases: RoadmapPhase[];
};

export type FundUse = { label: string; pct: number };
export type AskMilestone = { metric: string; target: string };
export type Ask = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  useOfFunds: FundUse[];
  milestones: AskMilestone[];
  closingNote: string;
};

export type SlidesConfig = {
  cover: Cover;
  problem: Problem;
  solution: Solution;
  market: Market;
  product: Product;
  traction: Traction;
  businessModel: BusinessModel;
  competition: Competition;
  team: Team;
  roadmap: Roadmap;
  ask: Ask;
};

export type CustomizeConfig = {
  theme: ThemeConfig;
  identity: IdentityConfig;
  typography: TypographyConfig;
  slides: SlidesConfig;
};

// ── DEFAULTS ──────────────────────────────────────────────────────────────

export const DEFAULT_CONFIG: CustomizeConfig = {
  theme: {
    accentRgb: "199 93 62",
    backgroundTone: "obsidian",
    displayFont: "grotesk",
    sansFont: "inter",
  },
  identity: {
    companyName: "Halcyon",
    oneLiner: "The system of record for revenue operations.",
    presenter: "Maya Okafor",
    presenterRole: "Co-founder & CEO",
    roundLabel: "Raising · Seed",
    raiseAmount: "$3.5M",
    date: "May 2026",
    contactEmail: "maya@halcyon.com",
    heroLineA: "Revenue runs",
    heroLineB: "on guesswork.",
  },
  typography: DEFAULT_TYPOGRAPHY,
  slides: SLIDE_DEFAULTS,
};

// Background tone presets. `obsidian` (cinematic black) is the default; `ivory`
// is the light alternate the deck-chrome toggle flips to. `cream` + `graphite`
// are kept so the toggle and any saved configs referencing them still resolve.
export const BACKGROUND_TONES: Record<
  BackgroundToneId,
  { label: string; bg: string; bg50: string; ink: string }
> = {
  obsidian: { label: "Obsidian", bg: "8 8 10",    bg50: "18 18 22", ink: "245 244 242" },
  graphite: { label: "Graphite", bg: "20 22 26",  bg50: "30 33 38", ink: "240 240 243" },
  ivory:    { label: "Ivory",    bg: "251 248 242", bg50: "255 253 247", ink: "26 22 18" },
  cream:    { label: "Cream",    bg: "245 240 232", bg50: "251 248 242", ink: "26 22 18" },
};

export const ACCENT_PRESETS: { id: string; label: string; rgb: string }[] = [
  { id: "terracotta", label: "Terracotta", rgb: "199 93 62" },
  { id: "ember",      label: "Ember",      rgb: "230 126 34" },
  { id: "electric",   label: "Electric",   rgb: "78 130 255" },
  { id: "violet",     label: "Violet",     rgb: "139 110 246" },
  { id: "emerald",    label: "Emerald",    rgb: "52 199 130" },
  { id: "rose",       label: "Rose",       rgb: "233 88 120" },
];

export const DISPLAY_FONTS: Record<DisplayFontId, { label: string; cssVar: string; preview: string }> = {
  grotesk:    { label: "Space Grotesk", cssVar: "var(--font-space-grotesk)", preview: "Geometric · technical" },
  sora:       { label: "Sora",          cssVar: "var(--font-sora)",          preview: "Modern · confident" },
  intertight: { label: "Inter Tight",   cssVar: "var(--font-inter-tight)",   preview: "Neutral · dense" },
};

export const SANS_FONTS: Record<SansFontId, { label: string; cssVar: string; preview: string }> = {
  inter:   { label: "Inter",         cssVar: "var(--font-inter)",   preview: "Modern · neutral" },
  manrope: { label: "Manrope",       cssVar: "var(--font-manrope)", preview: "Geometric · friendly" },
  plex:    { label: "IBM Plex Sans", cssVar: "var(--font-plex)",    preview: "Technical · square" },
};

// ── STORAGE ───────────────────────────────────────────────────────────────

export function hexToRgbTriplet(hex: string): string | null {
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export function rgbTripletToHex(triplet: string): string {
  const parts = triplet.trim().split(/\s+/).map((n) => Number.parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return "#000000";
  return "#" + parts.map((n) => n.toString(16).padStart(2, "0")).join("");
}

export function loadConfig(): CustomizeConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<CustomizeConfig>;
    // Deep-merge defaults so new schema fields don't crash older saved configs.
    return {
      theme: { ...DEFAULT_CONFIG.theme, ...(parsed.theme ?? {}) },
      identity: { ...DEFAULT_CONFIG.identity, ...(parsed.identity ?? {}) },
      typography: { ...DEFAULT_CONFIG.typography, ...(parsed.typography ?? {}) },
      slides: mergeSlides(parsed.slides),
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function mergeSlides(saved: Partial<SlidesConfig> | undefined): SlidesConfig {
  const d = DEFAULT_CONFIG.slides;
  if (!saved) return d;
  return {
    cover:         { ...d.cover,         ...(saved.cover ?? {}) },
    problem:       { ...d.problem,       ...(saved.problem ?? {}) },
    solution:      { ...d.solution,      ...(saved.solution ?? {}) },
    market:        { ...d.market,        ...(saved.market ?? {}) },
    product:       { ...d.product,       ...(saved.product ?? {}) },
    traction:      { ...d.traction,      ...(saved.traction ?? {}) },
    businessModel: { ...d.businessModel, ...(saved.businessModel ?? {}) },
    competition:   { ...d.competition,   ...(saved.competition ?? {}) },
    team:          { ...d.team,          ...(saved.team ?? {}) },
    roadmap:       { ...d.roadmap,       ...(saved.roadmap ?? {}) },
    ask:           { ...d.ask,           ...(saved.ask ?? {}) },
  };
}

export function saveConfig(cfg: CustomizeConfig): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore quota / privacy mode failures
  }
}
