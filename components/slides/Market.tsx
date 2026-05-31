"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import type { CountSpec } from "@/lib/customize";

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

export function MarketSlide() {
  return (
    <Slide label="Market">
      <SlideContent />
    </Slide>
  );
}

// Concentric TAM / SAM / SOM rings, drawn outer→inner.
const RADII = [120, 80, 44];

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.market;
  const rings = data.rings.slice(0, 3);

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="03" kicker="Market" title={data.title} titleAccent="consolidating." subtitle={data.subtitle} />
        </div>

        <div className="mt-12 grid grid-cols-[0.9fr_1.1fr] items-center gap-12">
          <div data-anim className="relative grid aspect-square w-full place-items-center">
            <svg viewBox="0 0 300 300" className="w-full max-w-[340px] overflow-visible">
              {rings.map((r, i) => (
                <circle
                  key={r.label}
                  data-path
                  cx="150"
                  cy="150"
                  r={RADII[i]}
                  fill="none"
                  strokeWidth={i === 0 ? 1.4 : 1.2}
                  style={{
                    stroke: i === 2 ? "rgb(var(--accent-rgb))" : "rgb(var(--ink-rgb) / 0.5)",
                  }}
                />
              ))}
              {rings.map((r, i) => (
                <text
                  key={`${r.label}-t`}
                  x="150"
                  y={150 - RADII[i] + 16}
                  textAnchor="middle"
                  fontSize="11"
                  style={{ letterSpacing: "0.22em", fill: "rgb(var(--ink-rgb) / 0.55)" }}
                >
                  {r.label}
                </text>
              ))}
              <circle data-pop cx="150" cy="150" r="4" style={{ fill: "rgb(var(--accent-rgb))" }} />
            </svg>
          </div>

          <div className="flex flex-col">
            {rings.map((r, idx) => (
              <div key={r.label} className={idx === 0 ? "pb-6" : "border-t border-ink/12 py-6 last:pb-0"}>
                <div className="flex items-baseline justify-between">
                  <span data-anim className="text-[calc(14px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/55">
                    {r.label}
                  </span>
                  <span
                    data-count={String(r.count.to)}
                    data-prefix={r.count.prefix ?? ""}
                    data-suffix={r.count.suffix ?? ""}
                    data-decimals={String(r.count.decimals ?? 0)}
                    className="display text-[calc(52px*var(--scale-title))] leading-none text-ink tnum"
                  >
                    {formatCount(r.count)}
                  </span>
                </div>
                <p data-anim className="mt-2 text-[calc(17px*var(--scale-body))] leading-snug text-ink/60">
                  {r.note}
                </p>
              </div>
            ))}
            <div className="border-t border-ink/12 pt-6">
              <p data-anim className="text-[calc(19px*var(--scale-body))] leading-relaxed text-terracotta-300">
                {data.insight}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
