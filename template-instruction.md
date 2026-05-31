# Template scaffolding instructions

Hand this file to a fresh Claude Code instance when starting a new template (template-05, template-06, …). It captures the **structural foundations** every template on the luistchitue.com marketplace must share: WorkOS SSO with the main app, server-backed per-user customization in the shared Neon DB, the GSAP-driven slide deck, the mobile gate, and the theme/typography variable system.

The **aesthetics** (palette, typography choices, slide composition, deck content) are not in scope here — those are per-template creative decisions. Everything below is the wiring that must be identical so the marketplace + auth + entitlement + persistence story works the same way for every template.

---

## Reference template location

**template-04 is the reference implementation.** This instruction file lives inside the **new template's own folder**, which is a sibling of `template-04/`:

```
Documents/
├── template-04/                  ← reference template — read files from here
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── middleware.ts
│   └── …
└── template-03/                  ← new template you are scaffolding (this folder)
    └── template-instruction.md   ← you are reading this
```

> Every future template (template-06, template-07, …) follows the same pattern: a new sibling folder under `Documents/`, with its own filled-in copy of `template-instruction.md` at its root. `template-04/` stays put as the canonical reference.

When this document says **REUSE VERBATIM** for a file, copy it byte-for-byte from `../template-04/<path>` relative to this instruction file (i.e. `Documents/template-04/<path>`). Not every reused file is inlined below — the small/critical ones (env example, `workos.ts`, `middleware.ts`, `entitlements.ts`, the SQL, the customize-schema, the CSS variables) are pasted into the relevant section, but the larger ones must be read from `../template-04/` directly. Specifically:

- All of `components/deck/` — `SlideDeck.tsx`, `Slide.tsx`, `SlideFit.tsx`, `useSlideIntro.ts`, `contexts.ts`, `DeckChrome.tsx`, `index.ts`
- `components/customize/CustomizeProvider.tsx`, `components/customize/SaveIndicator.tsx`
- `lib/cn.ts`, `lib/customizations-repo.ts`, `lib/neon.ts`
- `tailwind.config.ts` (full file — only the colors block is pasted below)
- `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs`

If `../template-04/` is not accessible to you for any reason, stop and tell the user before scaffolding anything. Guessing the contents of those files from memory will break the auth + persistence wiring in subtle ways.

---

## 0. Customize these per template (fill in BEFORE handing to Claude)

These are the only knobs that change per template. Replace the `{{...}}` placeholders.

| Knob | This template's value | Notes |
|---|---|---|
| `TEMPLATE_NUMBER` | `03` | Two-digit ordinal used in subdomain + paywall copy |
| `TEMPLATE_ID` | `template-03` | Discriminator stored in `template_customizations.template_id` |
| `TEMPLATE_SLUG_FOR_SUBDOMAIN` | `template03` | Becomes `<slug>.luistchitue.com` |
| `TEMPLATE_PUBLIC_URL` | `https://template03.luistchitue.com` | The production deployment URL |
| `DEV_PORT` | `3003` | Each template gets its own port so they can run side by side locally |
| `LOCAL_DEV_HOSTNAME` | `template03.local.luistchitue.com` | For hosts-file SSO testing |
| `TEMPLATE_DISPLAY_NAME` | `"SaaS pitch"` | Used in mobile gate header + metadata title |
| `TEMPLATE_TAGLINE` | `"Editorial-warm SaaS pitch"` | Used in `<metadata.description>` |
| `PRESENTATION_TYPE` | `"SaaS Pitch"` | **What kind of deck this is.** Drives the slide set, the default copy, and the cover-page identity fields. See below. |
| `TARGET_AUDIENCE` | `"Founders / seed VCs"` | Whom the deck is for. Drives tone (formal vs. conversational), density (charts-heavy vs. narrative-heavy), and what proof points get featured. |
| `SLIDE_COUNT_TARGET` | `11` | Roughly how many slides. Pitch decks ~10–14, board updates ~6–8, sales decks ~8–12. Claude picks the slide composition to match. |
| `STORAGE_KEY` | `template-03.customize.v1` | localStorage key for the guest preview path |
| `MARKETPLACE_PRODUCT_URL` | `https://www.luistchitue.com/pricing` | Usually the same across templates — change if a per-template buy page exists |

The Claude instance you hand this to should ask before deviating from any of these.

### How `PRESENTATION_TYPE` drives content

This is the single most important knob for slide content. From it, Claude derives:

