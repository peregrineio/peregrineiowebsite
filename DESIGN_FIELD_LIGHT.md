# Peregrine IO — Field Light Design System
**Direction:** 🅱 Field Light
**Status:** Spec locked 2026-06-08, ready for build
**Scope:** Homepage redesign first; other pages adopt this system after homepage signoff
**Stack:** Next.js 16 · React 19 · Tailwind 4 (`@theme inline`) · Radix UI · Framer Motion

---

## 1. Philosophy

Peregrine IO is a boutique software shop for service-business operators — lawn care, HVAC, restoration, CPAs, mortgage brokers, immigration attorneys, real estate teams, chambers. The buyer is an owner with trucks, a CRM they hate, and no patience for vapor. Field Light dresses the site like a **Saturday-morning workshop**, not a SF startup launch page:

- Warm cream paper background with visible grain
- Hand-laid editorial typography over bold geometric headlines
- Duotone product screenshots and field photography as proof
- Numbers in monospaced numerals — engineering signal
- Safety amber as primary action color (cyan demoted to "the dark product over there")
- No glass cards. No gradient blobs. No floating 3D shapes.

The dark Peregrine ops product (purple `#726AFF`, cyan `#06B6D4`) lives at `ops.peregrineio.com`. This site is the **bright warm room next door** — same family, different mood. Cyan acts as the visual bridge between the two whenever we link to or screenshot the ops product.

---

## 2. Color tokens

### 2.1 Field Light palette

| Role | Token | Hex | Use |
|---|---|---|---|
| Page background | `--color-bg` | `#FAF6EE` | All marketing pages |
| Background grain | inline SVG noise | 2% opacity | Whole-page overlay |
| Card / surface | `--color-surface` | `#F4EFE0` | Raised content |
| Ink (primary text) | `--color-ink` | `#1A1B1E` | Headlines, body |
| Ink muted | `--color-ink-muted` | `#4A4B4F` | Captions, meta |
| Hairlines | `--color-rule` | `#D8D2C2` | Section dividers |
| **Primary CTA** | `--color-amber` | `#F59E0B` | Primary buttons, hover underlines |
| Primary CTA hover | `--color-amber-deep` | `#D97706` | Pressed/hover |
| Emphasis | `--color-copper` | `#C2410C` | Numbers, callouts, dirt highlight |
| System / product link | `--color-cyan` | `#06B6D4` | Sign In, ops product references, schematic compliance section |
| System hover | `--color-cyan-deep` | `#0891B2` | |
| Success | `--color-moss` | `#16A34A` | Stat reveal, "we delivered" |
| Risk callout | `--color-red` | `#B91C1C` | Compliance flex only |
| Photo duotone shadow | `--color-duotone-shadow` | `#1A1B1E` | Image treatment |
| Photo duotone highlight | `--color-duotone-highlight` | `#FAF6EE` | Image treatment |

### 2.2 Globals.css token block (drop-in)

```css
@theme inline {
  --color-bg: #FAF6EE;
  --color-surface: #F4EFE0;
  --color-ink: #1A1B1E;
  --color-ink-muted: #4A4B4F;
  --color-rule: #D8D2C2;
  --color-amber: #F59E0B;
  --color-amber-deep: #D97706;
  --color-copper: #C2410C;
  --color-cyan: #06B6D4;
  --color-cyan-deep: #0891B2;
  --color-moss: #16A34A;
  --color-red: #B91C1C;

  --font-display: var(--font-space-grotesk);
  --font-sans: var(--font-inter-tight);
  --font-mono: var(--font-jetbrains-mono);

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-pill: 999px;
}

:root {
  --background: var(--color-bg);
  --foreground: var(--color-ink);
  --primary: var(--color-amber);
  --primary-foreground: #1A1B1E;
}

body {
  background: var(--color-bg);
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-feature-settings: "ss01", "cv11";
  font-variation-settings: "wght" 420;
}

/* Page-wide grain overlay */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  background-image: url("/grain.svg");
  background-size: 220px 220px;
  opacity: 0.04;
  mix-blend-mode: multiply;
}
```

