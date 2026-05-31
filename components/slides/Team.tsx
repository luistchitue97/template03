"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function TeamSlide() {
  return (
    <Slide label="Team">
      <SlideContent />
    </Slide>
  );
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.team;

  return (
    <SlideFit>
      <div ref={root} className="w-[1180px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="08" kicker="Team" title={data.title} subtitle={data.subtitle} />
        </div>

        <div className="mt-12 grid grid-cols-3 gap-5">
          {data.members.map((m) => (
            <div key={m.name} data-anim className="flex flex-col gap-4 rounded-2xl border border-ink/15 bg-cream-50/40 p-7">
              <div
                data-pop
                className="grid h-14 w-14 place-items-center rounded-full bg-terracotta-300/15 text-[18px] font-semibold text-terracotta-300"
              >
                {initials(m.name)}
              </div>
              <div>
                <h3 className="display text-[calc(30px*var(--scale-title))] leading-none text-ink">{m.name}</h3>
                <div className="mt-1.5 text-[calc(14px*var(--scale-label))] uppercase tracking-[0.18em] text-terracotta-300">{m.role}</div>
              </div>
              <p className="text-[calc(17px*var(--scale-body))] leading-relaxed text-ink/65">{m.bio}</p>
              <span className="mt-auto text-[calc(13px*var(--scale-label))] uppercase tracking-[0.18em] text-ink/40">{m.prev}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-ink/12 pt-5">
          <p data-anim className="text-[calc(18px*var(--scale-body))] text-ink/60">{data.backing}</p>
        </div>
      </div>
    </SlideFit>
  );
}
