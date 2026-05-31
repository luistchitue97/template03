"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskedWords } from "@/components/ui/MaskedWord";
import type { CountSpec } from "@/lib/customize";

function formatCount(c: CountSpec) {
  return `${c.prefix ?? ""}${c.to.toFixed(c.decimals ?? 0)}${c.suffix ?? ""}`;
}

export function ProblemSlide() {
  return (
    <Slide label="Problem">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.problem;

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(110% 90% at 85% 100%, rgb(var(--accent-rgb) / 0.10), transparent 55%)",
        }}
        aria-hidden
      />
      <SlideFit>
        <div ref={root} className="w-[1180px] max-w-[88vw]">
          <Eyebrow accent>
            <span data-anim>{data.eyebrow}</span>
          </Eyebrow>

          <h2 className="mt-10 display text-[calc(132px*var(--scale-display))] leading-[0.9] tracking-tightest-display text-ink">
            <MaskedWords text={data.headline} />
            {data.headlineAccent ? <MaskedWords text={data.headlineAccent} accent /> : null}
          </h2>

          <div className="mt-16 grid grid-cols-[1.2fr_0.8fr] items-end gap-12">
            <p data-blur className="max-w-[52ch] text-[calc(24px*var(--scale-subtitle))] leading-snug text-ink/65">
              {data.body}
            </p>

            <div className="border-l border-ink/15 pl-8">
              <div
                data-count={String(data.stat.count.to)}
                data-prefix={data.stat.count.prefix ?? ""}
                data-suffix={data.stat.count.suffix ?? ""}
                data-decimals={String(data.stat.count.decimals ?? 0)}
                className="display text-[calc(96px*var(--scale-display))] leading-none text-terracotta-300 tnum"
              >
                {formatCount(data.stat.count)}
              </div>
              <div data-anim className="mt-3 text-[calc(16px*var(--scale-body))] leading-snug text-ink/60">
                {data.stat.label}
              </div>
            </div>
          </div>
        </div>
      </SlideFit>
    </>
  );
}