`/grain.svg` is a 220×220 SVG with `<feTurbulence baseFrequency="0.9" numOctaves="2" />` filter applied to a black rect. Static asset.

---

## 3. Typography

### 3.1 Font loading (`app/layout.tsx`)

```ts
import { Space_Grotesk, Inter_Tight, JetBrains_Mono } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});
```

Syne stays loaded but only on dark ops product, not website. Remove from website font chain.

### 3.2 Type ramp

| Token | Class | Size / line | Weight | Use |
|---|---|---|---|---|
| Display XL | `text-display-xl` | clamp(56px, 7.5vw, 104px) / 0.96 | 700 | Hero headline |
| Display L | `text-display-l` | clamp(40px, 5vw, 72px) / 1.02 | 700 | Section openers |
| Display M | `text-display-m` | clamp(32px, 3.5vw, 48px) / 1.08 | 600 | Sub-section |
| Body XL | `text-body-xl` | 22px / 1.5 | 400 | Hero sub-copy |
| Body L | `text-body-l` | 18px / 1.55 | 400 | Page intro |
| Body | `text-body` | 16px / 1.6 | 400 | Default body |
| Body S | `text-body-s` | 14px / 1.5 | 400 | Captions |
| Eyebrow | `text-eyebrow` | 12px / 1 | 600 caps mono, tracking 0.12em | Section labels |
| Stat | `text-stat` | clamp(40px, 4vw, 56px) / 1 mono | 700 | Big numbers |
| Code/spec | `text-spec` | 13px / 1.4 mono | 500 | Annotations |

Add to `globals.css` with `@layer utilities`. All display sizes use Space Grotesk; all body in Inter Tight; eyebrows/stats/spec in JetBrains Mono.

### 3.3 Headline mood examples

- Hero: `Software that pays for itself.` (Space Grotesk 700, kerning tight at -0.02em, on cream)
- Section opener: `What we actually build.` (Period kept — declarative)
- Eyebrows: `§ 02 — PROOF` or `AURORA · HOUSTON` (mono, 12 caps, tracking 0.14em, amber color)

---

## 4. Spacing & grid

- Base unit: **8px**
- Container: max-width **1200px**, gutters 24px mobile / 40px desktop, centered
- Section vertical rhythm: 96px desktop / 64px tablet / 48px mobile between sections
- Hero adds 64px extra above + below
- Grid: 12 columns inside container, gap 24px
- Hairline rules: always 1px, color `--color-rule`, full-bleed within container

---

## 5. Effects & motion

### 5.1 Shadow scale
- `shadow-paper`: `0 1px 0 0 rgba(26,27,30,0.06), 0 8px 24px -12px rgba(26,27,30,0.18)` (cards)
- `shadow-lift`: `0 2px 0 0 rgba(26,27,30,0.06), 0 20px 40px -16px rgba(26,27,30,0.24)` (hover on card)
- No glass blurs. No inset glows.

### 5.2 Motion language

| Interaction | Spec |
|---|---|
| Link hover | Underline draws from left, 180ms ease-out, amber color |
| Card hover | Lift `translateY(-2px)` + shadow upgrade, 200ms |
| Button hover | Background darkens to `--color-amber-deep`, 150ms |
| Stat count-up | Mono numerals animate from 0 on viewport-enter, 1200ms ease-out |
| Photo hover | Duotone → full color, 280ms ease-out |
| Section reveal | Slight upward shift (16px → 0), 320ms, **no fade stagger** |
| Page transitions | None — instant route changes (faster perceived) |
| Reduced motion | All durations → 0ms, no count-up, no underline draw — instant |

Framer Motion used only for stat count-up and photo color reveal. Everything else CSS transitions.

---

## 6. Imagery & visual elements

**We don't have field photography of actual crews.** Strategy:

