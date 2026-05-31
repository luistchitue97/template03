"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function CompetitionSlide() {
  return (
    <Slide label="Competition">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.competition;

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="07" kicker="Competition" title={data.title} subtitle={data.subtitle} />
        </div>

        <div className="mt-12 grid grid-cols-[1.1fr_0.9fr] gap-12">
          {/* Positioning matrix */}
          <div data-anim className="relative aspect-[4/3] border border-ink/15 bg-cream-50/40">
            <div className="pointer-events-none absolute inset-0">
              <div data-grow-y className="absolute left-1/2 top-0 h-full w-px bg-ink/12" style={{ transformOrigin: "top center" }} />
              <div data-grow-x className="absolute left-0 top-1/2 h-px w-full bg-ink/12" style={{ transformOrigin: "left center" }} />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[12px] uppercase tracking-[0.2em] text-ink/40">← {data.axisX.low}</span>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] uppercase tracking-[0.2em] text-ink/40">{data.axisX.high} →</span>
              <span className="absolute left-1/2 top-3 -translate-x-1/2 text-[12px] uppercase tracking-[0.2em] text-ink/40">{data.axisY.high}</span>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[12px] uppercase tracking-[0.2em] text-ink/40">{data.axisY.low}</span>
            </div>
            {data.players.map((p) => (
              <div
                key={p.name}
                className="absolute"
                style={{ left: `${p.x * 100}%`, top: `${(1 - p.y) * 100}%`, transform: "translate(-50%, -50%)" }}
              >
                <div
                  data-pop
                  className={p.self ? "rounded-full bg-terracotta-300" : "rounded-full bg-ink/25"}
                  style={{
                    width: p.size,
                    height: p.size,
                    boxShadow: p.self ? "0 0 0 8px rgb(var(--accent-rgb) / 0.12)" : undefined,
                  }}
                />
                {p.self ? (
                  <div
                    data-pulse
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta-300/25"
                    style={{ width: p.size * 2.4, height: p.size * 2.4 }}
                    aria-hidden
                  />
                ) : null}
                <div
                  data-anim
                  className={p.self ? "mt-2 whitespace-nowrap text-[14px] font-medium text-ink" : "mt-2 whitespace-nowrap text-[13px] text-ink/55"}
                >
                  {p.name}
                </div>
              </div>
            ))}
          </div>

          {/* Edge */}
          <div className="flex flex-col justify-center">
            <span data-anim className="text-[calc(14px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/55">Our edge</span>
            <div data-draw className="mt-4 h-[2px] w-16 bg-terracotta-300" />
            <p data-blur className="mt-6 text-[calc(30px*var(--scale-subtitle))] leading-snug text-ink">
              {data.edge}
            </p>
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
