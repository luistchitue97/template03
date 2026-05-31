"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function RoadmapSlide() {
  return (
    <Slide label="Roadmap">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.roadmap;

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="09" kicker="Roadmap" title={data.title} subtitle={data.subtitle} />
        </div>

        <div className="relative mt-20">
          {/* Timeline spine */}
          <div
            data-draw
            className="absolute left-0 right-0 top-[5px] h-[2px] bg-ink/15"
            style={{ transformOrigin: "left center" }}
            aria-hidden
          />
          <div className="grid grid-cols-3 gap-12">
            {data.phases.map((ph) => (
              <div key={ph.title} className="relative">
                <span
                  data-pop
                  className={
                    ph.done
                      ? "block h-3 w-3 rounded-full bg-terracotta-300"
                      : "block h-3 w-3 rounded-full border-2 border-ink/40 bg-cream"
                  }
                />
                <div data-anim className="mt-6 text-[calc(13px*var(--scale-label))] uppercase tracking-[0.22em] text-terracotta-300">
                  {ph.when}
                </div>
                <h3 data-anim className="mt-2 display text-[calc(34px*var(--scale-title))] leading-[1.02] text-ink">
                  {ph.title}
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {ph.items.map((it) => (
                    <li key={it} data-anim className="flex gap-3 text-[calc(18px*var(--scale-body))] leading-snug text-ink/65">
                      <span className="mt-[0.7em] inline-block h-px w-4 shrink-0 bg-ink/35" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
