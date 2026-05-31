"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import type { CountSpec, Traction } from "@/lib/customize";

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

export function TractionSlide() {
  return (
    <Slide label="Traction">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.traction;

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="05" kicker="Traction" title={data.title} titleAccent={data.titleAccent} subtitle={data.subtitle} />
        </div>

        <div className="mt-12 grid grid-cols-[1.05fr_0.95fr] items-stretch gap-12">
          <GrowthChart data={data} />

          <div className="grid grid-cols-2 gap-x-10 gap-y-9 self-center">
            {data.stats.map((s) => (
              <div key={s.label}>
                <span className="text-[calc(13px*var(--scale-label))] uppercase tracking-[0.2em] text-ink/55">{s.label}</span>
                <div
                  data-count={String(s.count.to)}
                  data-prefix={s.count.prefix ?? ""}
                  data-suffix={s.count.suffix ?? ""}
                  data-decimals={String(s.count.decimals ?? 0)}
                  className="display text-[calc(56px*var(--scale-title))] leading-none text-ink tnum"
                >
                  {formatCount(s.count)}
                </div>
                {s.delta ? (
                  <span className={s.deltaTone === "down" ? "text-[calc(14px*var(--scale-label))] tnum text-ink/45" : "text-[calc(14px*var(--scale-label))] tnum text-sage"}>
                    {s.delta}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-ink/12 pt-5">
          <p data-anim className="text-[calc(19px*var(--scale-body))] leading-relaxed text-terracotta-300">
            {data.milestone}
          </p>
        </div>
      </div>
    </SlideFit>
  );
}

function GrowthChart({ data }: { data: Traction }) {
  const W = 520;
  const H = 300;
  const padL = 8;
  const padR = 8;
  const padT = 16;
  const padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const series = data.series.length ? data.series : [0, 1];
  const max = Math.max(...series, 1);

  const xAt = (i: number) => (series.length <= 1 ? padL : padL + (i / (series.length - 1)) * innerW);
  const yAt = (v: number) => padT + (1 - v / max) * innerH;

  const linePath = series.map((v, i) => `${i === 0 ? "M" : "L"} ${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${xAt(series.length - 1).toFixed(1)} ${(H - padB).toFixed(1)} L ${xAt(0).toFixed(1)} ${(H - padB).toFixed(1)} Z`;

  return (
    <div data-anim className="relative border border-ink/15 bg-cream-50/50 p-6">
      <div className="flex items-baseline justify-between">
        <span className="text-[calc(13px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/55">ARR trajectory</span>
        <span className="text-[calc(13px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/40 tnum">$K</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full overflow-visible" style={{ aspectRatio: `${W} / ${H}` }}>
        <defs>
          <linearGradient id="tractionFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(var(--accent-rgb))" stopOpacity="0.22" />
            <stop offset="100%" stopColor="rgb(var(--accent-rgb))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#tractionFill)" stroke="none" />
        <path data-path d={linePath} fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "rgb(var(--accent-rgb))" }} />
        <circle data-pop cx={xAt(series.length - 1)} cy={yAt(series[series.length - 1] ?? 0)} r="4.5" style={{ fill: "rgb(var(--accent-rgb))" }} />
        {data.seriesLabels.map((q, i) =>
          q ? (
            <text key={`${q}-${i}`} x={xAt(i)} y={H - 8} fontSize="11" textAnchor="middle" className="tnum" style={{ fill: "rgb(var(--ink-rgb) / 0.5)" }}>
              {q}
            </text>
          ) : null,
        )}
      </svg>
    </div>
  );
}
