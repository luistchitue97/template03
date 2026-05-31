"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskedWords } from "@/components/ui/MaskedWord";

export function CoverSlide() {
  return (
    <Slide label="Cover">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const { config } = useCustomize();
  const { identity } = config;
  const cover = config.slides.cover;
  const root = useSlideIntro<HTMLDivElement>();

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(120% 80% at 18% 12%, rgb(var(--accent-rgb) / 0.14), transparent 55%)",
        }}
        aria-hidden
      />
      <SlideFit>
        <div ref={root} className="w-[1180px] max-w-[88vw]">
          <div className="flex items-center justify-between">
            <span data-anim className="text-[calc(15px*var(--scale-label))] uppercase tracking-[0.32em] text-ink/55">
              {identity.companyName}
            </span>
            <Eyebrow accent>
              <span data-anim>{cover.eyebrow}</span>
            </Eyebrow>
          </div>

          <h1 className="mt-20 display text-[calc(150px*var(--scale-display))] leading-[0.9] tracking-tightest-display text-ink">
            <MaskedWords text={identity.heroLineA} />
            <span className="flex flex-wrap items-baseline gap-x-[0.25em]">
              <MaskedWords text={identity.heroLineB} accent />
              <span
                data-pulse
                className="ml-2 inline-block h-4 w-4 translate-y-[-0.5em] rounded-full bg-terracotta-300"
                aria-hidden
              />
            </span>
          </h1>

          <p data-blur className="mt-10 max-w-[60ch] text-[calc(26px*var(--scale-subtitle))] leading-snug text-ink/65">
            {identity.oneLiner}
          </p>

          <div className="mt-20">
            <div data-draw className="mb-6 h-px w-full bg-ink/15" />
            <div className="grid grid-cols-3 gap-12 text-[calc(13px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/45">
              <div data-anim>
                <div className="mb-1 text-ink/35">Presented by</div>
                <div className="text-ink/85 normal-case tracking-normal text-[calc(18px*var(--scale-body))]">
                  {identity.presenter}{identity.presenterRole ? `, ${identity.presenterRole}` : ""}
                </div>
              </div>
              <div data-anim>
                <div className="mb-1 text-ink/35">{identity.roundLabel}</div>
                <div className="text-terracotta-300 normal-case tracking-normal text-[calc(18px*var(--scale-body))]">
                  {identity.raiseAmount}
                </div>
              </div>
              <div data-anim>
                <div className="mb-1 text-ink/35">Date</div>
                <div className="text-ink/85 normal-case tracking-normal text-[calc(18px*var(--scale-body))]">
                  {identity.date}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SlideFit>
    </>
  );
}
