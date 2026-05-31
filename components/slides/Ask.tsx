"use client";

import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { MaskedWords } from "@/components/ui/MaskedWord";

export function AskSlide() {
  return (
    <Slide label="The Ask">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const { config } = useCustomize();
  const data = config.slides.ask;
  const { identity } = config;

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(110% 80% at 80% 8%, rgb(var(--accent-rgb) / 0.13), transparent 55%)",
        }}
        aria-hidden
      />
      <SlideFit>
        <div ref={root} className="w-[1180px] max-w-[88vw]">
          <h2 className="display text-[calc(112px*var(--scale-display))] leading-[0.92] tracking-tightest-display text-ink">
            <MaskedWords text={data.title} />
            {data.titleAccent ? <MaskedWords text={data.titleAccent} accent /> : null}
          </h2>

          <p data-blur className="mt-8 max-w-[56ch] text-[calc(24px*var(--scale-subtitle))] leading-snug text-ink/65">
            {data.subtitle}
          </p>

          <div className="mt-14 grid grid-cols-[1.1fr_0.9fr] gap-16">
            {/* Use of funds */}
            <div>
              <span data-anim className="text-[calc(13px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/55">Use of funds</span>
              <div className="mt-6 space-y-5">
                {data.useOfFunds.map((f) => (
                  <div key={f.label}>
                    <div className="flex items-baseline justify-between">
                      <span data-anim className="text-[calc(18px*var(--scale-body))] text-ink/80">{f.label}</span>
                      <span data-anim className="display text-[calc(20px*var(--scale-body))] text-ink tnum">{f.pct}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/12">
                      <div
                        data-grow-x
                        className="h-full rounded-full bg-terracotta-300"
                        style={{ width: `${f.pct}%`, transformOrigin: "left center" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestones */}
            <div>
              <span data-anim className="text-[calc(13px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/55">What it buys us</span>
              <div className="mt-6 space-y-4">
                {data.milestones.map((m) => (
                  <div key={m.metric} data-anim className="flex items-baseline justify-between border-b border-ink/12 pb-3">
                    <span className="text-[calc(18px*var(--scale-body))] text-ink/70">{m.metric}</span>
                    <span className="display text-[calc(22px*var(--scale-body))] text-terracotta-300 tnum">{m.target}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div data-draw className="mb-6 h-px w-full bg-ink/15" />
            <div className="flex items-center justify-between">
              <p data-anim className="display text-[calc(26px*var(--scale-subtitle))] text-ink">
                {data.closingNote}
                <a href={`mailto:${identity.contactEmail}`} className="text-terracotta-300 underline-offset-4 hover:underline">
                  {identity.contactEmail}
                </a>
              </p>
              <span data-anim className="text-[calc(14px*var(--scale-label))] uppercase tracking-[0.22em] text-ink/40">
                {identity.companyName} · {identity.raiseAmount}
              </span>
            </div>
          </div>
        </div>
      </SlideFit>
    </>
  );
}
