"use client";

import { useCustomize } from "./CustomizeProvider";
import {
  CountSpecEditor,
  FieldLabel,
  ListEditor,
  NumberField,
  Row,
  Section,
  SelectField,
  TextArea,
  TextField,
} from "./widgets";
import type {
  AskMilestone,
  CompPlayer,
  FundUse,
  MarketRing,
  PricingTier,
  ProductStep,
  RoadmapPhase,
  SolutionPillar,
  SlidesConfig,
  TeamMember,
  Tone,
  TractionStat,
  UnitMetric,
} from "@/lib/customize";

// ── helper hook so each editor is a one-liner ────────────────────────────

function useSliceUpdater<K extends keyof SlidesConfig>(key: K) {
  const { config, update } = useCustomize();
  const value = config.slides[key];
  const set = (patch: Partial<SlidesConfig[K]>) => {
    update({ slides: { [key]: { ...(value as object), ...patch } } as Partial<SlidesConfig> });
  };
  return [value, set] as const;
}

const TONE_OPTIONS: { value: Tone; label: string }[] = [
  { value: "up", label: "Up" },
  { value: "down", label: "Down" },
  { value: "neutral", label: "Neutral" },
];
const YESNO = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

// ════════════════════════════════════════════════════════════════════════
// 01 · Cover
// ════════════════════════════════════════════════════════════════════════