1. **Hero & section heroes**: duotone screenshots of the dark Peregrine ops product. This is **more authentic than stock photos** — you're showing what they're buying. Apply CSS duotone filter: `filter: grayscale(100%) contrast(110%) brightness(0.85);` then overlay `--color-amber` at 25% opacity blend-mode multiply.
2. **Case study cards**: duotone screenshots of the relevant client tool (GreenBee scheduler, RM Tax client portal, Fire Reconstruction dashboard).
3. **About / Aurora–Houston**: hand-drawn SVG map with Aurora and Houston dots connected by a dashed line. Mono labels with coordinates and `1,036 mi` distance.
4. **Diagrams**: process steps drawn as SVG with hand-lettered feel. Use `font-family: 'JetBrains Mono'` for labels.
5. **No stock photos. No AI-generated people.** Period.

---

## 7. Homepage section flow

### 7.1 Header (`src/components/layout/header.tsx`)

- Full-bleed cream bar, 72px tall, sticky top, `backdrop-filter: blur(8px)` on scroll only
- Border-bottom: 1px `--color-rule`
- Logo lockup: small amber dot + `PEREGRINE IO` in Space Grotesk 600, tracking 0.06em
- Nav: Services · Case Studies · About · Resources — Inter Tight 500, 15px, ink-muted
- Right: `Sign In` (cyan link) · `Start a project →` (amber pill button)
- Mobile: hamburger → Radix Sheet (cream background, hairline dividers, large nav links)

### 7.2 Section 01 — Hero (`src/components/home/hero.tsx` — rewrite)

```
┌─────────────────────────────────────────────────────────┐
│  § 01 — AURORA · HOUSTON                                │
│                                                          │
│  Software that pays                                      │
│  for itself.                                             │
│                                                          │
│  We build operations platforms, client portals, and      │
│  marketing systems for service businesses. No theme      │
│  templates. No generic CRMs. Just software designed      │
│  around how you actually work.                           │
│                                                          │
│  [Start a project →]    [See case studies]              │
│                                                          │
│  ─────────────────────────────────────────────────────  │
│  30-day money-back · No setup fee · Built in 4-12 weeks │
└─────────────────────────────────────────────────────────┘
```

Layout: 7-col text left / 5-col image right (desktop), stacked on mobile.

Right column: a single large duotone screenshot of the ops product dashboard, slightly tilted (rotate -1.5deg), 1px ink border, paper shadow. Hover removes tilt and reveals full color.

Eyebrow `§ 01 — AURORA · HOUSTON` in mono amber. Subtle. Replaces the existing `BUILT FOR OPERATORS WHO SHIP`.

### 7.3 Section 02 — Client wall / proof (new: `src/components/home/proof-wall.tsx`)

**No client names — industry types only.** Sam explicitly chose to keep clients anonymous on the homepage to protect relationships and let the work speak generically.

A horizontal row of 5 anonymous client tiles, hairline-separated. Each:

```
LAWN CARE OPERATOR · DENVER
─────────
4.5 YR retainer
$991K business impact
ops + portal + scheduling
```

Other tiles (rotate by industry):
- `HVAC SERVICE CO · HOUSTON` — `5 YR retainer · $500/mo retainer · ops + booking`
- `CARPET CLEANING · TX` — `3 YR retainer · 3-5× cycle improvement · ops + scheduling`
- `CPA PRACTICE · HOUSTON` — `RED-tier compliance · 78-prompt build · CRM + portal + web`
- `RESTORATION FIRM · HOUSTON` — `RED-tier compliance · 35-prompt build · ops + portal`

Mono stat numerals (JetBrains Mono 700, amber color). Ink-muted industry labels. Cards: cream surface, 1px ink border, no shadow. Hover lifts.

Above the cards: eyebrow `§ 02 — TRACK RECORD` + single-line headline `"Shipped, retained, still running."`

Closing line under the row, mono ink-muted: `Names withheld out of respect for client relationships. Receipts on request.`