- **The slide set** (composition + ordering). Examples of canonical sets:
  - *Seed Pitch Deck* → Cover · Problem · Solution · Market · Product · Traction · Business Model · Competition · Team · Roadmap · Ask
  - *SaaS Sales Deck* → Cover · Pain · Promise · Product Demo · Proof (Logos + Case Studies) · Pricing · Implementation · Next Step
  - *Board Update* → Cover · Headlines · KPIs · Wins · Misses · Asks
  - *Internal Strategy Plan* (what template-04 is) → Cover · Executive Summary · Situation · Market · Priorities · OKRs · Roadmap · Financials · Resourcing · Risks · Asks
  - *Conference Talk* → Cover · Hook · Thesis · 3 Acts · One Big Idea · Resources
- **The shape of `lib/customize.ts`** — `IdentityConfig` and `SlidesConfig` field sets reflect the presentation type. A seed deck's identity has `roundSize`, `valuationCap`; a board update has `quarter`, `boardName`.
- **The default copy in `lib/slides-defaults.ts`** — placeholder text speaks the language of the deck type ("ARR", "MoM growth", "TAM" for SaaS; "DAU", "retention curve" for consumer; "OKRs", "headcount plan" for internal strategy).
- **The editor groupings in `CustomizeClient.tsx`** — sidebar sections match the slide set 1:1.

Before scaffolding the per-template slide files, Claude should:

1. List the proposed slide set (with one-line purpose per slide) and the proposed `IdentityConfig` fields.
2. Get user sign-off.
3. Only then generate `lib/customize.ts`, `lib/slides-defaults.ts`, the slide components in `components/slides/`, and the editor forms.

