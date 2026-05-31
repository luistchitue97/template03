"use client";

import { useEffect, useRef, useState } from "react";
import { useDeckNav } from "./contexts";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { cn } from "@/lib/cn";

type DeckChromeProps = {
  customizeHref?: string;
};

const pad2 = (n: number) => n.toString().padStart(2, "0");
const DARK_TONES = ["obsidian", "graphite"];

/**
 * Deliberately minimal chrome (design rule: reduce visible UI 70–90%).
 * A slim vertical progress rail on the right edge + a small control cluster
 * that fades away after a few seconds of inactivity and returns on any input.
 */
export function DeckChrome({ customizeHref }: DeckChromeProps) {
  const { current, total, next, prev, isFullscreen, toggleFullscreen } = useDeckNav();
  const { config, update } = useCustomize();
  const progress = total <= 1 ? 1 : current / (total - 1);
  const isDark = DARK_TONES.includes(config.theme.backgroundTone);
  const toggleTheme = () =>
    update({ theme: { backgroundTone: isDark ? "ivory" : "obsidian" } });

  const [visible, setVisible] = useState(true);
  const idleRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const show = () => {
      setVisible(true);
      if (idleRef.current) clearTimeout(idleRef.current);
      idleRef.current = setTimeout(() => setVisible(false), 2600);
    };
    show();
    window.addEventListener("mousemove", show);
    window.addEventListener("keydown", show);
    window.addEventListener("touchstart", show, { passive: true });
    return () => {
      if (idleRef.current) clearTimeout(idleRef.current);
      window.removeEventListener("mousemove", show);
      window.removeEventListener("keydown", show);
      window.removeEventListener("touchstart", show);
    };
  }, []);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-30 select-none transition-opacity duration-500",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      {/* Right-edge vertical progress rail */}
      <div className="absolute right-7 top-1/2 flex -translate-y-1/2 flex-col items-center gap-3">
        <span className="display tnum text-[12px] leading-none text-ink">{pad2(current + 1)}</span>
        <div className="relative h-44 w-px bg-ink/15">
          <div
            className="absolute left-0 top-0 w-px bg-terracotta-300 transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ height: `${progress * 100}%` }}
          />
        </div>
        <span className="tnum text-[12px] leading-none text-ink/35">{pad2(total)}</span>
      </div>

      {/* Bottom control cluster */}
      <div
        className={cn(
          "absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2",
          visible ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        {customizeHref ? (
          <a
            href={customizeHref}
            className="mr-2 hidden text-[11px] uppercase tracking-[0.18em] text-ink/55 underline-offset-4 transition hover:text-terracotta-300 hover:underline md:inline"
          >
            Customize
          </a>
        ) : null}
        <CircleBtn onClick={prev} disabled={current === 0} label="Previous slide">
          <Chevron dir="up" />
        </CircleBtn>
        <CircleBtn onClick={next} disabled={current === total - 1} label="Next slide">
          <Chevron dir="down" />
        </CircleBtn>
        <CircleBtn onClick={toggleTheme} label={isDark ? "Switch to light theme" : "Switch to dark theme"} pressed={isDark}>
          {isDark ? <SunGlyph /> : <MoonGlyph />}
        </CircleBtn>
        <CircleBtn onClick={toggleFullscreen} label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
          <FullscreenGlyph active={isFullscreen} />
        </CircleBtn>
      </div>
    </div>
  );
}

function CircleBtn({
  children,
  onClick,
  disabled,
  label,
  pressed,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  label: string;
  pressed?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={pressed}
      className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink backdrop-blur-sm transition hover:border-ink/45 disabled:opacity-25"
    >
      {children}
    </button>
  );
}

function Chevron({ dir }: { dir: "up" | "down" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      style={{ transform: dir === "up" ? "rotate(-90deg)" : "rotate(90deg)" }}
      aria-hidden
    >
      <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MoonGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M10.4 7.6A4.5 4.5 0 1 1 4.4 1.6a3.6 3.6 0 0 0 6 6Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M6 0.8V2.2M6 9.8V11.2M11.2 6H9.8M2.2 6H0.8M9.67 2.33L8.68 3.32M3.32 8.68L2.33 9.67M9.67 9.67L8.68 8.68M3.32 3.32L2.33 2.33"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FullscreenGlyph({ active }: { active: boolean }) {
  return active ? (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M4.5 0.5V4.5H0.5M7.5 0.5V4.5H11.5M0.5 7.5H4.5V11.5M11.5 7.5H7.5V11.5"
        stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M0.5 4V0.5H4M8 0.5H11.5V4M11.5 8V11.5H8M4 11.5H0.5V8"
        stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