### 7.4 Section 03 — What we build (`src/components/home/services-overview.tsx` — rewrite)

3 cards in a row (1-col mobile, 3-col desktop), each:

| | |
|---|---|
| Duotone product screenshot (250px tall) | Card body |
| Eyebrow: `OPS PLATFORMS` | |
| Headline: `Run your whole shop.` | |
| Body: 30 words about ops platforms — scheduling, dispatching, billing, reporting | |
| Stat line: `Used by GreenBee, Allstar AC` | |
| Link: `Explore ops platforms →` (amber underline) | |

Three offerings:
1. **Ops platforms** — internal CRM/dispatch/billing/reporting
2. **Client portals** — self-serve customer-facing tools
3. **Marketing systems** — websites + lead funnels + compliance pages

(Drop or de-emphasize the existing "Marketing Systems" pricing-preview card in favor of this consolidated 3-card model.)

### 7.5 Section 04 — Case studies (`src/components/home/case-study-preview.tsx` — rewrite)

**Industry types only — no client names.** Two case-study cards on desktop, stacked on mobile. Each card:

- Full-width duotone product screenshot top (300px tall)
- Card body cream surface, 1px ink border, paper shadow
- Eyebrow with industry + geography: `LAWN CARE · DENVER METRO`
- Headline (industry-generic): `Lawn care operator gets a CRM that earns its keep.`
- Pull quote (italic Space Grotesk 500, 24px): `"It pays for itself every week."` — owner, lawn care operator
- Stat grid: 3 stats in mono — `4.5 YR` `$991K` `3-5× faster`
- Body copy: 2-3 sentences describing the problem they had + what we built — written generically
- `Read the full case study →` (amber underline)

Two cards to feature on launch:
1. **Lawn care operator — Denver metro** (the $991K story, ops + portal + scheduling)
2. **CPA practice — Houston** (the RED-tier compliance flex story — IRC §7216, GLBA, encrypted PII, client portal with consent signing)

Full case study pages can still use real numbers and real testimonials but credit "Owner, [industry]" rather than name. Keeps relationships safe while still letting the work flex.

### 7.6 Section 05 — How we work (new: `src/components/home/process.tsx`)

Eyebrow: `§ 05 — PROCESS`
Headline: `Four weeks to live. Four months to retired.`

Four steps drawn as a vertical timeline (desktop: horizontal). Each step:

```
01 / DISCOVERY                  02 / BLUEPRINT
───────────────                 ───────────────
2 weeks                         1 week
We sit with you and             Pixel-faithful spec.
your team. Map every            Interaction matrix.
workflow. Pull every            You sign off before
PDF. No assumptions.            we write code.

03 / BUILD                      04 / RETAIN
───────────────                 ───────────────
4-12 weeks                      monthly
You see progress weekly.        Software is alive.
QA agent tests every            We keep it shipping.
build. Production-grade         You keep the money
from day one.                   it earns you.
```

Hand-drawn arrow SVGs connect the steps. Mono step numbers. Amber arrow color.

### 7.7 Section 06 — Compliance flex (Schematic flourish — new: `src/components/home/compliance-grid.tsx`)

✅ **CONFIRMED: Schematic flourish.** This is your moat. Let it look serious.

Background: switch to **cream surface `#F4EFE0`** so this section feels like an inset spec page.
Eyebrow: `§ 06 — SHIPPED AGAINST` (mono, amber, 12 caps)
Headline: `We've built under serious regulation.`
Subhead: `Operators in regulated industries don't have time to retrain their software shop. We come pre-fluent.`

Then a hairline-divided grid of regulation tiles (4 cols desktop, 2 cols tablet, 1 col mobile). Each tile:

```
┌──────────────────┐
│ IRC §7216  ↗     │ ← mono label, amber arrow indicates hoverable
│ ─────────        │ ← hairline rule
│ Tax preparer     │
│ disclosure +     │
│ consent          │
│                  │
│ industry: CPA    │ ← industry tag in cyan (the bridge color)
└──────────────────┘
```