export function CoverEditor() {
  const [data, set] = useSliceUpdater("cover");
  return (
    <Section id="cover" number="05" title="Slide 01 — Cover">
      <Row label="Eyebrow"><TextField value={data.eyebrow} onChange={(v) => set({ eyebrow: v })} /></Row>
      <Row label="Sub-headline" hint="The one-paragraph promise under the hero."><TextArea value={data.subhead} onChange={(v) => set({ subhead: v })} /></Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 02 · Problem
// ════════════════════════════════════════════════════════════════════════

export function ProblemEditor() {
  const [data, set] = useSliceUpdater("problem");
  return (
    <Section id="problem" number="06" title="Slide 02 — Problem">
      <Row label="Eyebrow"><TextField value={data.eyebrow} onChange={(v) => set({ eyebrow: v })} /></Row>
      <Row label="Headline"><TextField value={data.headline} onChange={(v) => set({ headline: v })} /></Row>
      <Row label="Headline (accent)" hint="Rendered in the accent color on its own line."><TextField value={data.headlineAccent ?? ""} onChange={(v) => set({ headlineAccent: v })} /></Row>
      <Row label="Body"><TextArea value={data.body} onChange={(v) => set({ body: v })} /></Row>
      <Row label="Headline stat">
        <div className="space-y-3 rounded-2xl border border-ink/12 bg-cream-50/60 p-5">
          <CountSpecEditor value={data.stat.count} onChange={(c) => set({ stat: { ...data.stat, count: c } })} />
          <TextField value={data.stat.label} onChange={(v) => set({ stat: { ...data.stat, label: v } })} placeholder="what the number means" />
        </div>
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 03 · Solution
// ════════════════════════════════════════════════════════════════════════

export function SolutionEditor() {
  const [data, set] = useSliceUpdater("solution");
  return (
    <Section id="solution" number="07" title="Slide 03 — Solution">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Title (accent)"><TextField value={data.titleAccent ?? ""} onChange={(v) => set({ titleAccent: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Pillars" hint="Three reads best.">
        <ListEditor
          items={data.pillars}
          onChange={(pillars) => set({ pillars })}
          newItem={(): SolutionPillar => ({ name: "New pillar", promise: "" })}
          itemLabel={(p) => p.name}
          minItems={1}
          renderItem={(p, upd) => (
            <>
              <FieldLabel label="Name"><TextField value={p.name} onChange={(v) => upd({ name: v })} /></FieldLabel>
              <FieldLabel label="Promise"><TextArea value={p.promise} onChange={(v) => upd({ promise: v })} /></FieldLabel>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 04 · Market
// ════════════════════════════════════════════════════════════════════════

export function MarketEditor() {
  const [data, set] = useSliceUpdater("market");
  return (
    <Section id="market" number="08" title="Slide 04 — Market">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Rings (TAM / SAM / SOM)" hint="Three rings, outer → inner.">
        <ListEditor
          items={data.rings}
          onChange={(rings) => set({ rings })}
          newItem={(): MarketRing => ({ label: "SOM", value: "$0", count: { to: 0, prefix: "$" }, note: "" })}
          itemLabel={(r) => r.label}
          minItems={1}
          renderItem={(r, upd) => (
            <>
              <div className="grid grid-cols-2 gap-3">
                <FieldLabel label="Label"><TextField value={r.label} onChange={(v) => upd({ label: v })} /></FieldLabel>
                <FieldLabel label="Static (fallback)"><TextField value={r.value} onChange={(v) => upd({ value: v })} /></FieldLabel>
              </div>
              <FieldLabel label="Animated count"><CountSpecEditor value={r.count} onChange={(c) => upd({ count: c })} /></FieldLabel>
              <FieldLabel label="Note"><TextArea value={r.note} onChange={(v) => upd({ note: v })} /></FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Insight line"><TextArea value={data.insight} onChange={(v) => set({ insight: v })} /></Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 05 · Product
// ════════════════════════════════════════════════════════════════════════

export function ProductEditor() {
  const [data, set] = useSliceUpdater("product");
  return (
    <Section id="product" number="09" title="Slide 05 — Product">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Steps">
        <ListEditor
          items={data.steps}
          onChange={(steps) => set({ steps })}
          newItem={(): ProductStep => ({ n: String(data.steps.length + 1).padStart(2, "0"), title: "", body: "" })}
          itemLabel={(s) => `${s.n} · ${s.title || "Step"}`}
          minItems={1}
          renderItem={(s, upd) => (
            <>
              <div className="grid grid-cols-[100px_1fr] gap-3">
                <FieldLabel label="Number"><TextField value={s.n} onChange={(v) => upd({ n: v })} /></FieldLabel>
                <FieldLabel label="Title"><TextField value={s.title} onChange={(v) => upd({ title: v })} /></FieldLabel>
              </div>
              <FieldLabel label="Body"><TextArea value={s.body} onChange={(v) => upd({ body: v })} /></FieldLabel>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 06 · Traction
// ════════════════════════════════════════════════════════════════════════

export function TractionEditor() {
  const [data, set] = useSliceUpdater("traction");
  return (
    <Section id="traction" number="10" title="Slide 06 — Traction">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Title (accent)"><TextField value={data.titleAccent ?? ""} onChange={(v) => set({ titleAccent: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Stat tiles">
        <ListEditor
          items={data.stats}
          onChange={(stats) => set({ stats })}
          newItem={(): TractionStat => ({ label: "New metric", value: "0", count: { to: 0 }, delta: "", deltaTone: "up" })}
          itemLabel={(s) => s.label}
          renderItem={(s, upd) => (
            <>
              <div className="grid grid-cols-2 gap-3">
                <FieldLabel label="Label"><TextField value={s.label} onChange={(v) => upd({ label: v })} /></FieldLabel>
                <FieldLabel label="Static (fallback)"><TextField value={s.value} onChange={(v) => upd({ value: v })} /></FieldLabel>
              </div>
              <FieldLabel label="Animated count"><CountSpecEditor value={s.count} onChange={(c) => upd({ count: c })} /></FieldLabel>
              <div className="grid grid-cols-[1fr_180px] gap-3">
                <FieldLabel label="Delta caption"><TextField value={s.delta ?? ""} onChange={(v) => upd({ delta: v })} placeholder="▲ 22% MoM" /></FieldLabel>
                <FieldLabel label="Tone"><SelectField value={s.deltaTone ?? "up"} onChange={(v) => upd({ deltaTone: v })} options={TONE_OPTIONS} /></FieldLabel>
              </div>
            </>
          )}
        />
      </Row>
      <Row label="Chart values" hint="Comma-separated numbers (e.g. ARR by month).">
        <TextField
          value={data.series.join(", ")}
          onChange={(v) => set({ series: v.split(/[,\s]+/).map((s) => Number.parseFloat(s)).filter((n) => Number.isFinite(n)) })}
          placeholder="120, 180, 240, …"
        />
      </Row>
      <Row label="Chart labels" hint="Comma-separated; blank entries hide a tick. Should match the value count.">
        <TextField
          value={data.seriesLabels.join(", ")}
          onChange={(v) => set({ seriesLabels: v.split(",").map((s) => s.trim()) })}
          placeholder="Q1, , , Q2, …"
        />
      </Row>
      <Row label="Milestone line"><TextArea value={data.milestone} onChange={(v) => set({ milestone: v })} /></Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 07 · Business model
// ════════════════════════════════════════════════════════════════════════

export function BusinessModelEditor() {
  const [data, set] = useSliceUpdater("businessModel");
  return (
    <Section id="model" number="11" title="Slide 07 — Business model">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Pricing tiers">
        <ListEditor
          items={data.tiers}
          onChange={(tiers) => set({ tiers })}
          newItem={(): PricingTier => ({ name: "Tier", price: "$0", tagline: "", featured: false })}
          itemLabel={(t) => t.name}
          minItems={1}
          renderItem={(t, upd) => (
            <>
              <div className="grid grid-cols-[1fr_1fr_120px] gap-3">
                <FieldLabel label="Name"><TextField value={t.name} onChange={(v) => upd({ name: v })} /></FieldLabel>
                <FieldLabel label="Price"><TextField value={t.price} onChange={(v) => upd({ price: v })} /></FieldLabel>
                <FieldLabel label="Featured"><SelectField value={t.featured ? "yes" : "no"} onChange={(v) => upd({ featured: v === "yes" })} options={YESNO} /></FieldLabel>
              </div>
              <FieldLabel label="Tagline"><TextField value={t.tagline} onChange={(v) => upd({ tagline: v })} /></FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Unit economics">
        <ListEditor
          items={data.unitEconomics}
          onChange={(unitEconomics) => set({ unitEconomics })}
          newItem={(): UnitMetric => ({ label: "Metric", value: "0", count: { to: 0 } })}
          itemLabel={(m) => m.label}
          renderItem={(m, upd) => (
            <>
              <div className="grid grid-cols-2 gap-3">
                <FieldLabel label="Label"><TextField value={m.label} onChange={(v) => upd({ label: v })} /></FieldLabel>
                <FieldLabel label="Static (fallback)"><TextField value={m.value} onChange={(v) => upd({ value: v })} /></FieldLabel>
              </div>
              <FieldLabel label="Animated count"><CountSpecEditor value={m.count} onChange={(c) => upd({ count: c })} /></FieldLabel>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 08 · Competition
// ════════════════════════════════════════════════════════════════════════

export function CompetitionEditor() {
  const [data, set] = useSliceUpdater("competition");
  return (
    <Section id="competition" number="12" title="Slide 08 — Competition">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="X axis" hint="Horizontal: low (left) → high (right).">
        <div className="grid grid-cols-2 gap-3">
          <FieldLabel label="Low (left)"><TextField value={data.axisX.low} onChange={(v) => set({ axisX: { ...data.axisX, low: v } })} /></FieldLabel>
          <FieldLabel label="High (right)"><TextField value={data.axisX.high} onChange={(v) => set({ axisX: { ...data.axisX, high: v } })} /></FieldLabel>
        </div>
      </Row>
      <Row label="Y axis" hint="Vertical: low (bottom) → high (top).">
        <div className="grid grid-cols-2 gap-3">
          <FieldLabel label="Low (bottom)"><TextField value={data.axisY.low} onChange={(v) => set({ axisY: { ...data.axisY, low: v } })} /></FieldLabel>
          <FieldLabel label="High (top)"><TextField value={data.axisY.high} onChange={(v) => set({ axisY: { ...data.axisY, high: v } })} /></FieldLabel>
        </div>
      </Row>
      <Row label="Players" hint="x, y are 0..1 (0 = left/bottom, 1 = right/top). Mark one 'self'.">
        <ListEditor
          items={data.players}
          onChange={(players) => set({ players })}
          newItem={(): CompPlayer => ({ name: "New", x: 0.5, y: 0.5, size: 16, self: false })}
          itemLabel={(p) => p.name + (p.self ? " (self)" : "")}
          renderItem={(p, upd) => (
            <>
              <TextField value={p.name} onChange={(v) => upd({ name: v })} placeholder="Name" />
              <div className="grid grid-cols-4 gap-3">
                <FieldLabel label="x (0–1)"><NumberField value={p.x} step={0.05} min={0} max={1} onChange={(n) => upd({ x: n })} /></FieldLabel>
                <FieldLabel label="y (0–1)"><NumberField value={p.y} step={0.05} min={0} max={1} onChange={(n) => upd({ y: n })} /></FieldLabel>
                <FieldLabel label="Size (px)"><NumberField value={p.size} step={1} min={4} max={60} onChange={(n) => upd({ size: n })} /></FieldLabel>
                <FieldLabel label="Self?"><SelectField value={p.self ? "yes" : "no"} onChange={(v) => upd({ self: v === "yes" })} options={YESNO} /></FieldLabel>
              </div>
            </>
          )}
        />
      </Row>
      <Row label="Our edge"><TextArea value={data.edge} onChange={(v) => set({ edge: v })} /></Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 09 · Team
// ════════════════════════════════════════════════════════════════════════

export function TeamEditor() {
  const [data, set] = useSliceUpdater("team");
  return (
    <Section id="team" number="13" title="Slide 09 — Team">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Members">
        <ListEditor
          items={data.members}
          onChange={(members) => set({ members })}
          newItem={(): TeamMember => ({ name: "New member", role: "", bio: "", prev: "" })}
          itemLabel={(m) => m.name}
          minItems={1}
          renderItem={(m, upd) => (
            <>
              <div className="grid grid-cols-2 gap-3">
                <FieldLabel label="Name"><TextField value={m.name} onChange={(v) => upd({ name: v })} /></FieldLabel>
                <FieldLabel label="Role"><TextField value={m.role} onChange={(v) => upd({ role: v })} /></FieldLabel>
              </div>
              <FieldLabel label="Bio"><TextArea value={m.bio} onChange={(v) => upd({ bio: v })} /></FieldLabel>
              <FieldLabel label="Prior (logos / past roles)"><TextField value={m.prev} onChange={(v) => upd({ prev: v })} placeholder="ex-Stripe · ex-Gong" /></FieldLabel>
            </>
          )}
        />
      </Row>
      <Row label="Backing line"><TextField value={data.backing} onChange={(v) => set({ backing: v })} /></Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 10 · Roadmap
// ════════════════════════════════════════════════════════════════════════

export function RoadmapEditor() {
  const [data, set] = useSliceUpdater("roadmap");
  return (
    <Section id="roadmap" number="14" title="Slide 10 — Roadmap">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Phases">
        <ListEditor
          items={data.phases}
          onChange={(phases) => set({ phases })}
          newItem={(): RoadmapPhase => ({ when: "Next", title: "New phase", items: [], done: false })}
          itemLabel={(p) => p.title}
          minItems={1}
          renderItem={(p, upd) => (
            <>
              <div className="grid grid-cols-[1fr_1fr_120px] gap-3">
                <FieldLabel label="When"><TextField value={p.when} onChange={(v) => upd({ when: v })} /></FieldLabel>
                <FieldLabel label="Title"><TextField value={p.title} onChange={(v) => upd({ title: v })} /></FieldLabel>
                <FieldLabel label="Shipped?"><SelectField value={p.done ? "yes" : "no"} onChange={(v) => upd({ done: v === "yes" })} options={YESNO} /></FieldLabel>
              </div>
              <FieldLabel label="Items">
                <StringList items={p.items} onChange={(items) => upd({ items })} placeholder="Deliverable" />
              </FieldLabel>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════
// 11 · Ask
// ════════════════════════════════════════════════════════════════════════

export function AskEditor() {
  const [data, set] = useSliceUpdater("ask");
  return (
    <Section id="ask" number="15" title="Slide 11 — The ask">
      <Row label="Title"><TextField value={data.title} onChange={(v) => set({ title: v })} /></Row>
      <Row label="Title (accent)"><TextField value={data.titleAccent ?? ""} onChange={(v) => set({ titleAccent: v })} /></Row>
      <Row label="Subtitle"><TextArea value={data.subtitle} onChange={(v) => set({ subtitle: v })} /></Row>
      <Row label="Use of funds" hint="Percent shares; should sum to 100.">
        <ListEditor
          items={data.useOfFunds}
          onChange={(useOfFunds) => set({ useOfFunds })}
          newItem={(): FundUse => ({ label: "New", pct: 0 })}
          itemLabel={(f) => `${f.label} · ${f.pct}%`}
          minItems={1}
          renderItem={(f, upd) => (
            <div className="grid grid-cols-[1fr_140px] gap-3">
              <FieldLabel label="Label"><TextField value={f.label} onChange={(v) => upd({ label: v })} /></FieldLabel>
              <FieldLabel label="Percent"><NumberField value={f.pct} step={1} min={0} max={100} onChange={(n) => upd({ pct: n })} /></FieldLabel>
            </div>
          )}
        />
      </Row>
      <Row label="Milestones">
        <ListEditor
          items={data.milestones}
          onChange={(milestones) => set({ milestones })}
          newItem={(): AskMilestone => ({ metric: "Metric", target: "" })}
          itemLabel={(m) => m.metric}
          minItems={1}
          renderItem={(m, upd) => (
            <div className="grid grid-cols-2 gap-3">
              <FieldLabel label="Metric"><TextField value={m.metric} onChange={(v) => upd({ metric: v })} /></FieldLabel>
              <FieldLabel label="Target"><TextField value={m.target} onChange={(v) => upd({ target: v })} placeholder="$2.4M → $8M" /></FieldLabel>
            </div>
          )}
        />
      </Row>
      <Row label="Closing note" hint="Sits just before the contact email."><TextField value={data.closingNote} onChange={(v) => set({ closingNote: v })} /></Row>
    </Section>
  );
}

// ── small shared helpers ─────────────────────────────────────────────────

function StringList({
  items,
  onChange,
  placeholder,
}: {
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  const setAt = (i: number, v: string) => onChange(items.map((it, idx) => (idx === i ? v : it)));
  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <TextField value={item} onChange={(v) => setAt(i, v)} placeholder={placeholder} />
          <button
            type="button"
            onClick={() => remove(i)}
            aria-label="Remove"
            className="grid h-7 w-7 place-items-center rounded-full border border-ink/15 text-[14px] text-ink/65 transition hover:border-terracotta-300 hover:text-terracotta-300"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, ""])}
        className="inline-flex items-center gap-2 rounded-full border border-dashed border-ink/30 px-3 py-1 text-[10.5px] uppercase tracking-[0.18em] text-ink/65 transition hover:border-terracotta-300 hover:text-terracotta-300"
      >
        + Add
      </button>
    </div>
  );
}