If `PRESENTATION_TYPE` is unfamiliar (a deck type Claude hasn't been briefed on), ask the user for 3–5 example decks of that type so the slide set isn't invented from scratch.

### Aesthetic references (fill in with inspiration URLs)

Drop in links to websites whose look-and-feel should influence this template. Add a one-line note per reference saying *what specifically* to draw from it (palette, typography, layout rhythm, motion style, photography treatment, etc.) — without that hint Claude tends to copy the wrong thing.

Replace the example rows below; add or remove rows as needed. Three to five references is usually enough; more than that dilutes the direction.

| # | Reference URL | What to draw from it |
|---|---|---|
| 1 | `https://enerblock.net/en/` | `typography, layout, rhythm, motion` |

**How Claude should use these:**

- Treat them as **direction**, not as pixel targets. Pull out the underlying choices (palette logic, typographic hierarchy, spacing rhythm, motion personality) and apply them within this template's existing structural foundations (§§ 5–11 stay intact).
- Don't lift markup, copy, or proprietary assets from a reference site.
- If two references conflict (e.g. one is minimalist, another is maximalist), ask the user which direction wins instead of averaging them — the average of two opinions is usually worse than either one.
- Before locking in the palette / type / spacing, mirror the choices back to the user in a short summary ("based on reference 1, I'm using a Fraunces/Inter pair; based on reference 2, I'm using a cream + terracotta + sage palette; OK?") so they can redirect early.

If you have a specific image, PDF, or screenshot you'd rather use instead of (or alongside) a URL, drop the file into this template's repo at `references/` and list its relative path in the table above instead of an external URL.

---

## 1. Non-negotiable architectural rules

These are **invariants** across every template. Do not let them get re-litigated per template.

1. **The rendered deck at `/` is PUBLIC.** Anyone can preview the deck. Only `/customize` is gated.
2. **`/customize` is gated by two checks in this order**: (a) is the user signed in via WorkOS, (b) does the user own the lifetime all-access pass.
3. **The template NEVER initiates a WorkOS auth flow itself.** Unauthenticated visits to `/customize` redirect to `{MAIN_APP_URL}/sign-in?returnTo=<absolute template URL>`. The main app (luistchitue.com) owns the AuthKit handshake.
4. **The WorkOS session cookie is shared on `.luistchitue.com`** (note the leading dot). Both the main app and this template MUST set `WORKOS_COOKIE_DOMAIN=.luistchitue.com` and `WORKOS_COOKIE_PASSWORD` to the same value, or this template cannot decrypt the cookie the main app issued.
5. **The template DOES NOT own the DB schema.** The main app's Drizzle migrations are authoritative. The one table this template needs (`template_customizations`) is added as a one-off SQL migration that the operator runs by hand against Neon, OR is added to the main app's Drizzle schema. Never auto-push schema from a template deploy.
6. **Entitlement check reads from `purchases.kind = 'all_access'`** keyed by `purchases.user_id = <workos user id>`. The main app's Stripe webhook writes that row.
7. **Customization data is keyed by `(user_id, template_id)`** in the shared `template_customizations` table. Every template writes to the same table; `template_id` discriminates.
8. **Mobile devices see a CSS-only "use a laptop" overlay.** The deck is desktop-only. No mobile responsive design work.
9. **GSAP animations are declarative via `data-*` markers**, orchestrated by a single `useSlideIntro` hook. New slides don't write their own timelines — they add markers and let the hook build the timeline.
10. **Theme is driven entirely by CSS custom properties** (`--accent-rgb`, `--bg-rgb`, `--bg-50-rgb`, `--ink-rgb`, `--scale-*`). Tailwind classes resolve through `rgb(var(--X-rgb) / <alpha-value>)`. The customize page sets the variables; everything redraws.

---

## 2. Stack (fixed across every template)

- **Next.js 14 App Router** — server components, server actions, async layouts.
- **TypeScript** with `tsc --noEmit` clean as a CI gate.
- **Tailwind CSS** with the CSS-variable-driven palette (see §6).
- **GSAP 3.12.x** + `@gsap/react` for animations. Reuse the existing `useSlideIntro` hook unchanged.
- **`@workos-inc/authkit-nextjs` ^4.1.1** for session reading.
- **`@neondatabase/serverless`** for DB.
- **`zod` ^4.x** for `PUT /api/customize` body validation. Note: zod v4 requires two args on `z.record` — `z.record(z.string(), z.unknown())`, not `z.record(z.unknown())`.

`package.json` dependency block to use verbatim (only bump if a security advisory says so):

```json
{
  "dependencies": {
    "@gsap/react": "2.1.1",
    "@neondatabase/serverless": "^1.1.0",
    "@workos-inc/authkit-nextjs": "^4.1.1",
    "clsx": "2.1.1",
    "gsap": "3.12.5",
    "next": "^14.2.35",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "zod": "^4.4.3"
  },
  "devDependencies": {
    "@types/node": "20.14.10",
    "@types/react": "18.3.3",
    "@types/react-dom": "18.3.0",
    "autoprefixer": "10.4.20",
    "postcss": "8.4.47",
    "tailwindcss": "3.4.13",
    "typescript": "5.6.2"
  }
}
```

`package.json` scripts:

```json
{
  "scripts": {
    "dev": "next dev -p {{DEV_PORT}}",
    "dev:https": "next dev -p {{DEV_PORT}} --experimental-https --experimental-https-key ./local.luistchitue.com+3-key.pem --experimental-https-cert ./local.luistchitue.com+3.pem",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  }
}
```

> **Why Next 14.2.35+ exactly:** AuthKit 4.x has a peer-dep range that excludes 14.2.15. If `npm install` complains about peer deps, bump Next, do not downgrade AuthKit.

---

## 3. File structure to recreate

```
.
├── app/
│   ├── api/customize/route.ts         ← GET/PUT for server-backed config
│   ├── customize/page.tsx              ← Server component, auth + entitlement gate
│   ├── layout.tsx                      ← Async; loads initial server config
│   ├── globals.css                     ← CSS variables + base layer
│   └── page.tsx                        ← Public deck (renders <SlideDeck>)
├── components/
│   ├── customize/
│   │   ├── CustomizeClient.tsx         ← Client-only editor UI (per-template UI)
│   │   ├── CustomizeProvider.tsx       ← REUSE VERBATIM (only DOM-apply changes if theme vars change)
│   │   ├── Paywall.tsx                 ← Reuse pattern, swap copy per template
│   │   ├── SaveIndicator.tsx           ← REUSE VERBATIM
│   │   ├── SlideEditors.tsx            ← Per-template editor forms
│   │   └── widgets.tsx                 ← Reusable form controls (ColorField, ScaleField, etc.)
│   ├── deck/
│   │   ├── DeckChrome.tsx              ← Reuse pattern; theme toggle + fullscreen + prev/next
│   │   ├── Slide.tsx                   ← REUSE VERBATIM
│   │   ├── SlideDeck.tsx               ← REUSE VERBATIM
│   │   ├── SlideFit.tsx                ← REUSE VERBATIM
│   │   ├── contexts.ts                 ← REUSE VERBATIM
│   │   ├── index.ts                    ← REUSE VERBATIM
│   │   └── useSlideIntro.ts            ← REUSE VERBATIM
│   ├── slides/                         ← Per-template slide components
│   ├── ui/
│   │   └── MobileGate.tsx              ← Reuse pattern, swap headline/copy
│   └── …
├── lib/
│   ├── cn.ts                           ← REUSE VERBATIM
│   ├── customize.ts                    ← Per-template config types + DEFAULT_CONFIG
│   ├── customize-schema.ts             ← Per-template zod + normalizeConfig
│   ├── customizations-repo.ts          ← REUSE VERBATIM, change TEMPLATE_ID constant
│   ├── entitlements.ts                 ← REUSE VERBATIM
│   ├── fonts.ts                        ← Per-template font choices
│   ├── migrations/001_template_customizations.sql ← REUSE VERBATIM
│   ├── neon.ts                         ← REUSE VERBATIM
│   ├── slides-defaults.ts              ← Per-template default content
│   └── workos.ts                       ← REUSE VERBATIM
├── middleware.ts                       ← REUSE VERBATIM
├── tailwind.config.ts                  ← Pattern reused; per-template colors plug into CSS vars
├── next.config.mjs                     ← REUSE VERBATIM
├── tsconfig.json                       ← REUSE VERBATIM
├── postcss.config.mjs                  ← REUSE VERBATIM
└── .env.local.example                  ← Update TEMPLATE_URL only
```

Files marked **REUSE VERBATIM** should be copied byte-for-byte from template-04 — they are the foundational machinery. If a "verbatim" file needs to change, it's a sign the change should land in **every** template at once, so flag it to the user before touching it.

---

## 4. Required env vars (`.env.local.example`)

```env
# ── WorkOS (must match the main app at luistchitue.com) ──────────────────
# Copy values from the main app's deployment. WORKOS_COOKIE_PASSWORD MUST be
# identical so this template can decrypt the shared session cookie.
WORKOS_API_KEY=sk_test_...
WORKOS_CLIENT_ID=client_...
WORKOS_COOKIE_PASSWORD=at-least-32-chars-same-as-main-app
# Scope the cookie to the apex so .luistchitue.com is shared across subdomains.
# The MAIN app must also set this same value.
WORKOS_COOKIE_DOMAIN=.luistchitue.com
# authkit-nextjs reads this from the NEXT_PUBLIC_ var even though
# WORKOS_REDIRECT_URI is the documented name. Point at main app's callback.
NEXT_PUBLIC_WORKOS_REDIRECT_URI=https://luistchitue.com/callback

# ── Main app URL (where this template sends users to sign in) ────────────
NEXT_PUBLIC_MAIN_APP_URL=https://luistchitue.com
# Public URL of THIS deployment. Used to build the returnTo param.
NEXT_PUBLIC_TEMPLATE_URL={{TEMPLATE_PUBLIC_URL}}
# Marketplace product page for the Paywall CTA.
NEXT_PUBLIC_TEMPLATE_PRODUCT_URL=https://www.luistchitue.com/pricing

# ── Neon (same DB as the main app) ───────────────────────────────────────
DATABASE_URL=postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require

# ── Local dev notes ──────────────────────────────────────────────────────
# Cookie sharing across subdomains only works with a real registrable domain.
# For local SSO testing, add to your hosts file:
#   127.0.0.1 local.luistchitue.com {{LOCAL_DEV_HOSTNAME}}
# Then run main app on local.luistchitue.com:3000 and template on
# {{LOCAL_DEV_HOSTNAME}}:{{DEV_PORT}}, set WORKOS_COOKIE_DOMAIN=.local.luistchitue.com.
```

> **Gotcha that already burned us:** `lib/workos.ts` and `authkit-nextjs` read the redirect URI from `NEXT_PUBLIC_WORKOS_REDIRECT_URI` — NOT `WORKOS_REDIRECT_URI`. Missing the `NEXT_PUBLIC_` prefix is the cause of `MIDDLEWARE_INVOCATION_FAILED` on Vercel.

---

## 5. Cross-subdomain auth + entitlement flow

```
GET template05.luistchitue.com/customize
  └── middleware.ts: authkitMiddleware() reads .luistchitue.com cookie
  └── app/customize/page.tsx (server component)
        ├── const session = await requireUser("/customize")
        │     └── withAuth()  →  if no user, redirect to:
        │         https://luistchitue.com/sign-in?returnTo={{TEMPLATE_PUBLIC_URL}}/customize
        ├── hasLifetimeAccess(session.user.id)
        │     └── SELECT 1 FROM purchases WHERE user_id = $1 AND kind = 'all_access'
        │     └── false → render <Paywall userEmail={...} />
        └── true → render <CustomizeClient />
```

`lib/workos.ts` (reuse verbatim):

```ts
import { redirect } from "next/navigation";
import { withAuth } from "@workos-inc/authkit-nextjs";

const MAIN_APP_URL = process.env.NEXT_PUBLIC_MAIN_APP_URL ?? "https://luistchitue.com";
const TEMPLATE_URL = process.env.NEXT_PUBLIC_TEMPLATE_URL ?? "{{TEMPLATE_PUBLIC_URL}}";

export function buildSignInRedirect(returnPathname: string): string {
  const returnTo = `${TEMPLATE_URL}${returnPathname.startsWith("/") ? returnPathname : `/${returnPathname}`}`;
  return `${MAIN_APP_URL}/sign-in?returnTo=${encodeURIComponent(returnTo)}`;
}

export async function requireUser(returnPathname: string) {
  const session = await withAuth();
  if (!session.user) {
    redirect(buildSignInRedirect(returnPathname));
  }
  return session;
}

export { withAuth };
```

`middleware.ts` (reuse verbatim):

```ts
import { authkitMiddleware } from "@workos-inc/authkit-nextjs";

// Page server components handle the redirect/paywall decisions.
// Middleware just refreshes the session cookie wherever it's read.
export default authkitMiddleware();

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
```

`lib/entitlements.ts` (reuse verbatim — fails closed on DB errors so guests still see the deck):

```ts
import { sql } from "./neon";

export async function hasLifetimeAccess(workosUserId: string): Promise<boolean> {
  if (!workosUserId) return false;
  try {
    const rows = (await sql`
      SELECT 1
        FROM purchases
       WHERE user_id = ${workosUserId}
         AND kind    = 'all_access'
       LIMIT 1
    `) as unknown as Array<Record<string, unknown>>;
    return rows.length > 0;
  } catch (err) {
    console.error("[entitlements] lookup failed", err);
    return false;
  }
}
```

---

## 6. Customize provider (the heart of per-template persistence)

The provider has **two modes** and switches based on a single prop:

| Mode | Trigger | Persistence |
|---|---|---|
| Guest / preview | `initialServerConfig` prop is `null` or `undefined` | `localStorage` under `STORAGE_KEY` |
| Authenticated + entitled | `initialServerConfig` is a `CustomizeConfig` object | Debounced `PUT /api/customize` (700ms) |

`app/layout.tsx` decides which mode by returning either `null` or `DEFAULT_CONFIG` (NOT `null` for an entitled user with no DB row — that bug bit us, see §13):

```ts
async function loadInitialServerConfig(): Promise<CustomizeConfig | null> {
  try {
    const session = await withAuth();
    if (!session.user) return null;
    if (!(await hasLifetimeAccess(session.user.id))) return null;
    const stored = await getCustomization(session.user.id);
    // Returning DEFAULT_CONFIG (not null) for entitled-but-unsaved users
    // is what flips the provider into server-backed mode.
    return stored ?? DEFAULT_CONFIG;
  } catch {
    return null;
  }
}
```

The provider exposes `saveStatus` (`idle/pending/saving/saved/error`) + `saveError` so the `<SaveIndicator />` pill in the editor sidebar can show cloud vs local mode and any errors. Reuse `CustomizeProvider.tsx` and `SaveIndicator.tsx` verbatim.

### What's per-template inside the config

`lib/customize.ts` defines `CustomizeConfig` as 4 top-level slices:

```ts
export type CustomizeConfig = {
  theme: ThemeConfig;            // accent + background tone + fonts (per-template options)
  identity: IdentityConfig;       // cover-page identity strings (per-template fields)
  typography: TypographyConfig;   // 5-category text scale multipliers (REUSE shape)
  slides: SlidesConfig;           // per-slide content (per-template)
};
```

`TypographyConfig` and `TYPOGRAPHY_BOUNDS` (the scale system) are the same across templates:

```ts
export type TypographyConfig = {
  scaleDisplay: number;   // hero / cover headlines
  scaleTitle: number;     // slide titles, h2-style
  scaleSubtitle: number;  // lead paragraphs, subtitles
  scaleBody: number;      // body copy
  scaleLabel: number;     // small uppercase eyebrows, tags
};

export const DEFAULT_TYPOGRAPHY: TypographyConfig = {
  scaleDisplay: 1, scaleTitle: 1, scaleSubtitle: 1, scaleBody: 1, scaleLabel: 1,
};

export const TYPOGRAPHY_BOUNDS = { min: 0.7, max: 1.6, step: 0.05 } as const;
```

`theme.backgroundTone` includes `graphite` (dark mode) — keep that option in every template's `BACKGROUND_TONES` map so the theme toggle in `DeckChrome` works.

---

## 7. Theme + typography variable mechanism

**Rule:** every color that the customize page can change must resolve through a CSS variable. Tailwind's `colors` map uses `rgb(var(--X-rgb) / <alpha-value>)` strings so the alpha modifier (`text-ink/55`) still works.

`app/globals.css` (the variables — keep this block; you can add more per template):

```css
:root {
  --accent-rgb: 199 93 62;
  --bg-rgb: 245 240 232;
  --bg-50-rgb: 251 248 242;
  --ink-rgb: 26 22 18;

  --font-display: var(--font-fraunces);
  --font-sans: var(--font-inter);

  --scale-display: 1;
  --scale-title: 1;
  --scale-subtitle: 1;
  --scale-body: 1;
  --scale-label: 1;
}
```

`tailwind.config.ts` (the resolver — keep this pattern; per-template you change the static fallback colors only):

```ts
colors: {
  cream: { DEFAULT: "rgb(var(--bg-rgb) / <alpha-value>)", 50: "rgb(var(--bg-50-rgb) / <alpha-value>)" /* … */ },
  ink:   { DEFAULT: "rgb(var(--ink-rgb) / <alpha-value>)" /* all stops point to the same var */ },
  terracotta: { DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)" /* all stops point to the same var */ },
}
```

`CustomizeProvider.applyConfigToDOM` is the **single point** that writes both theme vars and scale vars to the DOM. Reuse verbatim.

### Using the typography scale in slide JSX

Every text size in a slide uses `text-[calc(Npx*var(--scale-X))]` where `N` is the projector-friendly base size and `X` is one of `display/title/subtitle/body/label`. Examples:

```jsx
// Hero title:
<h1 className="display text-[calc(148px*var(--scale-display))] leading-[0.95]">

// Slide title:
<h2 className="display text-[calc(88px*var(--scale-title))]">

// Subtitle / lead paragraph:
<p className="text-[calc(22px*var(--scale-subtitle))] leading-snug">

// Body copy / list item:
<p className="text-[calc(18px*var(--scale-body))]">

// Uppercase eyebrow:
<span className="text-[calc(14px*var(--scale-label))] uppercase tracking-[0.22em]">
```

> **Don't use bare `text-[Npx]`** unless the size is intentionally fixed (e.g. badge dots). Bare sizes don't respond to the typography sliders and look bad on projectors at the default zoom.

**Projector-friendly base sizes** (the user couldn't read text on a projector at smaller sizes — these are the floors):

| Role | Min base px |
|---|---|
| Body copy / labels | 18 |
| Small label / eyebrow | 14 |
| Subtitle / lead | 22 |
| Slide title | 88 |
| Hero / cover display | 148 |

---

## 8. The slide deck (GSAP + sibling-template architecture)

Three primitives, all reused verbatim:

- **`SlideDeck`** — renders horizontal flex strip, handles arrow/space/wheel/touch navigation, fullscreen, dot navigator, and wraps every child in a `SlideContext` (`index`, `total`, `isActive`).
- **`Slide`** — single full-viewport section. Takes a `label` prop (read by `SlideDeck` for the dot navigator tooltip).
- **`SlideFit`** — autoscales its child to fit the viewport. Wrap your slide's design at a fixed virtual width (`w-[1280px] max-w-[88vw]`) and `SlideFit` handles the math.
- **`useSlideIntro<HTMLDivElement>()`** — returns a `ref` to attach to the slide root. Builds a GSAP timeline gated on `isActive`.

A new slide looks like this:

```tsx
"use client";
import { Slide, SlideFit, useSlideIntro } from "@/components/deck";
import { useCustomize } from "@/components/customize/CustomizeProvider";
import { SlideHeader } from "@/components/ui/SlideHeader";

export function NewSlide() {
  return (
    <Slide label="New Slide">
      <SlideContent />
    </Slide>
  );
}

function SlideContent() {
  const root = useSlideIntro<HTMLDivElement>();
  const data = useCustomize().config.slides.newSlide;
  return (
    <SlideFit>
      <div ref={root} className="w-[1280px] max-w-[88vw]">
        <div data-anim>
          <SlideHeader number="03" kicker="Section Name" title={data.title} subtitle={data.subtitle} />
        </div>
        {/* …declarative animations via data-* markers… */}
      </div>
    </SlideFit>
  );
}
```

### Animation markers (don't invent new ones — use these)

| Marker | Effect |
|---|---|
| `data-anim` | y(28px) + fade in. Default for headlines and copy. |
| `data-rise` | yPercent(100) — text rising from below a clip line. |
| `data-draw` | scaleX(0→1) from left. Use for hr rules and dividers. |
| `data-pop` | scale(0→1) with back ease. Use for dots, badges, numerals. |
| `data-grow-x` | scaleX(0→1) from left. Use for horizontal bars. |
| `data-grow-y` | scaleY(0→1) from bottom. Use for vertical bars. |
| `data-path` | SVG path/polyline stroke draw. |
| `data-count` | Number count-up. Pair with `data-count="42.1" data-prefix="$" data-suffix="M" data-decimals="1"`. |
| `data-pulse` | Ambient yoyo scale/opacity loop while slide is active. |

---

## 9. Mobile gate

Every template has the same gate. Pattern (reused per template — swap copy):

```tsx
export function MobileGate() {
  return (
    <div
      role="dialog"
      aria-label="Best viewed on a larger screen"
      className="md:hidden fixed inset-0 z-[100] flex flex-col bg-cream px-6 py-10 text-ink"
    >
      <header>…template name + "Desktop only" pill…</header>
      <div className="flex flex-1 flex-col justify-center">
        <h1 className="display text-[40px]">Best viewed on a <span className="text-terracotta-300">bigger screen.</span></h1>
        <p>…explain that this is a board-room deck tuned for 13"+ displays…</p>
        <div className="rounded-2xl border …">
          <p>Email yourself this link and open it on your laptop. Customizations sync across devices once you're signed in.</p>
        </div>
      </div>
      <footer>← Back to gallery · luistchitue.com</footer>
    </div>
  );
}
```

Mounted unconditionally inside `<body>` in `app/layout.tsx`. The `md:hidden` class hides it on ≥768px viewports — no JS needed.

---

## 10. The `/api/customize` route

`app/api/customize/route.ts` (reuse verbatim — only thing to verify per template is the `normalizeConfig` it calls is your template's):

- **`GET`** — auth + entitlement gate → returns saved config or `null`.
- **`PUT`** — auth + entitlement gate → 200 KB content-length cap → JSON parse → zod `safeParse` → `normalizeConfig` (deep-merge with `DEFAULT_CONFIG`) → upsert.

The zod schema is **deliberately tolerant** (`z.record(z.string(), z.unknown())`) at the slice level. Strict per-field zod schemas turn forward-compatibility into a nightmare. Tolerance + `normalizeConfig` deep-merge against `DEFAULT_CONFIG` is the right shape:

```ts
const SliceSchema = z.record(z.string(), z.unknown());

export const CustomizeConfigInputSchema = z.object({
  theme: SliceSchema.optional(),
  identity: SliceSchema.optional(),
  typography: SliceSchema.optional(),
  slides: SliceSchema.optional(),
}).passthrough();

export function normalizeConfig(parsed: unknown): CustomizeConfig {
  const p = (parsed ?? {}) as Partial<CustomizeConfig>;
  return {
    theme:      { ...DEFAULT_CONFIG.theme,      ...(p.theme ?? {}) },
    identity:   { ...DEFAULT_CONFIG.identity,   ...(p.identity ?? {}) },
    typography: { ...DEFAULT_CONFIG.typography, ...(p.typography ?? {}) },
    slides:     mergeSlides(p.slides),
  };
}
```

`getCustomization` must call `normalizeConfig` on the DB-loaded row (older rows might be missing newer slices like `typography`):

```ts
const raw = rows[0]?.config;
if (raw == null) return null;
return normalizeConfig(raw);
```

---

## 11. DB schema (shared across all templates)

The `template_customizations` table already exists in the shared Neon DB — it was created when template-04 was set up. **Do not run any SQL.** New templates just plug into the existing table; `template_id` discriminates per-template configs for the same user.

Keep a copy of the file at `lib/migrations/001_template_customizations.sql` in every template **purely as documentation** so a reader knows what shape the repo writes to:

```sql
CREATE TABLE IF NOT EXISTS template_customizations (
  user_id     text        NOT NULL,
  template_id text        NOT NULL,
  config      jsonb       NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, template_id),
  CONSTRAINT template_customizations_user_id_app_users_id_fk
    FOREIGN KEY (user_id) REFERENCES app_users(id) ON DELETE CASCADE
);
```

**Do not wire this file into any deploy hook.** Running it on every template deploy means N apps fighting over the same schema with no rollback story. The main app owns schema changes; templates are read/write consumers only.

In `lib/customizations-repo.ts`, only the `TEMPLATE_ID` constant changes per template:

```ts
const TEMPLATE_ID = "{{TEMPLATE_ID}}";  // e.g. "template-05"
```

---

## 12. Local dev setup (cross-subdomain SSO)

Cookie sharing only works on a real registrable domain. `localhost` will not work for SSO testing. Steps:

1. **Hosts file** — add this line to `C:\Windows\System32\drivers\etc\hosts` (Windows) or `/etc/hosts` (macOS/Linux):
   ```
   127.0.0.1   local.luistchitue.com   {{LOCAL_DEV_HOSTNAME}}
   ```

2. **WorkOS dashboard** — add to the Redirects allowlist:
   ```
   http://local.luistchitue.com:3000/callback
   ```
   (port 3000 because the main app runs there. The template never receives a callback directly.)

3. **Main app env** — set `WORKOS_COOKIE_DOMAIN=.local.luistchitue.com` for local dev (the leading dot makes it apex-scoped to sibling subdomains).

4. **This template's `.env.local`** — set `WORKOS_COOKIE_DOMAIN=.local.luistchitue.com`, `NEXT_PUBLIC_MAIN_APP_URL=http://local.luistchitue.com:3000`, `NEXT_PUBLIC_TEMPLATE_URL=http://{{LOCAL_DEV_HOSTNAME}}:{{DEV_PORT}}`.

5. **Run both apps** — main app on `local.luistchitue.com:3000`, template on `{{LOCAL_DEV_HOSTNAME}}:{{DEV_PORT}}`. Navigate to the template's `/customize` and you should see the round-trip.

6. **HTTPS dev (rare)** — only needed if you want to test `Secure` cookie behavior locally. The `dev:https` script in `package.json` expects mkcert-generated PEMs at `./local.luistchitue.com+3-key.pem` and `./local.luistchitue.com+3.pem`. Generate with `mkcert local.luistchitue.com "*.local.luistchitue.com"`.

---

## 13. Pitfalls every template instance must avoid

These come from incidents the operator has already debugged once. Don't make them happen again.

1. **`MIDDLEWARE_INVOCATION_FAILED` on Vercel** — caused by missing `NEXT_PUBLIC_WORKOS_REDIRECT_URI` (note the prefix). authkit-nextjs reads from the public-prefixed var.
2. **AuthKit hosted UI showing up instead of main app `/sign-in`** — the template should redirect to `${MAIN_APP_URL}/sign-in?returnTo=...`, NOT to AuthKit's hosted endpoint. The main app's `/sign-in` page is what initiates the WorkOS handshake.
3. **"Auth cookie missing" on callback** — usually a stale localhost cookie or a `WORKOS_COOKIE_DOMAIN` that doesn't match between the two apps. Have the operator clear site data on every relevant subdomain.
4. **First-time edits not persisting server-side** — happens when `loadInitialServerConfig` returns `null` for entitled users with no DB row yet. Return `DEFAULT_CONFIG` instead so the provider enters server-backed mode.
5. **`TypeError: Cannot read properties of undefined (reading 'scaleDisplay')`** — DB row lacks the new `typography` slice. Fix by ensuring `getCustomization` calls `normalizeConfig`.
6. **Chain-replace bugs in slide font sizes** — if you bump sizes by running sequential `replace_all`s like `11px → 14px` then `14px → 18px`, the second run will compound on the first run's output. Either pick non-overlapping mappings or use a single pass.
7. **`z.record(z.unknown())` throws at runtime in zod v4** — must be `z.record(z.string(), z.unknown())`. Two args.
8. **Cross-subdomain cookies don't work on `localhost`** — you must use a real registrable domain via hosts file (see §12).
9. **Don't auto-run schema migrations from a template deploy** — the main app's Drizzle schema is the source of truth. Template deploys should not push schema.
10. **Don't mock the entitlement check in dev** — insert a real `purchases` row for your test user in Neon. Mocked entitlement masks real bugs in the WorkOS user-id → purchases.user-id mapping.

---

## 14. End-to-end verification checklist (run before considering the template done)

1. `npm install` clean — no peer dep errors.
2. `npm run typecheck` clean.
3. `npm run build` clean.
4. Public deck: `GET /` works without a session, all slides render, GSAP intros fire on slide change, theme toggle in chrome works.
5. Mobile gate: open the deck on a phone or narrow the viewport below 768px — gate covers everything.
6. Unauthenticated `/customize` → 302 to `${MAIN_APP_URL}/sign-in?returnTo=...`.
7. Authenticated but unpaid → Paywall renders with email and `MARKETPLACE_PRODUCT_URL` CTA.
8. Authenticated + paid (real `purchases` row in Neon):
   - `/customize` renders the editor with `DEFAULT_CONFIG` (or saved config).
   - SaveIndicator shows "Cloud · Up to date".
   - Edit a field → indicator goes `Editing → Saving → Saved → Up to date`.
   - Refresh the page → edit persists.
   - Open a different browser, sign in as the same user → same edit visible.
9. API auth: `curl https://{{TEMPLATE_PUBLIC_URL}}/api/customize` without a cookie → 401. With a cookie but no entitlement → 403.
10. Sign out from the main app → refresh `/customize` → redirects to sign-in.
11. Theme toggle in deck chrome flips light/dark (graphite) without going to `/customize`.
12. Typography sliders in the editor change text sizes deck-wide.
13. Projector test (or simulate by viewing at 50% browser zoom): all text remains legible.

---

## 15. What changes per template (creative scope)

Everything not listed in §1 is per-template. Most commonly:

- Slide composition and content (`components/slides/*`, `lib/slides-defaults.ts`)
- Color palette + fonts (`lib/fonts.ts`, fallback static colors in `tailwind.config.ts`, the four `--*-rgb` values in `globals.css`)
- The shape of `theme`, `identity`, and `slides` slices in `lib/customize.ts` + matching forms in `CustomizeClient.tsx` / `SlideEditors.tsx`
- Cover page identity (`IdentityConfig`) field set
- Background tone presets in `BACKGROUND_TONES` (keep `cream` and `graphite` at minimum so the theme toggle works)
- Slide editor forms (per-slide content controls)
- Paywall copy (`components/customize/Paywall.tsx`)
- Mobile gate copy (`components/ui/MobileGate.tsx`)
- Deck chrome glyphs / icon style — but **not** the layout (counter / dot nav / theme toggle / fullscreen / customize link)

Anything in §§ 5–11 should stay structurally identical. If a per-template need pushes against one of those sections, surface it to the user — it's a candidate for upgrading the foundation across every template at once.
