"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function SolutionSlide() {
  return (
    <Slide label="Solution">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.solution;

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader
            number="02"
            kicker="The solution"
            title={data.title}
            titleAccent={data.titleAccent}
            subtitle={data.subtitle}
          />
        </div>

        <div className="mt-16 grid grid-cols-3 gap-px bg-ink/12">
          {data.pillars.map((p, i) => (
            <div key={p.name} className="flex flex-col gap-5 bg-cream p-8">
              <span data-pop className="display text-terracotta-300 text-[calc(22px*var(--scale-label))] tnum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div data-draw className="h-px w-full bg-ink/15" />
              <h3 data-anim className="display text-[calc(40px*var(--scale-title))] leading-[1.02] text-ink">
                {p.name}
              </h3>
              <p data-anim className="text-[calc(19px*var(--scale-body))] leading-relaxed text-ink/65">
                {p.promise}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideFit>
  );
}
