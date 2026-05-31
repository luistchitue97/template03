"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";
import { cn } from "@/lib/cn";
import type { CountSpec } from "@/lib/customize";

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

export function BusinessModelSlide() {
  return (
    <Slide label="Business Model">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.businessModel;

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="06" kicker="Business model" title={data.title} subtitle={data.subtitle} />
        </div>

        <div className="mt-12 grid grid-cols-3 gap-5">
          {data.tiers.map((t) => (
            <div
              key={t.name}
              data-anim
              className={cn(
                "flex flex-col gap-3 rounded-2xl border p-7",
                t.featured
                  ? "border-terracotta-300 bg-terracotta-300/10"
                  : "border-ink/15 bg-cream-50/40",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-[calc(14px*var(--scale-label))] uppercase tracking-[0.2em] text-ink/60">{t.name}</span>
                {t.featured ? (
                  <span className="rounded-full bg-terracotta-300 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-cream">
                    Most popular
                  </span>
                ) : null}
              </div>
              <div className="display text-[calc(48px*var(--scale-title))] leading-none text-ink">{t.price}</div>
              <p className="text-[calc(17px*var(--scale-body))] leading-snug text-ink/60">{t.tagline}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-4 gap-px border-t border-ink/12 bg-ink/12 pt-px">
          {data.unitEconomics.map((m) => (
            <div key={m.label} data-anim className="flex flex-col gap-1.5 bg-cream pt-7">
              <span className="text-[calc(13px*var(--scale-label))] uppercase tracking-[0.2em] text-ink/55">{m.label}</span>
              <span
                data-count={String(m.count.to)}
                data-prefix={m.count.prefix ?? ""}
                data-suffix={m.count.suffix ?? ""}
                data-decimals={String(m.count.decimals ?? 0)}
                className="display text-[calc(52px*var(--scale-title))] leading-none text-terracotta-300 tnum"
              >
                {formatCount(m.count)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SlideFit>
  );
}
