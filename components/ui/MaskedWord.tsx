import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Wraps a single word in a clipped mask so a `data-rise` child can
 * animate up from below the baseline, revealing as it moves.
 */
export function MaskedWord({
  children,
  className,
  innerClassName,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <span className={cn("inline-block overflow-hidden align-top leading-[1.05]", className)}>
      <span data-rise className={cn("inline-block will-change-transform", innerClassName)}>
        {children}
      </span>
    </span>
  );
}

/**
 * Splits a string into word-level masked reveals (each word rises from a clip
 * line via the deck's `data-rise` marker). The default building block for the
 * oversized keynote headlines.
 */
export function MaskedWords({
  text,
  accent,
  className,
  wordClassName,
}: {
  text: string;
  accent?: boolean;
  className?: string;
  wordClassName?: string;
}) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return (
    <span className={cn("flex flex-wrap gap-x-[0.25em]", className)}>
      {words.map((w, i) => (
        <MaskedWord
          key={`${w}-${i}`}
          innerClassName={cn(accent ? "text-terracotta-300" : undefined, wordClassName)}
        >
          {w}
        </MaskedWord>
      ))}
    </span>
  );
}