Mono label, hairline divider, 2-line plain-English description, industry tag in cyan (NO client names). Hover reveals tooltip with `Year shipped · 20XX` + outcome metric. Tooltip styled as a drafting callout (cyan border, mono text).

**Regulations to list** (real ones, mapped to industries — no client names):
- **GLBA** — Financial data safeguards · *industry: CPA, Mortgage*
- **IRC §7216** — Tax preparer disclosure · *industry: CPA*
- **Circular 230** — Tax practitioner standards · *industry: CPA*
- **TDPSA** — Texas Data Privacy Act · *industry: All TX clients*
- **CPA (CO)** — Colorado Privacy Act · *industry: All CO clients*
- **TCPA** — SMS / call consent · *industry: All*
- **CAN-SPAM** — Email compliance · *industry: All*
- **WCAG 2.1 AA** — Accessibility · *industry: All*
- **RESPA** — Real estate settlement · *industry: Mortgage, Real Estate*
- **TILA / Reg Z** — Truth in Lending · *industry: Mortgage*
- **ECOA / Reg B** — Equal credit opportunity · *industry: Mortgage*
- **FCRA** — Credit reporting · *industry: Mortgage*
- **Fair Housing** — Anti-discrimination · *industry: Real Estate, Mortgage*
- **MREC** — Maryland real estate · *industry: Real Estate*
- **NAR Settlement** — Buyer-agent compensation · *industry: Real Estate*
- **EPA RRP / Hazmat** — Lead, mold, asbestos · *industry: Restoration*
- **OSHA** — Worker safety · *industry: Restoration, Trades*
- **SB 1255 (TX)** — Mold remediation licensing · *industry: Restoration*
- **UPIL** — Unauthorized practice of law · *industry: Immigration*
- **IOLTA** — Lawyer trust accounting · *industry: Immigration, Legal*
- **CO AI Act** — Algorithmic disclosure (eff. Jan 2027) · *industry: All CO*

Closing line under the grid (mono, ink-muted, centered):
`Most shops won't take regulated industries on. We've already shipped against 21 frameworks.`

### 7.8 Section 07 — About / Aurora–Houston (new: `src/components/home/origin.tsx`)

**No team photos. Map + copy only.** Confirmed.

12-col grid:
- 7 cols: short editorial copy block
  - Eyebrow: `§ 07 — THE SHOP`
  - Headline: `Built where the work happens.`
  - 80-word paragraph along these lines:
    > *"We run from Aurora and Houston — two cities where service businesses actually keep the lights on. Most software shops in these spaces sell off-the-shelf CRMs to people who needed something built around their actual workflows. We do the opposite. We sit with the owner, map every step, then build the system around the shop. Then we stay. Most of our clients are on year three, four, or five."*
- 5 cols: hand-drawn SVG map
  - Two ink dots: Aurora `39.73°N 104.82°W` and Houston `29.76°N 95.37°W`
  - Dashed line between them, mono label `1,036 mi`
  - Amber soft pulse on Aurora (current home base)
  - Mono dimensional labels at the edges
  - No photos, no faces, no team grid

### 7.9 Section 08 — Closing CTA (`src/components/home/final-cta.tsx` — rewrite)

Full-width, cream-on-cream with a single 1px ink rule above and below the band:

```
─────────────────────────────────────────────────────────
                                                          
            Tell us what's broken.                       
                                                          
            We'll tell you what we'd build.              
                                                          
            [Start a project →]                          
                                                          
            or  hello@peregrineio.com  ·  832.526.0300
                                                          
─────────────────────────────────────────────────────────
```

No images. No social. Just a clean editorial closer. Single amber button.

### 7.10 Footer (`src/components/layout/footer.tsx` — refresh)

