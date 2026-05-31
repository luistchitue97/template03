"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function ProductSlide() {
  return (
    <Slide label="Product">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.product;

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="04" kicker="Product" title={data.title} subtitle={data.subtitle} />
        </div>

        <div className="relative mt-20">
          {/* Connecting line drawn left→right beneath the steps */}
          <div
            data-draw
            className="absolute left-0 right-0 top-[14px] h-px bg-ink/20"
            style={{ transformOrigin: "left center" }}
            aria-hidden
          />
          <div className="grid grid-cols-3 gap-12">
            {data.steps.map((s) => (
              <div key={s.n} className="relative">
                <span data-pop className="relative z-10 grid h-7 w-7 place-items-center rounded-full bg-terracotta-300 text-[12px] font-semibold text-cream tnum">
                  {s.n}
                </span>
                <h3 data-anim className="mt-7 display text-[calc(38px*var(--scale-title))] leading-[1.02] text-ink">
                  {s.title}
                </h3>
                <p data-anim className="mt-4 text-[calc(19px*var(--scale-body))] leading-relaxed text-ink/65">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFit>
  );
}