- Cream background (no dark band — break from current design)
- 4-column layout: Brand block · Services · Company · Compliance
- Brand block: amber dot + `PEREGRINE IO` lockup, address (Aurora + Houston), phone, email
- Bottom bar: copyright, social icons (LinkedIn · X · GitHub) in ink with amber hover, legal links (Privacy · Terms · Guarantee · Accessibility)
- Hairline 1px rule between main grid and bottom bar
- "Your privacy controls" inline button that opens the cookie banner — Colorado CPA / GPC requirement

---

## 8. Cookie banner (`src/components/compliance/cookie-consent.tsx`)

- Move from current floating card to a bottom-anchored full-width strip on first visit
- Cream surface with ink border-top
- Inline copy + 3 buttons (Reject non-essential · Customize · Accept all)
- Honors `Sec-GPC` request header automatically (already required for CPA)
- After dismissal, replaced by a small `Privacy ⚙` button bottom-left

---

## 9. Accessibility (non-negotiable)

- All ink-on-cream combos ≥ 4.5:1 contrast (Ink #1A1B1E on Cream #FAF6EE = **15.8:1** ✓)
- Amber on cream for body text is **not allowed** (3.1:1 fails) — amber used only for backgrounds-with-ink-text, button fills, and underlines
- Focus rings: 2px solid amber + 2px offset, on all interactive elements
- All icons inline SVG with `aria-hidden="true"` if decorative, descriptive `aria-label` if functional
- Reduced motion: `prefers-reduced-motion: reduce` cuts all transitions to 0ms and disables count-ups
- Keyboard order matches visual order on every section
- Cookie banner traps focus when open

---

## 10. Build sequence (recommended)

1. **Tokens + fonts** — replace `globals.css` token block, swap font loading in `layout.tsx`, add grain SVG
2. **Header + Footer** — they're global; lock them first so every page inherits
3. **Hero** — biggest visual change, single component, validate the direction
4. **Proof wall** — new component, simple
5. **Services overview** — rewrite existing
6. **Case study previews** — rewrite existing
7. **Process** — new component
8. **Compliance grid (Schematic flourish)** — new component
9. **Origin** — new component
10. **Final CTA** — rewrite existing
11. **Cookie banner** — refactor
12. **Remove or hide** the existing `social-proof.tsx`, `pricing-preview.tsx`, `guarantee-section.tsx` from the homepage flow if they don't slot in (or repurpose `guarantee-section.tsx` content into the trust line under hero)

After homepage signs off, propagate tokens + components to: `/services`, `/case-studies`, `/about`, `/resources`, `/contact`, `/privacy`, `/terms`, `/guarantee`, `/accessibility`.

---

## 11. Out-of-scope reminders

- This is the **light website**. The dark ops product (ops.peregrineio.com) keeps its current dark + purple #726AFF + cyan identity. We do NOT touch the dark product. Cyan in this site = the bridge to the dark product whenever we link to or screenshot it.
- The Aeopic LLC website is a **separate brand**. Do not propagate Field Light to Aeopic without explicit greenlight.
- Photography sourcing: until real field photos exist, every "image" on this site is either a duotone product screenshot or a hand-drawn SVG diagram. No stock photos. No AI-generated people.

---

## 12. Decisions (locked 2026-06-08)

| Question | Decision |
|---|---|
| Case study naming | **No client names. Industry types only.** Receipts on request. |
| About section team | **No team photos.** Map + copy only. |
| Compliance section | **Schematic flourish.** Cream-surface inset, hairline grid, mono labels, cyan industry tags, hover callouts. |
| Phone | **832.526.0300** (footer + final CTA + structured data) |
| Email | **hello@peregrineio.com** (use existing) |

## 13. Pending inputs

- Confirm the body copy in §07 Origin (Aurora + Houston paragraph) — placeholder is in the spec; Sam may want to tighten the voice
- Confirm email address `hello@peregrineio.com` — if a different inbox is preferred (e.g. `sam@peregrineio.com` for direct), swap
- Approval to proceed with build sequence in §10
