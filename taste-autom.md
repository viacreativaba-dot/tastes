---
name: taste-autom
description: Autom website taste. Default: rebuild the full original Autom page 1:1 (same layout, sections, motion), only the brand, text and photos change. Calm specimen variant at the end, only on request.
taste: autom
direction: signal
source: PasteTaste template autom v1.0.0 (pastetaste.com/p/autom), adapted for Möbius 2026-12-11
fonts: Geist (300 for giant numerals only, 400, 500, 600)
---

# Autom taste

## Part 1 · The full original (default)

Armin, 11 Dec 2026: when someone picks or names Autom, build **the original Autom page, the same**: same sections in the same order, same layout, same components, same motion (pinned scenes, floating pieces, reveals, hovers, timings, easings), same sizes and colours. Change only what belongs to the business: name, logo, text, prices, contacts, photos. Do not simplify, do not "improve", do not swap it for the calm variant.

How:
1. Read the original brief (below) and every source file (below). They are the real live page, complete.
2. **React / Next site:** port the files as they are (keep the scoped root class and the CSS file), change only data and text.
   **Plain HTML site:** translate component by component into HTML + CSS + JS with the same structure, numbers, durations, easings and scroll distances. Keep every animation.
3. **Libraries:** the original uses `gsap` (with ScrollTrigger) and `lucide-react` where listed in its imports. Install them from npm into the site's build when the site has one, never from a CDN. Without a build, reproduce the same scroll scenes in your own JS with the same numbers; use inline SVG for icons.
4. **Fonts:** the original loads them via `next/font/google`. Use the same families from this taste's `fonts/` folder in the Tastes app instead (see Fonts below); never Google Fonts or a CDN.
5. **Demo photos:** 1 files, the same ones the live demo uses, are in the Tastes app at `/app-assets/by-id/<Tastes app id>/tastes/autom/original/images/<file>` (on disk in the app's `static/tastes/autom/original/images/`). Copy them into the site and keep the file names the code uses; replace them with the business's own photos when they give them (same aspect ratio, crop, never stretch). Source files are also there under `tastes/autom/original/`.
6. Ignore any step in the brief that installs from the PasteTaste registry, runs `npx`, or downloads from pastetaste.com: everything is here. Keep the brief's interview (section 0) short: ask only what the person has not told you yet, in their language.
7. Check at 1440 and 390 that it looks and moves like the original before you show it.

Fonts: `/app-assets/by-id/<Tastes app id>/tastes/autom/fonts/fonts.css` plus the `.woff2` files next to it. Find the Tastes app id with `mapi /api/apps`.

### Original brief (PasteTaste, without the registry install section)

### AUTOM · Claude Code brief

You are installing **AUTOM**, a pastetaste template that is a live page of the pastetaste site (`/p/autom`), in the user's Next.js project. It is the real current page, not a simplified copy: what you install is what the visitor sees on the demo. Follow this brief exactly. Everything named here exists in the registry and the MCP server; do not invent files, props or tools.

#### 0. First, interview the user (before you change anything)

Install first (section I), download the demo photos (section H) and make sure `/autom` renders. Then STOP and ask the questions below in ONE short message, in the user's own language. Every question has a safe default: "skip" means keep the demo content for that item. Do not edit anything until you have the answers; then summarise them in at most six lines and ask "ok?".

1. **Brand.** Business name, a one-line description, the site's language (the demo is English) and who the visitors are. The demo brand "AUTOM" is written `autom.tsx` 2×, `data.ts` 10×, `calc.tsx` 2×, `pricing.tsx` 4×, `workflows.tsx` 4×, `results.tsx` 1×, `footer.tsx` 2×, `loader.tsx` 2×, `app/autom/page.tsx` 11×; replace every one, including the page title and description in `app/autom/page.tsx` and the screen-reader headline and alt texts. Other demo facts that are made up and must be replaced or confirmed: "hello@autom.example" (1×), "+1 (415) 555-0142" (1×), "88 Bluxome St, San Francisco" (1×), "Maya Okafor" (2×), "Harbor & Vine Logistics" (1×), "Northfield Dental Group" (1×), "Kiln & Co Ceramics" (1×), "Ridgeway Property Mgmt" (1×), "AUTOM Systems Inc." (1×).
2. **Logo.** The page has no logo file: the brand is the text wordmark AUTOM in wide letter spacing (`BRAND.name` in `data.ts`, rendered by the `au-logo` link in the header and footer, and in the loader). Do you have a logo? Give me an SVG or PNG path (or paste the SVG). I will save it as `public/logo.svg` and use it in the header and footer. Without a logo I keep the wordmark and change the name in `data.ts`.
3. **Images.** The page uses 1 photographs (table in section H). Do you have photos for them? Give me a folder or file paths and tell me what goes where (or let me match them by content). I resize and convert them to WebP (max 2000 px wide), save them under `public/images/autom/`, and keep the file names the code uses (or update the names in the data file) and the aspect ratio of the slot (crop, never stretch). For images the user does not have I keep the demo photo or, if they prefer, write a ready-to-paste prompt for an image generator that fits section B.
4. **Text.** Paste your own copy, or describe the business in 3–5 sentences and I will rewrite it. All visible text lives in `components/pastetaste/autom/data.ts`: `BRAND` (name, email, phone, address); `CASES` (4 entries: n, suffix, label, client, text); `FAQ` (6 entries: q, a); `NAV` (6 entries: href, label); `PLANS` (2 entries: key, name, tag, price, setup, lead, items, cta); `SLOTS` (5 strings); `STEPS` (4 entries: n, title, text, time); `TOPICS` (5 strings); `WORKFLOWS` (4 entries: icon, title, text, saves, items), plus the headings written directly in `autom.tsx`. I keep each text about as long as the demo so the layout holds. Which sections should I remove or reorder (section E)? Real team, clients, prices, address, email, phone and social links: give me the real ones, otherwise I keep clearly fake placeholders. The consultation booking form, the newsletter field and the social links are client-side demos: the form validates name and email and shows a confirmation, the newsletter field only changes its placeholder, and the links point to `#`. The five booking days are fixed text ("Mon, Nov 2" to "Fri, Nov 6"). Ask the user where bookings should go (an email, a calendar service such as Cal.com, their own API route), replace the days with real ones, and wire it or remove it.
5. **Look (optional).** Brand colours and fonts: I change only `components/pastetaste/autom/tokens.json` (colours, easings, spacing) and the font import in `app/autom/page.tsx` (`Geist` as `--au-face`). Some colours are also written as plain hex inside components (workflows.tsx: #8a8a8e; workflows.tsx: #e6e6e8); I change those with the token.

Rules: never overwrite the user's own files without showing the change; never invent facts, prices, testimonials, logos or people; keep alt text meaningful; when done, run the build, open desktop (1440) and mobile (390) screenshots and show them.

#### A. Project Description

- **What it is:** the marketing site of an AI workflow automation agency. A white page of full-width sheets with grey rounded trays: a hero with a drifting black dot field and four counters, a scrolling strip of client marks, a diagram where tools feed one workflow engine into a dashboard, four statement bands, a numbered four-step process, an accuracy comparison with animated bars, an ROI calculator, two pricing plans with a billing toggle, a consultation booking card, an FAQ and a footer. A short intro loader plays once per session.
- **Industry:** AI and workflow automation · agencies for small companies. **Audience of the site:** Automation, AI and software agencies that sell fixed-price workflows to small businesses and book consultations online
- **Creative direction (taste):** quiet.
- **Signature moment:** the dot-field clouds: a canvas of small black dots that drifts slowly as a soft blob, with holes cut out around the text so the copy stays clear, in the hero and on the side of several sheets; and the workflow diagram where dotted lines draw in and small dots travel along them from the tools to the engine and to the dashboard.
- **What it contains:** 13 sections on one page: intro loader, navigation, hero, workflows diagram, statement band A, process, results, statement band B, ROI calculator, pricing and booking, FAQ, closing statement, footer.

#### B. Art Direction

- **Ground:** white sheets separated by hairlines, light grey trays (`#f1f1f2`) holding white cards with big radii (26 px cards in 36 px trays), near-black ink and mid-grey secondary text. Colour is almost absent; the pricing and booking cards add a soft iridescent tile.
- **Type:** one family, Geist (loaded as `--au-face`), headings at weight 500 with tight negative tracking; small uppercase section counters ("002 · WORKFLOWS").
- **Imagery:** almost none. One portrait of the consultant on the booking card; everything else is drawn: the dot-field canvas, the SVG workflow diagram, wave-filled bars and client marks.
- **Structure:** centred sheets numbered 001 to 007, trays with cards, pills for buttons (black, grey or outlined), a fixed progress line at the top and a round back-to-top button with a progress ring.
- **Tone of voice:** plain and practical: "Hand your busiest hours to software.", "Numbers our clients can check."

#### C. Tech Stack

- Next.js 15+ (App Router), React 19, TypeScript. No Tailwind: the page ships its own stylesheet (`autom.css`), scoped to the root class `.au`, so it does not fight the rest of the project.
- npm: `lucide-react@^1.53.0`. Registry dependency installed with the template: `dtcg` (compiles tokens.json).
- Fonts via `next/font/google` in the page file: `Geist` as `--au-face`. `next build` downloads Google fonts, so it needs network access.
- No WebGL, no environment variables, no API routes. The consultation booking form, the newsletter field and the social links are client-side demos: the form validates name and email and shows a confirmation, the newsletter field only changes its placeholder, and the links point to `#`. The five booking days are fixed text ("Mon, Nov 2" to "Fri, Nov 6"). Ask the user where bookings should go (an email, a calendar service such as Cal.com, their own API route), replace the days with real ones, and wire it or remove it.
- 14 source files, 86 KB; the root component is a client component, the page file is a server component.

#### D. Design Tokens

5 tokens, derived from the custom properties on `.au` in the page's own CSS (`--au-color-ink`, `--au-color-mut`, `--au-color-line`, `--au-color-tray`, `--au-font-font` …). `tokens.json` (W3C DTCG) is compiled by `src/tokens.ts` and applied as an inline style on the page root; the stylesheet reads them as `--paper: var(--au-color-paper, #f5f4f0)`, so the original value is the fallback. To re-brand, edit `tokens.json`; call `get_tokens` for the live list.

<!-- pt:tokens -->
Prefix `--au-`. Source: `components/pastetaste/autom/tokens.json` after install.

| Token | CSS variable | Value | Role |
|---|---|---|---|
| `color.ink` | `--au-color-ink` | #111 | --ink in autom.css |
| `color.mut` | `--au-color-mut` | #8a8a8e | --mut in autom.css |
| `color.line` | `--au-color-line` | #e6e6e8 | --line in autom.css |
| `color.tray` | `--au-color-tray` | #f1f1f2 | --tray in autom.css |
| `font.font` | `--au-font-font` | var(--au-face), system-ui, sans-serif | --font in autom.css |
<!-- /pt:tokens -->

Rules when re-branding: keep the page white and the ink near black; the dot field and the pills are black, and the grey tray sits between white and the line colour, so tray, card and line need to stay clearly apart.


#### E. Layout & Components

Order on the page, top to bottom. The sections are components inside `autom.tsx` (only `Autom` is exported); to remove or reorder one, edit the list returned by `Autom` at the bottom of that file. Shared pieces (scroll progress, back-to-top, stickers, badges, footer) live in the other source files.

<!-- pt:sections -->
| # | id | File · export | Behaviour |
|---|---|---|---|
| 1 | `loader` | `components/pastetaste/autom/loader.tsx` · `Loader` | One-time intro with the wordmark, a thin progress bar and a counter; skipped for reduced motion, repeat visits in the session and the `?noloader` query, and never longer than two seconds. |
| 2 | `nav` | `components/pastetaste/autom/autom.tsx` · `Autom` | Header with the wordmark, six section links, a Book a call button and a burger menu on small screens (inside the Autom component in `autom.tsx`). |
| 3 | `hero` | `components/pastetaste/autom/hero.tsx` · `DotField` | Hero with the headline, lead, two buttons, four live counters (emails triaged, invoices posted, chats resolved, hours returned) over the drifting dot field, and a strip of client marks (`LogoMarquee`). |
| 4 | `workflows` | `components/pastetaste/autom/workflows.tsx` · `Workflows` | Section 002: four jobs (inbox, invoices, CRM, chatbot) drawn as an SVG diagram where dotted lines draw in and dots travel to the engine and the dashboard, with a vertical version on phones and a four-item list of what each workflow does. |
| 5 | `hook-a` | `components/pastetaste/autom/hook.tsx` · `HookA` | Short statement band ("Every repetitive task is a bug in your week") with a link down to the process. |
| 6 | `process` | `components/pastetaste/autom/process.tsx` · `Process` | Section 003: four numbered steps (audit, design, build, run) that alternate between card and open layout and reveal as they scroll into view. |
| 7 | `results` | `components/pastetaste/autom/results.tsx` · `Results` | Section 004: accuracy comparison with four wave-filled bars (AUTOM against a manual team, a generic chatbot and no-code zaps) and four client case figures that count up. |
| 8 | `hook-b` | `components/pastetaste/autom/hook.tsx` · `HookB` | Two lines of large type that slide sideways in opposite directions as the band scrolls through the viewport. |
| 9 | `roi` | `components/pastetaste/autom/calc.tsx` · `Calculator` | Section 005: two sliders (manual hours per week, hourly cost) and a plan switch; shows monthly savings, net per month, setup, payback time and first-year result. |
| 10 | `pricing` | `components/pastetaste/autom/pricing.tsx` · `Pricing` | Section 006: Monthly or Annually (10 % off) toggle, two plan cards (Starter, Growth) with price, setup fee and included items, and the consultation card (`Consult`) that expands into a booking form with five days and five time slots. |
| 11 | `faq` | `components/pastetaste/autom/autom.tsx` · `Autom` | Section 007: six questions in an accordion (inside the Autom component). |
| 12 | `hook` | `components/pastetaste/autom/hook.tsx` · `Hook` | Closing statement band ("Your team should do the work only humans can do") with the booking button. |
| 13 | `footer` | `components/pastetaste/autom/footer.tsx` · `Footer` | Wordmark and tagline, newsletter field, five social icons, four link columns and a legal bar. |
<!-- /pt:sections -->

- Copy and data: `data.ts` (see section 0, question 4). The route file is `app/autom/page.tsx`.

#### F. Motion Specification

- **Language:** QUIET with one signature canvas: no animation library; a canvas dot field, SVG path drawing, CSS transitions and IntersectionObserver reveals.
- **Dot field:** a canvas loop (28 s, seamless) drawing the drifting dots; text blocks punch holes into it. It is redrawn on resize and paused when off screen.
- **Workflow diagram:** dotted lines draw in once when the section is 25 % visible, then small dots travel along them (SVG animateMotion).
- **Reveals:** headings split into words and lines that rise in (`RevealFX`), process steps fade in at 30 % visibility, result bars fill and numbers count up (`CountUp`).
- **Statement band B:** the two lines translate sideways in opposite directions from the scroll position.
- **Reduced motion:** `prefers-reduced-motion: reduce` skips the loader, draws the dot field once without moving, shows all text and diagram lines at once, turns off the client strip and wave animations and removes the sideways slide. With scripting off the CSS also reveals the content.

#### G. Responsive Behavior

- **Desktop > 900 px:** horizontal navigation, hero copy with the four counters in a row below it, the horizontal workflow diagram, two plan cards side by side.
- **Phone <= 900 px:** the navigation becomes a burger menu, the diagram switches to a vertical version, trays and plans stack in one column, the dot field is fainter; at 700 px the statement band type shrinks and below 520 px the steps and workflow items become single column.
- Breakpoints written in the stylesheet: `max-width:900px`, `max-width:520px`, `scripting:none`, `max-width:700px`.

#### H. Media Assets

The registry ships text only, so the 1 demo photographs (292 KB) are not part of `install_template`. After installing, download them (the list and URLs are also in `components/pastetaste/autom/images.json`):

```bash
for f in consultant.jpg; do curl -fsSL --create-dirs -o "public/images/autom/$f" "https://pastetaste.com/p/autom/$f"; done
```

The page degrades gracefully if a file is missing (the frame stays, the image is dropped), but the demo is only complete with them.

| File | Size | Weight | Used in |
|---|---|---|---|
| `consultant.jpg` | 1760×2200 | 292 KB | `pricing.tsx` |

Only one photograph is used: `consultant.jpg` on the booking card (square crop, shown in a round avatar). `hero.jpg` and `process.jpg` exist in the original folder but are not used by the page and are not shipped.

Replace them with the user's own photographs (section 0, question 3). Do not use stock photos from other sites without telling the user.


#### J. Deliverables & Validation

Done means all of the following are true:
- `/autom` renders with no console errors and no failed requests (all 1 photographs load).
- `npm run build` passes (TypeScript strict).
- No horizontal overflow at 390 px; tap targets are at least 40 px.
- With reduced motion on, every text is visible and nothing loops.
- Brand changes went through `tokens.json` or the data file, not scattered edits.
- Desktop (1440) and mobile (390) screenshots were taken and shown to the user.
- Report to the user which files were added, which packages were installed, where to edit tokens and copy, and which demo facts are still placeholders.


### Original source files

### `page.tsx`

```tsx
import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Autom } from '@pastetaste/autom/autom';
import '@pastetaste/autom/autom.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/autom/tokens';

const face = Geist({ subsets: ['latin', 'latin-ext'], variable: '--au-face', display: 'swap' });

export const metadata: Metadata = {
  title: 'AUTOM · AI workflow automation for small companies',
  description: 'Automation agency site: workflows we build, process, case results, an ROI calculator, pricing with a billing toggle, booking and FAQ.',
};

export default function AutomPage() {
  return (
    <div className={face.variable} style={cssVars as CSSProperties}>
      <Autom />
    </div>
  );
}
```

### `tokens.json`

```json
{
  "$description": "AUTOM design tokens (W3C DTCG), derived from the custom properties on .au in the page's CSS by scripts/page-items.mjs.",
  "$extensions": {
    "pastetaste": {
      "template": "autom",
      "prefix": "au",
      "version": "1.0.0",
      "source": "custom properties on .au"
    }
  },
  "color": {
    "ink": {
      "$type": "color",
      "$value": "#111",
      "$description": "--ink in autom.css"
    },
    "mut": {
      "$type": "color",
      "$value": "#8a8a8e",
      "$description": "--mut in autom.css"
    },
    "line": {
      "$type": "color",
      "$value": "#e6e6e8",
      "$description": "--line in autom.css"
    },
    "tray": {
      "$type": "color",
      "$value": "#f1f1f2",
      "$description": "--tray in autom.css"
    }
  },
  "font": {
    "font": {
      "$type": "fontFamily",
      "$value": [
        "var(--au-face)",
        "system-ui",
        "sans-serif"
      ],
      "$description": "--font in autom.css"
    }
  }
}
```

### `tokens.css`

```css
/* Generated from tokens.json by scripts/page-items.mjs. Reference copy of what the page applies as an inline style. */
.au, .autom-tokens {
  --au-color-ink: #111;
  --au-color-mut: #8a8a8e;
  --au-color-line: #e6e6e8;
  --au-color-tray: #f1f1f2;
  --au-font-font: var(--au-face), system-ui, sans-serif;
}
```

### `content.json`

```json
{
  "brand": {
    "name": "AUTOM"
  },
  "note": "This page has no JSON content layer: the copy is TypeScript. Edit components/pastetaste/autom/data.ts (9 exports) and the few headings written directly in the components.",
  "files": {
    "data": "components/pastetaste/autom/data.ts",
    "components": [
      "components/pastetaste/autom/autom.tsx",
      "components/pastetaste/autom/parts.tsx",
      "components/pastetaste/autom/hero.tsx",
      "components/pastetaste/autom/calc.tsx",
      "components/pastetaste/autom/pricing.tsx",
      "components/pastetaste/autom/workflows.tsx",
      "components/pastetaste/autom/process.tsx",
      "components/pastetaste/autom/results.tsx",
      "components/pastetaste/autom/hook.tsx",
      "components/pastetaste/autom/footer.tsx",
      "components/pastetaste/autom/scrollui.tsx",
      "components/pastetaste/autom/loader.tsx",
      "components/pastetaste/autom/reveal.tsx"
    ]
  },
  "exports": [
    "BRAND (name, email, phone, address)",
    "CASES (4 entries: n, suffix, label, client, text)",
    "FAQ (6 entries: q, a)",
    "NAV (6 entries: href, label)",
    "PLANS (2 entries: key, name, tag, price, setup, lead, items, cta)",
    "SLOTS (5 strings)",
    "STEPS (4 entries: n, title, text, time)",
    "TOPICS (5 strings)",
    "WORKFLOWS (4 entries: icon, title, text, saves, items)"
  ]
}
```

### `src/autom.css`

```css
.au{--ink:var(--au-color-ink, #111);--mut:var(--au-color-mut, #8a8a8e);--line:var(--au-color-line, #e6e6e8);--tray:var(--au-color-tray, #f1f1f2);--font:var(--au-font-font, var(--au-face),system-ui,sans-serif);
  position:relative;min-height:100vh;padding:0;font-family:var(--font);color:var(--ink);background:#fff}
.au *{box-sizing:border-box}
.au a{color:inherit;text-decoration:none}

.au h1,.au h2,.au h3,.au p,.au ul,.au dl,.au dd,.au hr{margin:0}
.au ul{padding:0;list-style:none}
.au button,.au input,.au select{font:inherit;color:inherit}
.au-nav{position:absolute;top:0;left:0;right:0;z-index:20;padding:20px max(28px,calc((100% - 1248px)/2));display:flex;align-items:center;justify-content:space-between;gap:24px;color:#111}
.au-nav nav{display:flex;gap:28px;font-size:14px;color:#6b6b70}
.au-nav nav a:hover{color:#111}
.au-logo{font-weight:600;letter-spacing:.14em;font-size:17px}
.au-burger{display:none}
.au-sheet{margin:0;background:#fff;border-top:1px solid var(--line);padding:96px max(28px,calc((100% - 1248px)/2)) 80px;text-align:center;scroll-margin-top:0}
.au-count{display:flex;align-items:center;justify-content:center;gap:8px;font-size:11px;letter-spacing:.06em;color:#9a9a9f;text-transform:uppercase;margin-bottom:22px}
.au-count i{width:5px;height:5px;border-radius:50%;background:#222}
.au .au-h2{font-size:clamp(34px,4.6vw,66px);line-height:1.04;letter-spacing:-.035em;font-weight:500;max-width:900px;margin:0 auto}
.au .au-sub{max-width:640px;margin:20px auto 0;color:#77777c;font-size:16px;line-height:1.5}
.au-fine{font-size:12px;color:#a0a0a5}
.au-mini{font-size:12px;color:#85858a;letter-spacing:.02em}
.au .au-tray{margin:48px auto 0;background:var(--tray);border-radius:36px;padding:12px;display:grid;gap:12px;text-align:left}
.au-card{background:#fff;border-radius:26px;padding:28px}
.au-card h3{font-size:20px;font-weight:500;letter-spacing:-.02em}
.au-card p{color:#77777c;font-size:14px;line-height:1.5}
.au-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:46px;padding:0 24px;border-radius:999px;border:0;cursor:pointer;color:#fff;font-size:14px;
  background:linear-gradient(#1c1c1e,#000);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .2s,box-shadow .2s}
.au-btn:hover{transform:translateY(-1px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5),inset 0 1px 0 rgba(255,255,255,.5)}
.au-btn.is-sm{height:38px;padding:0 18px;background:#fff;color:#111;box-shadow:none}
.au-btn.is-light{background:#fff;color:#111;box-shadow:inset 0 0 0 1px #dcdce0}
.au-btn.is-block{width:100%}
.au-arr{background:#2a2a2d;border-radius:50%;padding:5px;width:22px;height:22px;box-sizing:border-box}
.au-cta-row{display:flex;gap:10px;justify-content:center;margin-top:32px;flex-wrap:wrap}
.au .au-btn{color:#fff}
.au .au-btn.is-light{color:#111}
.au .au-nav .au-btn.is-sm{background:#3a3a3d;color:#fff}
.au-link{background:none;border:0;text-decoration:underline;cursor:pointer;color:#555;font-size:13px}
/* hero */
.au .au-hero-tray{grid-template-columns:2.1fr 1fr}
.au-hero-img{height:100%;min-height:380px;border-radius:26px}
.au-live{display:flex;flex-direction:column;justify-content:space-between}
.au-live ul{margin:18px 0 10px}
.au-live li{display:flex;justify-content:space-between;align-items:baseline;padding:16px 0;border-bottom:1px solid var(--line);font-size:14px;color:#77777c}
.au-live li b{font-size:30px;font-weight:500;letter-spacing:-.03em;color:var(--ink)}
.au-img{position:relative;overflow:hidden;background:#e4e4e6}
.au-img img.is-in{opacity:1}
.au-img img{opacity:0;transition:opacity .3s;position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
/* tiles */
.au-tile{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#4a4a4d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.au-tile i{width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #4a4a4d,0 0 0 4px rgba(255,255,255,.5)}
.au-tile.is-iri{background:radial-gradient(circle at 50% 50%,#8a8a8e 0 18%,#c4c4c8 45%,#ececee 80%);border-radius:50%;box-shadow:none}
.au-tile.is-iri i{display:none}
.au-tile.is-icon{background:#f1f1f2;color:#111;box-shadow:none}
/* grids */
.au-grid2{grid-template-columns:1fr 1fr}
.au-wf{display:flex;flex-direction:column;gap:12px;padding:30px}
.au-wf li{display:flex;gap:10px;align-items:center;font-size:13px;color:#555;padding:3px 0}
.au-wf li svg,.au-plan li svg{flex:none;color:#111}
.au-wf h3{margin-top:14px}
.au-saves{margin-top:auto;padding-top:16px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:baseline}
.au-saves b{font-size:22px;font-weight:500;color:var(--ink);letter-spacing:-.02em}
.au-steps{grid-template-columns:repeat(4,1fr)}
.au-step{min-height:250px;display:flex;flex-direction:column;gap:10px}
.au-stepn{display:flex;justify-content:space-between;font-size:44px;letter-spacing:-.04em;color:var(--ink)!important;font-weight:400;margin-bottom:auto;line-height:1}
.au-stepn span{font-size:12px;letter-spacing:0;color:#9a9a9f;margin-top:6px}
.au .au-shot{margin-top:12px;padding:12px}
.au-wide{height:340px;border-radius:26px}
.au-case{padding:32px}
.au-num{font-size:clamp(54px,6vw,88px)!important;line-height:1;letter-spacing:-.045em;color:var(--ink)!important;font-weight:400}
.au-case-l{margin-top:8px}
.au-case hr,.au-plan hr{border:0;border-top:1px solid var(--line);margin:22px 0}
.au-case h3{margin-bottom:6px}
/* calc */
.au-calc{grid-template-columns:1.2fr 1fr}
.au-calc-in{display:flex;flex-direction:column;gap:30px;padding:36px}
.au-range span{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;font-size:14px}
.au-range output{font-size:28px;letter-spacing:-.03em}
.au-range input{width:100%;accent-color:#111;height:4px}
.au-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--tray);padding:5px;border-radius:999px}
.au-seg button{border:0;background:none;border-radius:999px;height:42px;cursor:pointer;font-size:14px;color:#666}
.au-seg button small{color:#9a9a9f;margin-left:4px}
.au-seg button.is-on{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.12)}
.au-note{font-size:12px!important}
.au-calc-out{padding:36px;display:flex;flex-direction:column;background:#fff}
.au-big{font-size:clamp(50px,5.4vw,78px)!important;letter-spacing:-.045em;color:var(--ink)!important;line-height:1.05;margin:8px 0 18px}
.au-big span{color:#c4c4c8}
.au-calc-out dl{margin-bottom:26px}
.au-calc-out dl div{display:flex;justify-content:space-between;padding:12px 0;border-top:1px solid var(--line);font-size:14px}
.au-calc-out dt{color:#77777c}
.au-calc-out .au-btn{margin-top:auto}
/* pricing */
.au .au-toggle{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:40px;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#a5a5aa}
.au-toggle .is-on{color:#111;font-weight:600}
.au-toggle button{width:38px;height:22px;border-radius:999px;border:0;background:#dcdce0;padding:3px;cursor:pointer;display:flex}
.au-toggle button i{width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .25s}
.au-toggle button.is-on{background:#111}
.au-toggle button.is-on i{transform:translateX(16px)}
.au .au-plans{grid-template-columns:1fr 1fr;margin-top:22px;max-width:1000px}
.au-plan{padding:30px 32px;display:flex;flex-direction:column}
.au-plan.is-grey{background:var(--tray)}
.au-plan-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:22px}
.au-pop{font-size:11px;border:1px solid #dcdce0;border-radius:6px;padding:4px 8px;color:#333}
.au-tag{margin-top:4px}
.au-price{margin-top:22px;display:flex;align-items:baseline}
.au-price b{font-size:44px;font-weight:500;letter-spacing:-.04em;color:var(--ink)}
.au-price em{font-size:44px;font-style:normal;letter-spacing:-.04em;color:#c9c9cd}
.au-price span{margin-left:8px;font-size:13px;color:#77777c}
.au-bill{font-size:12px!important;margin-top:6px;color:#a0a0a5!important}
.au-lead{font-size:12px!important;font-weight:600;color:var(--ink)!important;margin-bottom:12px}
.au-plan li{display:flex;gap:10px;align-items:center;font-size:13px;padding:5px 0;color:#444}
.au-plan .au-btn{margin-top:auto}
.au-plan ul{margin-bottom:30px}
.au .au-iri{position:relative;max-width:1000px;margin:12px auto 0;border-radius:36px;padding:28px 28px 40px;text-align:center;overflow:hidden;
  background:radial-gradient(60% 90% at 8% 20%,#e4e4e6 0,transparent 60%),radial-gradient(45% 70% at 28% 60%,#f4f4f5 0,transparent 70%),radial-gradient(50% 80% at 60% 10%,#ececee 0,transparent 65%),radial-gradient(55% 90% at 92% 90%,#dedee0 0,transparent 65%),#f1f1f2}
.au-iri-head{display:flex;justify-content:center;align-items:center;gap:0;margin-bottom:14px}
.au-avatar{width:40px;height:40px;border-radius:50%;overflow:hidden;border:2px solid #fff;display:block;position:relative;z-index:1}
.au-avatar .au-img{height:100%}
.au-phone{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.7);display:grid;place-items:center;margin-left:-6px}
.au-iri h3{font-size:19px;font-weight:500;letter-spacing:-.02em}
.au .au-iri>p{font-size:13px;color:#4f4f58;margin:6px 0 18px}
.au .au-form{max-width:640px;margin:22px auto 0;text-align:left;display:grid;gap:14px}
.au-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.au-form label{display:grid;gap:6px;font-size:12px;color:#444}
.au-form input,.au-form select{height:44px;border-radius:14px;border:1px solid rgba(0,0,0,.08);background:rgba(255,255,255,.85);padding:0 14px;font-size:14px}
.au-form input:focus,.au-form select:focus{outline:2px solid #111;outline-offset:1px}
.au-pick{display:flex;gap:8px;flex-wrap:wrap}
.au-pick button{height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(0,0,0,.1);background:rgba(255,255,255,.7);cursor:pointer;font-size:13px}
.au-pick button.is-on{background:#111;color:#fff;border-color:#111}
.au-form .au-btn{justify-self:center}
.au-err{color:#111!important;font-weight:500;font-size:13px!important;text-align:center}
.au-done{display:grid;gap:6px;justify-items:center;margin-top:20px;font-size:14px}
.au-done b{font-size:20px;font-weight:500}
.au-done span{max-width:420px;color:#4f4f58}
/* faq */
.au .au-faq{max-width:860px;gap:8px}
.au-q{padding:0;border-radius:22px}
.au-q button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;text-align:left;border:0;background:none;padding:22px 26px;font-size:17px;letter-spacing:-.01em;cursor:pointer}
.au-q svg{flex:none;transition:transform .3s}
.au-q.is-open svg{transform:rotate(45deg)}
.au-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}
.au-q.is-open .au-a{grid-template-rows:1fr}
.au-a p{overflow:hidden;padding:0 26px;max-width:680px}
.au-q.is-open .au-a p{padding-bottom:24px}
@media (max-width:900px){
  .au .au-hero-tray{grid-template-columns:1fr}.au .au-plans{grid-template-columns:1fr}.au .au-tray{margin-top:34px}
  .au-nav{padding:14px 16px}
  .au-sheet{padding:56px 14px 40px}
  .au-hero-tray,.au-grid2,.au-calc,.au-plans{grid-template-columns:1fr}
  .au-steps{grid-template-columns:1fr 1fr}
  .au-tray{margin-top:34px;border-radius:26px;padding:8px;gap:8px}
  .au-card{padding:22px;border-radius:20px}
  .au-hero-img{min-height:240px}
  .au-wide{height:200px}
  .au-fields{grid-template-columns:1fr}
  .au-nav nav{display:none;position:absolute;top:60px;left:12px;right:12px;background:#fff;color:#111;flex-direction:column;border-radius:20px;padding:16px 22px;gap:14px;z-index:5;box-shadow:0 0 0 1px var(--line)}
  .au-nav nav.is-open{display:flex}
  .au-nav nav a{color:#111}
  .au-burger{display:grid;gap:5px;background:none;border:0;padding:8px;cursor:pointer;order:3}
  .au-burger i{width:20px;height:1.5px;background:#111;display:block}
  .au-nav .au-btn{margin-left:auto}
  .au-iri{padding:22px 16px 30px;border-radius:26px}
  .au-q button{padding:18px;font-size:15px}
  .au-a p{padding:0 18px}
}
@media (max-width:520px){.au-steps{grid-template-columns:1fr}.au-step{min-height:0}.au-stepn{margin-bottom:12px}.au-cta-row .au-btn{width:100%}}

/* hero v2: centred stack over a halftone dot field */
.au .au-hero{position:relative;overflow:hidden;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:0;border-top:0}
.au-dots{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.au-hero-main{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 max(28px,calc((100% - 1248px)/2))}
.au-hero-copy{position:relative;z-index:1;margin:0 auto;padding:96px 0 0}
.au .au-hero-h{font-size:clamp(36px,4.6vw,66px);line-height:1.04;letter-spacing:-.04em;font-weight:500;color:#111}
.au-hero-h span{color:#b4b4b6}
.au .au-hero .au-sub{max-width:520px;font-size:15px;color:#8a8a8e}
.au .au-hero .au-cta-row{margin-top:28px}
.au .au-hero .au-btn.is-grey{background:#3a3a3d;color:#fff;box-shadow:none}
.au .au-hero .au-btn.is-line{background:#fff;color:#111;box-shadow:inset 0 0 0 1px #111}
.au .au-hero .au-btn.is-grey:hover,.au .au-hero .au-btn.is-line:hover{transform:translateY(-1px)}
.au .au-hero-stats{position:relative;z-index:1;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:880px;width:100%;margin:48px auto 0;padding-top:18px;border-top:1px solid var(--line)}
.au-hero-stats li{display:flex;flex-direction:column;gap:2px;align-items:center;font-variant-numeric:tabular-nums}
.au-hero-stats{margin-bottom:36px!important}
.au-hero-stats b{font-size:22px;font-weight:500;letter-spacing:-.03em}
.au-hero-stats span{font-size:12px;color:#8a8a8e}
@media (max-width:900px){
  .au-hero-main{padding:0 16px}
  .au-hero-copy{padding:90px 0 0}
  .au-hero-stats{grid-template-columns:1fr 1fr;row-gap:16px}
}

/* logo marquee */
.au-logos{position:relative;z-index:1;padding:30px 0 34px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.au-logos-track{display:flex;width:max-content;animation:au-marq 60s linear infinite}
.au-logos:hover .au-logos-track{animation-play-state:paused}
.au-logos ul{display:flex;align-items:center;gap:72px;padding-right:72px;flex:none}
.au-logos li{display:flex;align-items:center;gap:9px;color:#9a9a9f;font-size:19px;font-weight:600;letter-spacing:-.02em;white-space:nowrap}
.au-logos li.is-l{font-weight:400;letter-spacing:.02em}
.au-logos li.is-u{text-transform:uppercase;letter-spacing:.16em;font-size:14px}
.au-logos li svg{width:22px;height:22px;fill:currentColor}
@keyframes au-marq{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.au-logos-track{animation:none;width:auto;justify-content:center;flex-wrap:wrap}.au-logos ul[aria-hidden]{display:none}.au-logos ul{flex-wrap:wrap;justify-content:center;gap:28px 56px;padding:0 24px}}
@media (max-width:900px){.au-logos ul{gap:48px;padding-right:48px}}

/* workflows diagram */
.au-wfsec{background:radial-gradient(ellipse 75% 60% at 50% 38%,#fff 0,#f4f4f5 55%,#ededee 100%)}
.au-wfd{max-width:1200px;margin:56px auto 0}
.au-wfd svg{display:block;width:100%;height:auto;overflow:visible}
.au-wfd text{font-family:var(--font)}
.au-wfd-m{display:none!important}
.au-wfd .au-draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.5s cubic-bezier(.4,0,.2,1)}
.au-wfd.is-in .au-draw{stroke-dashoffset:0}
.au-wfd .au-bar{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);transition:transform .9s cubic-bezier(.2,.8,.2,1)}
.au-wfd.is-in .au-bar{transform:scaleY(1)}
.au-wfd .au-arc{stroke-dasharray:0 226.2;transition:stroke-dasharray 1.4s cubic-bezier(.3,.7,.2,1) .6s}
.au-wfd.is-in .au-arc{stroke-dasharray:162.9 226.2}
.au .au-wf4{margin:64px auto 0;max-width:1200px;display:grid;grid-template-columns:repeat(4,1fr);gap:0;text-align:left;border-top:1px solid var(--line)}
.au-wf4 li{padding:28px 28px 0 0;display:flex;flex-direction:column;gap:10px}
.au-wf4 li+li{padding-left:28px;border-left:1px solid var(--line)}
.au-wf4 h3{font-size:19px;font-weight:500;letter-spacing:-.02em}
.au-wf4 p{font-size:14px;line-height:1.5;color:#77777c}
.au .au-wf4-s{margin-top:auto;padding-top:14px;display:flex;justify-content:space-between;align-items:baseline;font-size:12px}
.au-wf4-s b{font-size:17px;font-weight:500;color:var(--ink);letter-spacing:-.02em}
@media (prefers-reduced-motion:reduce){.au-wfd .au-draw,.au-wfd .au-bar,.au-wfd .au-arc{transition:none}}
@media (max-width:900px){
  .au-wfd{margin-top:36px;max-width:420px}
  .au-wfd-d{display:none!important}.au-wfd-m{display:block!important}
  .au .au-wf4{grid-template-columns:1fr 1fr;margin-top:40px}
  .au-wf4 li{padding:22px 16px 0 0}.au-wf4 li+li{padding-left:0;border-left:0}.au-wf4 li:nth-child(even){padding-left:16px;border-left:1px solid var(--line)}
}
@media (max-width:520px){.au .au-wf4{grid-template-columns:1fr}.au-wf4 li,.au-wf4 li:nth-child(even){padding:20px 0 0;border-left:0}}

/* process: giant thin numerals, alternating card / open */
.au-prsec{overflow:hidden}
.au-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.au-pslist{margin:64px auto 0;max-width:1248px;display:grid;gap:20px;text-align:left}
.au-ps{position:relative;display:grid;align-items:center;gap:24px}
.au-ps.is-card{grid-template-columns:1.05fr 1fr;background:#ececee;border-radius:64px;padding:48px 64px;min-height:340px}
.au-ps.is-open{grid-template-columns:1fr 1.05fr;padding:48px 64px;min-height:340px;border-radius:64px}
.au-psn{--fs:clamp(190px,25vw,360px);font-size:var(--fs);line-height:.82;font-weight:300;letter-spacing:-.05em;color:#111;overflow:hidden}
.au-psn span{display:block;padding-bottom:.04em;transform:translateY(18%);opacity:0;clip-path:inset(100% 0 0 0);transition:transform 1.2s cubic-bezier(.2,.8,.2,1),opacity .6s,clip-path 1.2s cubic-bezier(.2,.8,.2,1)}
.au-ps.is-in .au-psn span{transform:none;opacity:1;clip-path:inset(0 0 0 0)}
.is-open .au-psn{justify-self:end;text-align:right}
.au-pst{position:relative;display:flex;flex-direction:column;gap:22px;max-width:480px;justify-self:start}
.is-card .au-pst{justify-self:center}
.au-pst h3{font-size:clamp(28px,2.9vw,42px);font-weight:500;letter-spacing:-.035em;line-height:1.08;color:#111}
.au .au-eyebrow{font-size:13px;letter-spacing:.01em;color:#8a8a8e;margin-bottom:-8px}
.au-pl{display:block}
.au .au-pst p{font-size:14px;line-height:1.55;color:#6b6b70;max-width:380px}
.au-parr{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#3a3a3d;color:#fff;align-self:flex-end;margin-top:4px;transition:scale .35s cubic-bezier(.2,.8,.2,1),background .3s,opacity .8s .25s,transform .8s .25s cubic-bezier(.2,.8,.2,1)}
.au-parr svg{transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.au-parr:hover{scale:1.1;background:#111}
.au-parr:hover svg{transform:rotate(45deg)}
.is-card .au-parr{position:absolute;right:-64px;bottom:0}
.au-pst h3,.au-pst p,.au-eyebrow,.au-parr{opacity:0;transform:translateY(14px);transition:opacity .8s .25s,transform .8s .25s cubic-bezier(.2,.8,.2,1)}
.au-ps.is-in .au-pst h3,.au-ps.is-in .au-pst p,.au-ps.is-in .au-eyebrow,.au-ps.is-in .au-parr{opacity:1;transform:none}
.au-ps.is-in .au-pst p{transition-delay:.4s}
.au-pst .au-parr{transition:opacity .8s .55s,transform .8s .55s cubic-bezier(.2,.8,.2,1),scale .35s cubic-bezier(.2,.8,.2,1),background .3s}
@media (prefers-reduced-motion:reduce){.au-psn span,.au-pst h3,.au-pst p,.au-eyebrow,.au-parr{transition:none!important;opacity:1!important;transform:none!important;clip-path:none!important}}
@media (max-width:900px){
  .au-pslist{margin-top:40px;gap:14px}
  .au-ps.is-card,.au-ps.is-open{grid-template-columns:1fr;padding:30px 24px;min-height:0;border-radius:40px;gap:18px}
  .au-psn{--fs:clamp(150px,44vw,220px)}
  .is-open .au-psn{justify-self:start;text-align:left;order:-1}
  .is-card .au-pst{justify-self:start}
  .is-card .au-parr{position:static}
}

/* section dot clouds */
.au-sheet{position:relative;isolation:isolate}
.au-dots-sec{z-index:-1;opacity:.5}
@media (max-width:900px){.au-dots-sec{opacity:.26}}
@media (prefers-reduced-motion:reduce){.au-parr,.au-parr svg{transition:none}}

/* results bars */
.au-rs{max-width:1200px;margin:56px auto 0;text-align:left}
.au .au-rs-cap{font-style:italic;font-size:13px;color:#77777c;margin-bottom:16px}
.au-rs-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.au-rc{position:relative;height:440px;border-radius:22px;overflow:hidden;background-color:#fafafa;border:1px solid #ececee}
.au-rc-fill{position:absolute;left:0;right:0;bottom:0;height:0;background:#f1efee;transition:height 1.6s cubic-bezier(.2,.8,.2,1) var(--d)}
.au-rs.is-in .au-rc-fill{height:var(--h)}
.au-rc-l{position:absolute;left:24px;top:-46px;z-index:2;font-size:15px;color:#6b6b70;white-space:nowrap}
.au-rc.is-win .au-rc-l{top:24px}
.au-rc-v{position:absolute;left:24px;bottom:20px;font-size:clamp(40px,4.4vw,66px);font-weight:400;letter-spacing:-.05em;line-height:1;color:#d2d2d6;font-variant-numeric:tabular-nums}
.au-rc.is-win{border-color:#1a1a1a;background-color:#1a1a1a;background-image:radial-gradient(120% 85% at 100% 100%,#4a4a4e 0,#2a2a2c 38%,rgba(26,26,26,0) 75%),linear-gradient(160deg,#242426,#141414)}
.au-rc.is-win::before{content:"";position:absolute;inset:0;background:repeating-conic-gradient(from 195deg at 92% 104%,rgba(255,255,255,.09) 0 2.5deg,transparent 2.5deg 8deg);-webkit-mask-image:linear-gradient(200deg,#000,transparent 80%);mask-image:linear-gradient(200deg,#000,transparent 80%);pointer-events:none}
.au-rc.is-win .au-rc-l{color:#d6d6da}
.au-rc.is-win .au-rc-v{color:#fff}
.au .au-cs4{margin:72px auto 0;max-width:1200px;display:grid;grid-template-columns:repeat(4,1fr);text-align:left;border-top:1px solid var(--line)}
.au-cs4 li{padding:26px 24px 0 0;display:flex;flex-direction:column;gap:6px}
.au-cs4 li+li{padding-left:24px;border-left:1px solid var(--line)}
.au .au-cs4-n{font-size:clamp(40px,4vw,56px);letter-spacing:-.045em;color:var(--ink);line-height:1;font-weight:400}
.au .au-cs4-l{font-size:13px;color:#8a8a8e;margin:8px 0 12px}
.au-cs4 h3{font-size:16px;font-weight:500;letter-spacing:-.01em}
.au-cs4 li p:last-child{font-size:13px;line-height:1.5;color:#77777c}
@media (prefers-reduced-motion:reduce){.au-rc-fill{transition:none}}
@media (max-width:900px){
  .au-rs{margin-top:36px}.au-rs-grid{grid-template-columns:1fr 1fr;gap:10px}.au-rc{height:300px}.au-rc-l{left:16px;font-size:13px;top:-32px}.au-rc.is-win .au-rc-l{top:16px}.au-rc-v{left:16px;bottom:16px;font-size:clamp(30px,9vw,44px)}
  .au .au-cs4{grid-template-columns:1fr 1fr;margin-top:48px}.au-cs4 li{padding:22px 14px 0 0}.au-cs4 li+li{padding-left:0;border-left:0}.au-cs4 li:nth-child(even){padding-left:14px;border-left:1px solid var(--line)}
}

/* results: water fill, arrows */
.au-rc-wave{position:absolute;left:0;bottom:calc(100% - .5px);width:200%;height:34px;pointer-events:none;animation:au-wv 7s linear infinite}
.au-rc-wave.is-f path{fill:#f1efee}
.au-rc-wave.is-b{height:38px;bottom:calc(100% - .5px);animation-duration:12s;animation-direction:reverse}
.au-rc-wave.is-b path{fill:#e7e5e4;opacity:.8}
@keyframes au-wv{to{transform:translateX(-50%)}}
.au-rc.is-win::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 38%,rgba(255,255,255,.07) 50%,transparent 62%);background-size:260% 100%;animation:au-sheen 9s ease-in-out infinite;pointer-events:none}
@keyframes au-sheen{0%{background-position:130% 0}100%{background-position:-130% 0}}
.au-go{position:absolute;right:20px;bottom:22px;z-index:2;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#3a3a3d;color:#fff;transition:scale .35s cubic-bezier(.2,.8,.2,1),background .3s}
.au-go svg{transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.au-rc:hover .au-go{scale:1.1;background:#111}
.au-rc:hover .au-go svg{transform:rotate(45deg)}
.au-rc.is-win .au-go{background:#fff;color:#111}
.au-rc.is-win:hover .au-go{background:#f1f1f2}
@media (prefers-reduced-motion:reduce){.au-rc-wave{display:none}.au-rc.is-win::after{animation:none;display:none}.au-go,.au-go svg{transition:none}}
@media (max-width:900px){.au-go{width:36px;height:36px;right:12px;bottom:14px}.au-go svg{width:15px;height:15px}}

/* hook */
.au-hook{padding-top:140px;padding-bottom:140px}
.au .au-hook-h{font-size:clamp(38px,5.6vw,92px);line-height:1.04;letter-spacing:-.045em;font-weight:500;color:#111;max-width:1240px;margin:0 auto 48px}
.au-hook-h>span:not(.w):not(.au-sl){color:#b4b4b6}
.au .au-btn.au-btn-grey{background:#3a3a3d;color:#fff;box-shadow:none}
.au .au-btn.au-btn-grey:hover{transform:translateY(-1px)}
@media (max-width:900px){.au-hook{padding-top:84px;padding-bottom:84px}}

/* scroll ui */
.au-prog{position:fixed;top:0;left:0;right:0;height:2px;z-index:60;pointer-events:none}
.au-prog i{display:block;height:100%;background:#3a3a3d;transform-origin:0 50%;transform:scaleX(0)}
.au-top{position:fixed;right:22px;bottom:22px;z-index:50;width:56px;height:56px;border:0;padding:0;border-radius:50%;background:#fff;cursor:pointer;opacity:0;transform:translateY(14px) scale(.9);pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1);box-shadow:0 8px 24px -10px rgba(0,0,0,.3)}
.au-top.is-on{opacity:1;transform:none;pointer-events:auto}
.au-top svg{position:absolute;inset:0;width:100%;height:100%}
.au-top span{position:absolute;inset:7px;border-radius:50%;background:#3a3a3d;color:#fff;display:grid;place-items:center;transition:background .25s,transform .3s}
.au-top:hover span{background:#111;transform:scale(1.05)}
@media (max-width:900px){.au-top{right:14px;bottom:14px;width:50px;height:50px}}
@media (prefers-reduced-motion:reduce){.au-top{transition:none}}

/* footer */
.au-foot{background:#f6f6f7;border-top:1px solid var(--line);padding:72px max(28px,calc((100% - 1248px)/2)) 28px;color:#6b6b70;font-size:14px}
.au-foot-top{display:grid;grid-template-columns:1.1fr 1.5fr;gap:56px}
.au-foot .au-logo{color:#111}
.au-foot-brand p{margin-top:14px;max-width:340px;line-height:1.5}
.au-news{margin-top:26px;position:relative;max-width:380px}
.au-news input{width:100%;height:52px;border-radius:999px;border:1px solid #dcdce0;background:#fff;padding:0 64px 0 22px;font-size:14px}
.au-news input:focus{outline:2px solid #111;outline-offset:2px}
.au-news button{position:absolute;right:6px;top:6px;width:40px;height:40px;border-radius:50%;border:0;background:#3a3a3d;color:#fff;display:grid;place-items:center;cursor:pointer;transition:scale .3s,background .3s}
.au-news button:hover{scale:1.08;background:#111}
.au-soc{display:flex;gap:10px;margin-top:22px}
.au-soc a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid #dcdce0;background:#fff;color:#111;transition:background .25s,color .25s,border-color .25s}
.au-soc a:hover{background:#111;color:#fff;border-color:#111}
.au-foot-cols{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.au-foot-cols h4{margin:0 0 16px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#111;font-weight:500}
.au-foot-cols li{margin-bottom:10px}
.au-foot a:hover{color:#111}
.au-foot-bot{margin-top:64px;padding-top:22px;border-top:1px solid #e2e2e5;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 28px;font-size:13px}
.au-stat{display:flex;align-items:center;gap:8px;color:#111}
.au-stat i{width:8px;height:8px;border-radius:50%;background:#111;box-shadow:0 0 0 4px rgba(0,0,0,.08);animation:au-pulse 2.4s ease-in-out infinite}
@keyframes au-pulse{50%{box-shadow:0 0 0 7px rgba(0,0,0,0)}}
@media (max-width:900px){.au-foot{padding-top:48px}.au-foot-top{grid-template-columns:1fr;gap:40px}.au-foot-cols{grid-template-columns:1fr 1fr;gap:32px 20px}.au-foot-bot{flex-direction:column;margin-top:40px}}
@media (prefers-reduced-motion:reduce){.au-stat i{animation:none}}

/* loader + hero intro */
.au-loader{position:fixed;inset:0;z-index:100;background:#fff;display:grid;place-items:center;transition:transform .8s cubic-bezier(.7,0,.2,1)}
.au-loader.is-out{transform:translateY(-100%)}
.au-loader-dots{position:absolute;inset:0;background-image:radial-gradient(#111 1.2px,transparent 1.5px);background-size:12px 12px;opacity:.09;-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 0,transparent 45%);mask-image:radial-gradient(circle at 50% 50%,#000 0,transparent 45%);animation:au-breathe 2.4s ease-in-out infinite}
@keyframes au-breathe{50%{transform:scale(1.12);opacity:.04}}
.au-loader-box{position:relative;display:flex;flex-direction:column;align-items:center;gap:22px;width:min(300px,70vw)}
.au-loader-logo{font-weight:600;letter-spacing:.2em;font-size:22px;color:#111}
.au-loader-bar{display:block;width:100%;height:2px;background:#e4e4e6;border-radius:2px;overflow:hidden}
.au-loader-bar i{display:block;height:100%;background:#3a3a3d;transform-origin:0 50%}
.au-loader-n{font-size:13px;color:#8a8a8e;font-variant-numeric:tabular-nums;min-width:3ch;text-align:center}
.au-hero-copy>*{opacity:0;transform:translateY(20px)}
.au.is-ready .au-hero-copy>*{opacity:1;transform:none;transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)}
.au.is-ready .au-hero-copy>*:nth-child(2){transition-delay:.12s}.au.is-ready .au-hero-copy>*:nth-child(3){transition-delay:.24s}
.au-hero-stats,.au-nav{opacity:0}
.au.is-ready .au-hero-stats,.au.is-ready .au-nav{opacity:1;transition:opacity 1s .35s}
@media (prefers-reduced-motion:reduce){.au-loader{display:none}.au-hero-copy>*,.au-hero-stats,.au-nav{opacity:1!important;transform:none!important;transition:none!important}.au-loader-dots{animation:none}}

/* scroll reveal (elements get data-r from JS only, so nothing is hidden without JS) */
.au [data-r]{opacity:0;translate:0 28px;filter:blur(6px);transition:opacity .85s cubic-bezier(.2,.7,.2,1) calc(var(--ri,0)*75ms),translate .85s cubic-bezier(.2,.7,.2,1) calc(var(--ri,0)*75ms),filter .85s cubic-bezier(.2,.7,.2,1) calc(var(--ri,0)*75ms),scale .85s cubic-bezier(.2,.7,.2,1) calc(var(--ri,0)*75ms);will-change:opacity,translate,filter}
.au [data-r="scale"]{scale:.96}
.au [data-r][data-in]{opacity:1;translate:0 0;filter:none;scale:1;will-change:auto}
.au [data-rh] .w{display:inline-block;overflow:hidden;vertical-align:top;padding:.08em 0 .16em;margin:-.08em 0 -.16em}
.au [data-rh] .wi{display:inline-block;translate:0 115%;transition:translate .95s cubic-bezier(.2,.7,.2,1) var(--wd,0ms)}
.au [data-rh][data-in] .wi{translate:0 0}
@media (prefers-reduced-motion:reduce){.au [data-r],.au [data-rh] .wi{opacity:1!important;translate:none!important;filter:none!important;scale:1!important;transition:none!important}}
@media (scripting:none){.au-loader{display:none}.au-hero-copy>*,.au-hero-stats,.au-nav{opacity:1!important;transform:none!important}}

/* extra hooks */
.au-hook-a,.au-hook-b{min-height:68vh;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:hidden}
.au-hook-link{display:inline-flex;align-items:center;gap:8px;font-size:15px;color:#111;border-bottom:1px solid #111;padding-bottom:3px}
.au-hook-link svg{transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.au-hook-link:hover svg{transform:translateY(3px)}
.au .au-hook-slide{max-width:none;width:100%;margin:0;font-size:clamp(34px,7vw,118px)}
.au-sl{display:block;white-space:nowrap;will-change:transform}
.au-sl.is-a{color:#b4b4b6}
.au-sl.is-b{color:#111}
@media (max-width:700px){.au .au-hook-slide{font-size:clamp(32px,10vw,46px)}.au-sl{white-space:normal;padding:0 8px}}
@media (prefers-reduced-motion:reduce){.au-sl{white-space:normal;transform:none!important}}
@media (scripting:none){.au-psn span,.au-pst h3,.au-pst p,.au-eyebrow,.au-parr{opacity:1!important;transform:none!important;clip-path:none!important}.au-rc-fill{height:var(--h)}.au-draw{stroke-dashoffset:0}.au-bar{transform:none}.au-arc{stroke-dasharray:162.9 226.2}}
```

### `src/autom.tsx`

```tsx
'use client';

import { useCallback, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { BRAND, FAQ, NAV } from './data';
import { LogoMarquee, Sheet } from './parts';
import { Calculator } from './calc';
import { Consult, Pricing } from './pricing';
import { DotField, HeroStat } from './hero';
import { Workflows } from './workflows';
import { Process } from './process';
import { Results } from './results';
import { Hook, HookA, HookB } from './hook';
import { Footer } from './footer';
import { ScrollUI } from './scrollui';
import { Loader } from './loader';
import { RevealFX } from './reveal';

export function Autom() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState('Not sure yet');
  const [faq, setFaq] = useState(0);
  const [menu, setMenu] = useState(false);
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <main className={`au ${ready ? 'is-ready' : ''}`}>
      <Loader onDone={onDone} />
      <ScrollUI />
      <RevealFX />
      <header className="au-nav">
        <a href="#top" className="au-logo">{BRAND.name}</a>
        <nav className={menu ? 'is-open' : ''}>{NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setMenu(false)}>{n.label}</a>)}</nav>
        <a href="#book" className="au-btn is-sm" onClick={() => setOpen(true)}>Book a call</a>
        <button type="button" className="au-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /></button>
      </header>

      <section id="top" className="au-sheet au-hero">
        <DotField />
        <div className="au-hero-main">
        <div className="au-hero-copy">
          <h1 className="au-hero-h"><span>Hand your busiest hours</span><br />to software.</h1>
          <p className="au-sub">We build AI workflows for small companies: inbox triage, invoice processing, CRM sync and support chatbots, live in three weeks.</p>
          <div className="au-cta-row">
            <a href="#book" className="au-btn is-grey" onClick={() => setOpen(true)}>Book a free consultation <ArrowRight size={14} /></a>
            <a href="#pricing" className="au-btn is-line">See pricing</a>
          </div>
        </div>
        <ul className="au-hero-stats">
          <HeroStat to={1284} label="Emails triaged" go={ready} />
          <HeroStat to={317} label="Invoices posted" go={ready} />
          <HeroStat to={2096} label="Chats resolved" go={ready} />
          <HeroStat to={412} label="Hours returned" go={ready} />
        </ul>
        </div>
        <LogoMarquee />
      </section>

      <Workflows />

      <HookA />
      <Process />

      <Results />

      <HookB />
      <Sheet cloud="right" id="roi" n="005" label="ROI CALCULATOR" title="What is the manual work costing you?" sub="Move the sliders. The estimate updates instantly, with setup and plan cost included.">
        <Calculator />
      </Sheet>

      <Sheet cloud="left" id="pricing" n="006" label="PRICING" title="Built for Growth at Every Stage" sub="Whether you’re starting small or scaling fast, we have an automation plan that fits.">
        <Pricing onPick={(t) => { setTopic(t); setOpen(true); }} />
        <Consult open={open} setOpen={setOpen} topic={topic} setTopic={setTopic} />
      </Sheet>

      <Sheet cloud="right" id="faq" n="007" label="FAQ" title="Questions small teams ask first">
        <div className="au-tray au-faq">
          {FAQ.map((f, i) => (
            <div key={f.q} className={`au-card au-q ${faq === i ? 'is-open' : ''}`}>
              <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}<Plus size={16} strokeWidth={1.6} /></button>
              <div className="au-a"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </Sheet>

      <Hook onBook={() => setOpen(true)} />
      <Footer />
    </main>
  );
}
```

### `src/calc.tsx`

```tsx
'use client';

import { useState } from 'react';
import { PLANS, type PlanKey } from './data';
import { usd } from './parts';

const SHARE = 0.7; // share of the hours AUTOM removes

export function Calculator() {
  const [hours, setHours] = useState(30);
  const [rate, setRate] = useState(35);
  const [plan, setPlan] = useState<PlanKey>('starter');
  const p = PLANS.find((x) => x.key === plan)!;
  const saved = hours * 4.33 * rate * SHARE;
  const net = saved - p.price;
  const payback = net > 0 ? p.setup / net : null;
  const year = net * 12 - p.setup;

  return (
    <div className="au-tray au-calc">
      <div className="au-card au-calc-in">
        <label className="au-range">
          <span><b>Manual hours per week</b><output>{hours} h</output></span>
          <input type="range" min={2} max={120} value={hours} onChange={(e) => setHours(+e.target.value)} aria-label="Manual hours per week" />
        </label>
        <label className="au-range">
          <span><b>Average hourly cost</b><output>{usd(rate)}</output></span>
          <input type="range" min={12} max={120} value={rate} onChange={(e) => setRate(+e.target.value)} aria-label="Average hourly cost" />
        </label>
        <div className="au-seg" role="group" aria-label="Plan">
          {PLANS.map((x) => (
            <button key={x.key} type="button" aria-pressed={plan === x.key} className={plan === x.key ? 'is-on' : ''} onClick={() => setPlan(x.key)}>
              {x.key === 'starter' ? 'Starter' : 'Growth'} <small>{usd(x.price)}/mo</small>
            </button>
          ))}
        </div>
        <p className="au-note">We assume AUTOM removes {SHARE * 100}% of those hours, the average across our client workflows.</p>
      </div>
      <div className="au-card au-calc-out">
        <p className="au-mini">Estimated monthly savings</p>
        <p className="au-big" data-testid="savings">{usd(saved)}<span>.00</span></p>
        <dl>
          <div><dt>Plan cost</dt><dd>{usd(p.price)} / mo</dd></div>
          <div><dt>Net per month</dt><dd data-testid="net">{net >= 0 ? usd(net) : '-' + usd(-net)}</dd></div>
          <div><dt>One-off setup</dt><dd>{usd(p.setup)}</dd></div>
          <div><dt>Payback</dt><dd data-testid="payback">{payback ? (payback < 1 ? 'Under 1 month' : payback.toFixed(1) + ' months') : 'Not at this volume'}</dd></div>
          <div><dt>First-year result</dt><dd>{payback ? usd(year) : '-'}</dd></div>
        </dl>
        <a href="#book" className="au-btn">Book a Free Consultation</a>
      </div>
    </div>
  );
}
```

### `src/data.ts`

```ts
/* Mock data: AUTOM, automation agency for small companies. Prices in USD. */

export const BRAND = {
  name: 'AUTOM',
  email: 'hello@autom.example',
  phone: '+1 (415) 555-0142',
  address: '88 Bluxome St, San Francisco, CA 94107',
};

export const NAV = [
  { href: '#workflows', label: 'Workflows' },
  { href: '#process', label: 'Process' },
  { href: '#results', label: 'Results' },
  { href: '#roi', label: 'ROI' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export type IconKey = 'inbox' | 'invoice' | 'crm' | 'chat';
export const WORKFLOWS: { icon: IconKey; title: string; text: string; saves: string; items: string[] }[] = [
  { icon: 'inbox', title: 'Inbox triage', text: 'Every email read, labelled, answered when it is routine and routed to the right person when it is not.', saves: '9 h / week', items: ['Drafts replies in your tone', 'Flags anything urgent in 60 seconds', 'Works with Gmail and Outlook'] },
  { icon: 'invoice', title: 'Invoice processing', text: 'Invoices and receipts are read, matched to purchase orders and pushed into your books without typing.', saves: '12 h / week', items: ['PDF, photo and email intake', 'Matches POs and flags mismatches', 'Posts to QuickBooks and Xero'] },
  { icon: 'crm', title: 'CRM sync', text: 'Leads, deals and contacts stay identical in every tool, so nobody copies data between tabs again.', saves: '6 h / week', items: ['Two-way sync, no duplicates', 'Enriches new leads automatically', 'HubSpot, Pipedrive, Salesforce'] },
  { icon: 'chat', title: 'Support chatbot', text: 'A chatbot trained on your own docs answers customers around the clock and hands over with full context.', saves: '15 h / week', items: ['Answers from your help centre', 'Hands over to a human in one click', 'Web, WhatsApp and email'] },
];

export const STEPS = [
  { n: '01', title: 'Audit', text: 'A 45-minute call and a look at your tools. We map where hours leak and rank workflows by payback.', time: 'Week 0' },
  { n: '02', title: 'Design', text: 'You get a one-page plan: what is automated, what stays human, what it costs and what it saves.', time: 'Week 1' },
  { n: '03', title: 'Build', text: 'We build and test on your real data in a sandbox. You approve every step before it goes live.', time: 'Weeks 2 to 3' },
  { n: '04', title: 'Run', text: 'We monitor every run, fix breakages within one business day and report results each month.', time: 'From week 4' },
];

export const CASES: { n: number; suffix: string; decimals?: number; label: string; client: string; text: string }[] = [
  { n: 38, suffix: ' h', label: 'saved per week', client: 'Harbor & Vine Logistics', text: 'Invoice and delivery-note processing for a 14-person freight broker.' },
  { n: 92, suffix: '%', label: 'tickets answered by the bot', client: 'Northfield Dental Group', text: 'Booking and insurance questions across three clinics, handed over when unsure.' },
  { n: 4.1, suffix: ' wks', decimals: 1, label: 'to full payback', client: 'Kiln & Co Ceramics', text: 'Order, inventory and CRM sync between Shopify, Airtable and HubSpot.' },
  { n: 61, suffix: '%', label: 'faster first reply', client: 'Ridgeway Property Mgmt', text: 'Tenant inbox triage with urgent repairs escalated within a minute.' },
];

export type PlanKey = 'starter' | 'growth';
export const PLANS: { key: PlanKey; name: string; tag: string; price: number; setup: number; lead: string; items: string[]; cta: string; popular?: boolean }[] = [
  { key: 'starter', name: 'Starter Automation', tag: 'For small teams beginning their journey', price: 499, setup: 1500, lead: 'What’s included:', items: ['Workflow setup (1 to 3 systems)', 'Basic AI chatbot', 'CRM integration', 'Email support'], cta: 'Get Starter Package' },
  { key: 'growth', name: 'Growth Automation', tag: 'For scaling businesses', price: 1199, setup: 3000, lead: 'Everything in Starter, plus:', items: ['Advanced workflow automation', 'Multi-channel AI chatbot', 'Invoice and inbox automation', 'Dashboard and monthly reporting'], cta: 'Get Growth Package', popular: true },
];

export const FAQ = [
  { q: 'How long until the first workflow is live?', a: 'Most small companies have their first workflow running in two to three weeks. The audit and design take about a week; the build and testing on your real data take the rest.' },
  { q: 'Do we need to replace our current software?', a: 'No. We connect to what you already use: Gmail, Outlook, QuickBooks, Xero, HubSpot, Pipedrive, Shopify, Slack and about 300 other tools. Nothing is migrated.' },
  { q: 'What happens when the AI is not sure?', a: 'It stops and asks. Anything below the confidence threshold you set goes to a named person with the context attached, and every decision is logged so you can audit it.' },
  { q: 'Is our data safe?', a: 'Your data stays in your accounts. We use encrypted connections, least-privilege access, and models that do not train on your content. A data processing agreement is included in every plan.' },
  { q: 'Can we cancel?', a: 'Yes. Plans run month to month, or yearly with 10% off. If you leave, you keep the workflows and a full handover document. The setup fee is a one-off.' },
  { q: 'What if something breaks?', a: 'We monitor every run. Failed runs raise an alert, and we fix breakages within one business day on Starter and within four hours on Growth.' },
];

export const SLOTS = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];
export const TOPICS = ['Inbox triage', 'Invoice processing', 'CRM sync', 'Support chatbot', 'Not sure yet'];
```

### `src/footer.tsx`

```tsx
'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from './data';

const COLS: { h: string; l: [string, string][] }[] = [
  { h: 'Product', l: [['Workflows', '#workflows'], ['Process', '#process'], ['Results', '#results'], ['ROI', '#roi'], ['Pricing', '#pricing']] },
  { h: 'Company', l: [['About', '#'], ['Careers', '#'], ['Contact', `mailto:${BRAND.email}`]] },
  { h: 'Resources', l: [['FAQ', '#faq'], ['Case studies', '#results'], ['Docs', '#']] },
  { h: 'Legal', l: [['Terms of use', '#'], ['Privacy policy', '#'], ['Cookie policy', '#'], ['Imprint', '#']] },
];

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const SOCIAL: { n: string; svg: React.ReactNode }[] = [
  { n: 'LinkedIn', svg: <g {...S}><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v1.5A6 6 0 0 1 16 8z" /></g> },
  { n: 'X', svg: <g {...S}><path d="M4 4l11.7 16H20L8.3 4z" /><path d="M4 20l6.8-6.8M13.2 10.8L20 4" /></g> },
  { n: 'Instagram', svg: <g {...S}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></g> },
  { n: 'YouTube', svg: <g {...S}><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5z" /></g> },
  { n: 'GitHub', svg: <g {...S}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></g> },
];

export function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="au-foot">
      <div className="au-foot-top">
        <div className="au-foot-brand">
          <a href="#top" className="au-logo">{BRAND.name}</a>
          <p>AI workflows that take the repetitive work off small teams.</p>
          <form className="au-news" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
            <input type="email" required placeholder={done ? 'Thanks, you are on the list.' : 'Get the monthly automation memo'} aria-label="Email address" disabled={done} />
            <button type="submit" aria-label="Subscribe" disabled={done}><ArrowRight size={16} strokeWidth={1.8} /></button>
          </form>
          <div className="au-soc">
            {SOCIAL.map((s) => <a key={s.n} href="#" aria-label={s.n}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">{s.svg}</svg></a>)}
          </div>
        </div>
        <nav className="au-foot-cols" aria-label="Footer">
          {COLS.map((c) => (
            <div key={c.h}>
              <h4>{c.h}</h4>
              <ul>{c.l.map(([t, href]) => <li key={t}><a href={href}>{t}</a></li>)}</ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="au-foot-bot">
        <p>© 2026 AUTOM Systems Inc.</p>
        <p>Made in San Francisco, {BRAND.address.split(',')[0]}</p>
        <p className="au-stat"><i />All systems operational</p>
      </div>
    </footer>
  );
}
```

### `src/hero.tsx`

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
/** Smooth 2D value noise, 0..1. */
function vnoise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = fade(x - xi), yf = fade(y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
}
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const HERO_CLEAR = '.au-hero-copy > *, .au-hero-stats, .au-logos';

/** Halftone dot field. Hero: two lobes either side of the headline. Section variant: soft clouds bleeding in from one edge, cleared behind text and cards. */
export function DotField({ side = 'both', at = [0.3, 0.7], opacity, clear = HERO_CLEAR, box = false, className = '' }: {
  side?: 'both' | 'left' | 'right'; at?: number[]; opacity?: number; clear?: string; box?: boolean; className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const atKey = at.join(',');
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sec = side !== 'both';
    let w = 0, h = 0, pitch = 7, raf = 0, vis = false, tm = 0;
    let holes: number[][] = [];
    const resize = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height; pitch = sec ? (w < 700 ? 8 : 8) : w < 700 ? 6 : 7;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const pr = cv.parentElement as HTMLElement;
      const k = w < 700 ? 0.8 : 1.3;
      holes = Array.from(pr.querySelectorAll(clear)).map((el) => {
        const b = el.getBoundingClientRect();
        if (box) return [b.left - r.left, b.top - r.top, b.right - r.left, b.bottom - r.top];
        const isUl = el.tagName === 'UL';
        const pad = w < 700 ? (isUl ? 14 : 4) : 22;
        const band = (el as HTMLElement).classList.contains('au-logos');
        return [(b.left + b.right) / 2 - r.left, (b.top + b.bottom) / 2 - r.top, band ? w * 2 : (b.width / 2 + pad) * (isUl && w < 700 ? 1.2 : k), band ? b.height / 2 + 14 : (b.height / 2 + pad) * (isUl ? 1.15 : k)];
      });
      if (!vis || reduce) draw(7000);
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#111';
      const T = (t / 28000) * Math.PI * 2; // seamless 28s loop
      const cT = Math.cos(T), sT = Math.sin(T), c2 = Math.cos(T * 2), s2 = Math.sin(T * 2);
      const S = Math.max(520, Math.min(w * 0.45, h * 1.2));
      const R = w;
      const lobes = sec
        ? at.map((a, n) => ({ x: (side === 'left' ? -w * 0.02 : w * 1.02) + (n % 2 ? cT : sT) * 36, y: h * a + (n % 2 ? sT : cT) * 30, rx: Math.min(w * 0.3, 520), ry: Math.min(h * 0.22, 340), ph: n * 2.2 + (side === 'left' ? 0 : 1.4) }))
        : [
          { x: w * 0.1 + sT * 40, y: h * 0.66 + cT * 26, rx: R * 0.26, ry: h * 0.25, ph: 0 },
          { x: w * 0.9 + cT * 36, y: h * 0.62 + sT * 30, rx: R * 0.25, ry: h * 0.24, ph: 3.1 },
        ];
      const cols = Math.ceil(w / pitch), rows = Math.ceil(h / pitch);
      for (let j = 0; j < rows; j++) {
        const py = j * pitch + pitch / 2;
        for (let i = 0; i < cols; i++) {
          const px = i * pitch + pitch / 2;
          let d = 0;
          for (const l of lobes) {
            const life = 0.72 + 0.28 * Math.sin(T * 2 + l.ph);
            const dx = (px - l.x) / l.rx, dy = (py - l.y) / l.ry;
            d = Math.max(d, Math.exp(-(dx * dx + dy * dy) * 1.6) * life);
          }
          if (d < 0.02) continue;
          const u = px / S, v = py / S;
          const wx = vnoise(u * 1.3 + cT * 0.9, v * 1.3 + sT * 0.9) - 0.5;
          const wy = vnoise(u * 1.3 + 7 + s2 * 0.7, v * 1.3 + 3 + c2 * 0.7) - 0.5;
          const n = 0.55 * vnoise(u * 2 + wx * 1.6 + cT * 0.6, v * 2 + wy * 1.6 + sT * 0.6)
                  + 0.3 * vnoise(u * 4.3 + wx * 2 + 11 + s2 * 0.5, v * 4.3 + wy * 2 + 5 + c2 * 0.5)
                  + 0.15 * vnoise(u * 9 + 21 + cT, v * 9 + 9 + sT);
          let m = smooth(0.18, 0.95, d * (0.35 + 1.15 * n) + (n - 0.5) * 0.18);
          if (m <= 0.015) continue;
          for (const q of holes) {
            if (box) {
              const hx = (q[2] - q[0]) / 2, hy = (q[3] - q[1]) / 2, rr = Math.min(48, hx, hy);
              const ax = Math.max(Math.abs(px - (q[0] + q[2]) / 2) - (hx - rr), 0), ay = Math.max(Math.abs(py - (q[1] + q[3]) / 2) - (hy - rr), 0);
              m *= smooth(0, 110, Math.hypot(ax, ay) - rr + 18);
            } else {
              const nd = Math.hypot((px - q[0]) / q[2], (py - q[1]) / q[3]);
              m *= smooth(1, 1.45, nd);
            }
          }
          if (m <= 0.015) continue;
          ctx.beginPath();
          ctx.arc(px, py, Math.pow(m, 0.9) * pitch * 0.5 + 0.25, 0, 6.2832);
          ctx.fill();
        }
      }
    };
    const loop = (t: number) => { if (vis) draw(t); raf = requestAnimationFrame(loop); };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    tm = window.setTimeout(resize, 900);
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && reduce) draw(7000); });
    io.observe(cv);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); clearTimeout(tm); ro.disconnect(); io.disconnect(); };
  }, [side, atKey, clear, box]);
  return <canvas ref={ref} className={`au-dots ${className}`} style={opacity != null ? { opacity } : undefined} aria-hidden="true" />;
}

/** Stat that counts up from 0 on load (ease-out, tabular numerals); reduced motion shows the final value. */
export function HeroStat({ to, label, go = true }: { to: number; label: string; go?: boolean }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!go) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return; }
    setV(0);
    let raf = 0;
    const t0 = performance.now() + 150;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1200));
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, go]);
  return <li><b style={{ fontVariantNumeric: 'tabular-nums' }}>{v.toLocaleString('en-US')}</b><span>{label}</span></li>;
}
```

### `src/hook.tsx`

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Cloud } from './parts';

/** Big statement band before the footer. */
export function Hook({ onBook }: { onBook: () => void }) {
  return (
    <section id="hook" className="au-sheet au-hook">
      <Cloud side="right" at={[0.5]} />
      <h2 className="au-hook-h"><span>Your team should do</span><br />the work only humans can do.</h2>
      <a href="#book" className="au-btn au-btn-grey" onClick={onBook}>Book a free consultation <ArrowRight size={14} /></a>
    </section>
  );
}

/** Hook A: short statement with a text link to the process. */
export function HookA() {
  return (
    <section id="hook-a" className="au-sheet au-hook au-hook-a">
      <Cloud side="left" at={[0.5]} />
      <h2 className="au-hook-h"><span>Every repetitive task</span><br />is a bug in your week.</h2>
      <a href="#process" className="au-hook-link">See how it works <ArrowDown size={16} strokeWidth={1.7} /></a>
    </section>
  );
}

/** Hook B: two lines that slide sideways in opposite directions as you scroll. */
export function HookB() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = sec.current;
    if (!el) return;
    const rows = Array.from(el.querySelectorAll<HTMLElement>('.au-sl'));
    let raf = 0;
    const upd = () => {
      raf = 0;
      const vh = window.innerHeight, r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const A = (window.innerWidth < 700 ? 6 : 15) * window.innerWidth / 100;
      rows.forEach((row, i) => { row.style.transform = `translate3d(${((0.5 - p) * 2 * A * (i ? -1 : 1)).toFixed(1)}px,0,0)`; });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return (
    <section ref={sec} id="hook-b" className="au-sheet au-hook au-hook-b">
      <h2 className="au-hook-h au-hook-slide">
        <span className="au-sl is-a">Software doesn’t get tired.</span>
        <span className="au-sl is-b">Your team shouldn’t either.</span>
      </h2>
    </section>
  );
}
```

### `src/loader.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';

/** One-time intro: AUTOM wordmark, thin progress bar and a tabular counter. Skipped for reduced motion, repeat visits (per session) and ?noloader. Never blocks longer than 2s. */
export function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let skip = false;
    try {
      skip = window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('au-intro') === '1' || /noloader/.test(location.search);
    } catch { /* storage unavailable */ }
    if (skip) { setGone(true); onDone(); return; }
    document.documentElement.style.overflow = 'hidden';
    const T = 1500, t0 = performance.now();
    let raf = 0;
    const finish = () => {
      try { sessionStorage.setItem('au-intro', '1'); } catch { /* ignore */ }
      document.documentElement.style.overflow = '';
      setOut(true);
      onDone();
      setTimeout(() => setGone(true), 800);
    };
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / T);
      setPct(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(finish, 150);
    };
    raf = requestAnimationFrame(tick);
    const hard = setTimeout(() => { cancelAnimationFrame(raf); setPct(100); finish(); }, 2000);
    return () => { cancelAnimationFrame(raf); clearTimeout(hard); document.documentElement.style.overflow = ''; };
  }, [onDone]);
  if (gone) return null;
  return (
    <div className={`au-loader ${out ? 'is-out' : ''}`} role="status" aria-label="Loading">
      <div className="au-loader-dots" aria-hidden="true" />
      <div className="au-loader-box">
        <span className="au-loader-logo">AUTOM</span>
        <span className="au-loader-bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></span>
        <span className="au-loader-n">{pct}</span>
      </div>
    </div>
  );
}
```

### `src/parts.tsx`

```tsx
'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { DotField } from './hero';

export const SEC_CLEAR = '.au-count, .au-h2, .au-sub, .au-card, .au-tray, .au-ps.is-card, .au-pst, .au-psn, .au-plan, .au-iri, .au-q, .au-calc, .au-toggle, .au-faq, .au-rs-cap, .au-rc, .au-cs4 li, .au-hook-h, .au-hook .au-btn';
export const Cloud = ({ side, at }: { side: 'left' | 'right'; at?: number[] }) => <DotField side={side} at={at} clear={SEC_CLEAR} box className="au-dots-sec" />;

/** Image that falls back to a neutral grey block while the file is missing. */
export function Img({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`au-img ${className}`} role="img" aria-label={alt}>
      {ok && <img src={src} alt="" loading="lazy" onLoad={(e) => e.currentTarget.classList.add('is-in')} onError={() => setOk(false)} />}
    </div>
  );
}

/** One big white sheet with the tiny counter, centred heading and sub. */
export function Sheet({ id, n, label, title, sub, cloud, children }: { id?: string; n: string; label: string; title: string; sub?: string; cloud?: 'left' | 'right'; children: ReactNode }) {
  return (
    <section id={id} className="au-sheet">
      {cloud && <Cloud side={cloud} />}
      <p className="au-count">{n} <i /> {label}</p>
      <h2 className="au-h2">{title}</h2>
      {sub && <p className="au-sub">{sub}</p>}
      {children}
    </section>
  );
}

/** Counts up once when scrolled into view. */
export function CountUp({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return; }
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1200);
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

export const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const MARKS: { name: string; cls?: string; mark: 'c' | 's' | 't' | 'b' | 'h' | 'd' }[] = [
  { name: 'Harbor & Vine', mark: 'c' }, { name: 'NORTHFIELD', cls: 'is-u', mark: 's' }, { name: 'Kiln & Co', cls: 'is-l', mark: 't' },
  { name: 'Ridgeway', mark: 'b' }, { name: 'Brightpath', cls: 'is-l', mark: 'h' }, { name: 'LUMEN FREIGHT', cls: 'is-u', mark: 'd' },
  { name: 'Oakline', mark: 'c' }, { name: 'Tallow & Rye', cls: 'is-l', mark: 's' }, { name: 'Fernwood', mark: 't' },
  { name: 'QUILL LEGAL', cls: 'is-u', mark: 'b' }, { name: 'Marlow Dental', cls: 'is-l', mark: 'h' }, { name: 'Copperfield', mark: 'd' },
];
const Mk = ({ k }: { k: string }) => (
  <svg viewBox="0 0 22 22" aria-hidden="true">
    {k === 'c' && <circle cx="11" cy="11" r="9" />}
    {k === 's' && <rect x="3" y="3" width="16" height="16" rx="3" />}
    {k === 't' && <path d="M11 2 20 19H2z" />}
    {k === 'b' && <path d="M3 3h9a8 8 0 0 1 0 16H3z" />}
    {k === 'h' && <path d="M11 2l8 4.5v9L11 20l-8-4.5v-9z" />}
    {k === 'd' && <path d="M11 1l10 10-10 10L1 11z" />}
  </svg>
);

/** Infinite, slow logo marquee of fictional client wordmarks. */
export function LogoMarquee() {
  const list = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {MARKS.map((m) => <li key={m.name} className={m.cls}><Mk k={m.mark} />{m.name}</li>)}
    </ul>
  );
  return (
    <div className="au-logos" aria-label="Trusted by small teams">
      <div className="au-logos-track">{list()}{list(true)}</div>
    </div>
  );
}
```

### `src/pricing.tsx`

```tsx
'use client';

import { useState } from 'react';
import { Check, ArrowRight, Phone } from 'lucide-react';
import { PLANS, SLOTS, TOPICS } from './data';
import { Img } from './parts';

function Price({ v }: { v: number }) {
  const [i, d] = v.toFixed(2).split('.');
  return <p className="au-price"><b>${Number(i).toLocaleString('en-US')}</b><em>.{d}</em><span>/Month</span></p>;
}

export function Pricing({ onPick }: { onPick: (t: string) => void }) {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="au-toggle">
        <span className={yearly ? '' : 'is-on'}>Monthly</span>
        <button type="button" role="switch" aria-checked={yearly} aria-label="Bill annually" className={yearly ? 'is-on' : ''} onClick={() => setYearly(!yearly)}><i /></button>
        <span className={yearly ? 'is-on' : ''}>Annually (save 10%)</span>
      </div>
      <div className="au-tray au-plans">
        {PLANS.map((p) => (
          <article key={p.key} className={`au-card au-plan ${p.popular ? 'is-pop' : 'is-grey'}`}>
            <div className="au-plan-top">
              <span className={`au-tile ${p.popular ? 'is-iri' : ''}`}><i /></span>
              {p.popular && <span className="au-pop">Most Popular</span>}
            </div>
            <h3>{p.name}</h3>
            <p className="au-tag">{p.tag}</p>
            <Price v={yearly ? p.price * 0.9 : p.price} />
            <p className="au-bill">{yearly ? `Billed ${'$' + Math.round(p.price * 0.9 * 12).toLocaleString('en-US')} per year` : 'Billed monthly, cancel any time'} · setup ${p.setup.toLocaleString('en-US')}</p>
            <hr />
            <p className="au-lead">{p.lead}</p>
            <ul>{p.items.map((t) => <li key={t}><Check size={13} strokeWidth={2} />{t}</li>)}</ul>
            <a href="#book" className="au-btn is-block" onClick={() => onPick(p.key === 'starter' ? 'Inbox triage' : 'Not sure yet')}>{p.cta}</a>
          </article>
        ))}
      </div>
    </>
  );
}

export function Consult({ open, setOpen, topic, setTopic }: { open: boolean; setOpen: (b: boolean) => void; topic: string; setTopic: (t: string) => void }) {
  const [slot, setSlot] = useState(SLOTS[1]);
  const [done, setDone] = useState<null | { name: string; email: string; day: string }>(null);
  const [err, setErr] = useState('');
  const days = ['Mon, Nov 2', 'Tue, Nov 3', 'Wed, Nov 4', 'Thu, Nov 5', 'Fri, Nov 6'];
  const [day, setDay] = useState(days[1]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    const email = String(f.get('email') || '').trim();
    if (!name) return setErr('Please add your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Please enter a valid work email.');
    setErr('');
    setDone({ name, email, day });
  }

  return (
    <div id="book" className="au-iri">
      <div className="au-iri-head">
        <span className="au-avatar"><Img src="/images/autom/consultant.jpg" alt="Maya Okafor, automation lead" /></span>
        <span className="au-phone"><Phone size={18} strokeWidth={1.6} /></span>
      </div>
      <h3>Not sure which plan is right for you?</h3>
      <p>Book a free 30-minute AI strategy session with Maya Okafor, our automation lead.</p>
      {!open && <button type="button" className="au-btn" onClick={() => setOpen(true)}>Book a Free Consultation <ArrowRight size={14} className="au-arr" /></button>}
      {open && !done && (
        <form className="au-form" onSubmit={submit} noValidate>
          <div className="au-fields">
            <label>Name<input name="name" autoComplete="name" placeholder="Jane Cooper" /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" placeholder="jane@company.com" /></label>
            <label>Company<input name="company" autoComplete="organization" placeholder="Company name" /></label>
            <label>What to automate
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
          </div>
          <div className="au-pick" role="group" aria-label="Day">{days.map((d) => <button key={d} type="button" className={d === day ? 'is-on' : ''} onClick={() => setDay(d)}>{d}</button>)}</div>
          <div className="au-pick" role="group" aria-label="Time">{SLOTS.map((s) => <button key={s} type="button" className={s === slot ? 'is-on' : ''} onClick={() => setSlot(s)}>{s}</button>)}</div>
          {err && <p className="au-err" role="alert">{err}</p>}
          <button type="submit" className="au-btn">Confirm {day}, {slot}</button>
        </form>
      )}
      {done && (
        <div className="au-done" role="status">
          <b>You are booked, {done.name.split(' ')[0]}.</b>
          <span>{done.day} at {slot} (Pacific). A calendar invite and a short prep note are on their way to {done.email}.</span>
          <button type="button" className="au-link" onClick={() => { setDone(null); setOpen(false); }}>Close</button>
        </div>
      )}
    </div>
  );
}
```

### `src/process.tsx`

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STEPS } from './data';
import { Cloud } from './parts';

const LINES: string[][] = [
  ['Audit', 'the hours', 'that leak'],
  ['Design', 'the one-page', 'plan'],
  ['Build', 'and test on', 'your data'],
  ['Run', 'and monitor', 'every day'],
];

function Step({ i }: { i: number }) {
  const s = STEPS[i];
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const card = i % 2 === 0;
  const [l1, l2, l3] = LINES[i];
  const text = (
    <div className="au-pst">
      <p className="au-eyebrow">0{i + 1} · {s.time}</p>
      <h3>
        <span className="au-pl">{l1}</span>
        <span className="au-pl">{l2}</span>
        <span className="au-pl">{l3}</span>
      </h3>
      <p>{s.text}</p>
      <span className="au-parr" aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.7} /></span>
    </div>
  );
  const num = <div className="au-psn" aria-hidden="true"><span>{s.n}</span></div>;
  return (
    <article ref={ref} className={`au-ps ${card ? 'is-card' : 'is-open'} ${on ? 'is-in' : ''}`}>
      {card ? <>{num}{text}</> : <>{text}{num}</>}
      <span className="au-sr">Step {s.n}: {s.title}</span>
    </article>
  );
}

export function Process() {
  return (
    <section id="process" className="au-sheet au-prsec">
      <Cloud side="right" at={[0.28, 0.78]} />
      <p className="au-count">003 <i /> HOW IT WORKS</p>
      <h2 className="au-h2">From first call to first run in three weeks</h2>
      <p className="au-sub">Four steps, one point of contact, and a fixed price before we build anything.</p>
      <div className="au-pslist">{STEPS.map((_, i) => <Step key={i} i={i} />)}</div>
    </section>
  );
}
```

### `src/results.tsx`

```tsx
'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASES } from './data';
import { Cloud, CountUp } from './parts';

const BARS = [
  { label: 'AUTOM', v: 98.4, win: true },
  { label: 'Manual team', v: 94.1 },
  { label: 'Generic chatbot', v: 81.7 },
  { label: 'No-code zaps', v: 72.3 },
];
// fill height in % of card, exaggerated so the gaps read clearly
const fillOf = (v: number) => 10 + ((v - 55) / 45) * 72;

const wave = (period: number, amp: number, ph: number) => {
  let d = `M0 ${20 - amp * Math.sin(ph)}`;
  for (let x = 10; x <= 800; x += 10) d += ` L${x} ${(20 - amp * Math.sin((x / period) * Math.PI * 2 + ph)).toFixed(2)}`;
  return d + ' L800 40 L0 40 Z';
};
const W_BACK = wave(400 / 3, 7, 1.2), W_FRONT = wave(200, 8.5, 0);
const Go = () => <span className="au-go" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.7} /></span>;

export function Results() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="results" className="au-sheet">
      <Cloud side="left" />
      <p className="au-count">004 <i /> RESULTS</p>
      <h2 className="au-h2">Numbers our clients can check</h2>
      <p className="au-sub">Measured over the first 90 days of production, from the client’s own logs.</p>

      <div ref={ref} className={`au-rs ${on ? 'is-in' : ''}`}>
        <p className="au-rs-cap">Accuracy across identical invoice and inbox tasks, first 90 days</p>
        <div className="au-rs-grid">
          {BARS.map((b, i) => (
            <article key={b.label} className={`au-rc ${b.win ? 'is-win' : ''}`} style={{ '--h': `${fillOf(b.v)}%`, '--d': `${i * 0.12}s` } as CSSProperties}>
              {b.win ? <span className="au-rc-l">{b.label}</span> : (
                <div className="au-rc-fill">
                  <svg className="au-rc-wave is-b" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true"><path d={W_BACK} /></svg>
                  <svg className="au-rc-wave is-f" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true"><path d={W_FRONT} /></svg>
                  <span className="au-rc-l">{b.label}</span>
                </div>
              )}
              <b className="au-rc-v"><CountUp to={b.v} decimals={1} suffix="%" /></b>
              <Go />
            </article>
          ))}
        </div>
      </div>

      <ul className="au-cs4">
        {CASES.map((c) => (
          <li key={c.client}>
            <p className="au-cs4-n"><CountUp to={c.n} decimals={c.decimals} suffix={c.suffix} /></p>
            <p className="au-cs4-l">{c.label}</p>
            <h3>{c.client}</h3>
            <p>{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

### `src/reveal.tsx`

```tsx
'use client';

import { useEffect } from 'react';

/** Selectors revealed on scroll. Children of a group get a stagger index. Tagging happens in JS, so without JS everything stays visible. */
const GROUPS: { sel: string; mode?: 'scale' }[] = [
  { sel: '.au-sheet > .au-count' }, { sel: '.au-sheet > .au-sub' },
  { sel: '.au-wfd' }, { sel: '.au-wf4 > li' },
  { sel: '.au-ps.is-card', mode: 'scale' },
  { sel: '.au-rs-cap' }, { sel: '.au-rc', mode: 'scale' }, { sel: '.au-cs4 > li' },
  { sel: '.au-calc > .au-card' },
  { sel: '.au-toggle' }, { sel: '.au-plan', mode: 'scale' }, { sel: '.au-iri' },
  { sel: '.au-q' },
  { sel: '.au-hook .au-btn' }, { sel: '.au-hook-link' },
  { sel: '.au-foot-brand' }, { sel: '.au-foot-cols > div' }, { sel: '.au-foot-bot' },
];
const HEADS = '.au-sheet > .au-h2, .au-hook-h';

function splitWords(el: HTMLElement) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((ch) => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (ch.textContent || '').split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) frag.appendChild(document.createTextNode(' '));
          else {
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.className = 'wi'; i.textContent = tok;
            w.appendChild(i); frag.appendChild(w);
          }
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1 && (ch as HTMLElement).tagName !== 'BR') walk(ch);
    });
  };
  el.setAttribute('aria-label', el.textContent || '');
  walk(el);
}
function lineDelays(el: HTMLElement) {
  const words = Array.from(el.querySelectorAll<HTMLElement>('.w'));
  let line = -1, top = -999, n = 0;
  words.forEach((w) => {
    const t = Math.round(w.offsetTop / 6);
    if (t !== top) { top = t; line++; n = 0; }
    w.style.setProperty('--wd', `${line * 110 + n * 28}ms`);
    n++;
  });
}

export function RevealFX() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.querySelector('main.au');
    if (!root) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).setAttribute('data-in', '1'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });

    GROUPS.forEach(({ sel, mode }) => {
      root.querySelectorAll<HTMLElement>(sel).forEach((el, i) => {
        if (el.closest('.au-hero')) return;
        const sib = el.parentElement ? Array.from(el.parentElement.querySelectorAll(`:scope > ${sel.split(' ').pop()}`)) : [];
        el.style.setProperty('--ri', String(Math.max(0, sib.indexOf(el))));
        if (!el.hasAttribute('data-r')) el.setAttribute('data-r', mode || '1');
        if (!el.hasAttribute('data-in')) io.observe(el);
      });
    });
    const heads = Array.from(root.querySelectorAll<HTMLElement>(HEADS));
    heads.forEach((h) => { splitWords(h); lineDelays(h); h.setAttribute('data-rh', '1'); if (!h.hasAttribute('data-in')) io.observe(h); });
    let rt = 0;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => heads.forEach(lineDelays), 150); };
    window.addEventListener('resize', onResize);

    // gentle parallax on the big process numerals (about 10% slower than scroll)
    const nums = Array.from(root.querySelectorAll<HTMLElement>('.au-psn'));
    let raf = 0;
    const par = () => {
      raf = 0;
      const vh = window.innerHeight;
      nums.forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const c = r.top + r.height / 2 - vh / 2;
        n.style.transform = `translate3d(0,${(c * 0.1).toFixed(1)}px,0)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(par); };
    par();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); clearTimeout(rt); cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); window.removeEventListener('scroll', onScroll); };
  }, []);
  return null;
}
```

### `src/scrollui.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Thin dark-grey scroll progress bar at the very top, plus a round back-to-top button with a progress ring that appears once the footer is in view. */
export function ScrollUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      const foot = document.querySelector('footer');
      setShow(foot ? foot.getBoundingClientRect().top < window.innerHeight : max > 0 && window.scrollY >= max - 4);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const C = 2 * Math.PI * 26;
  return (
    <>
      <div className="au-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`au-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#d4d4d8" strokeWidth="2" />
          <circle cx="30" cy="30" r="26" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 30 30)" />
        </svg>
        <span><ArrowUp size={18} strokeWidth={1.8} /></span>
      </button>
    </>
  );
}
```

### `src/tokens.ts`

```ts
import raw from '@pastetaste/autom/tokens.json';
import { compile } from '@pastetaste/dtcg';

/**
 * AUTOM's design tokens, compiled from tokens.json at build time. Edit tokens.json to re-brand.
 * The page applies `cssVars` as an inline style on its root element; .au in the CSS reads them
 * with the original value as fallback, so nothing changes if a token is deleted.
 */
const compiled = compile(raw as Record<string, unknown>, 'au');

/** CSS custom properties (--au-color-…, --au-font-…), applied on the page root. */
export const cssVars = compiled.cssVars;
```

### `src/workflows.tsx`

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { WORKFLOWS } from './data';

type K = 'mail' | 'doc' | 'sheet' | 'chat' | 'cloud' | 'cal' | 'user' | 'folder';
const GL: Record<K, React.ReactNode> = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></>,
  doc: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  sheet: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M4 15h16M10 4v16" /></>,
  chat: <path d="M4 5h16v11H10l-4 4v-4H4z" />,
  cloud: <path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17 18z" />,
  cal: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  folder: <path d="M3 7h6l2 2h10v10H3z" />,
};
const JOBS: { label: string; icons: K[] }[] = [
  { label: 'Inbox triage', icons: ['mail', 'cal', 'chat'] },
  { label: 'Invoice processing', icons: ['doc', 'sheet', 'cloud', 'folder'] },
  { label: 'CRM sync', icons: ['user', 'sheet', 'cloud'] },
  { label: 'Support chat', icons: ['chat', 'mail', 'doc'] },
];
const Glyph = ({ k, x, y, s = 0.75 }: { k: K; x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#9a9a9f" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{GL[k]}</g>
);

const BARS = [40, 62, 50, 84, 70, 102, 92, 120];
function Dash({ m = false }: { m?: boolean }) {
  const f = m ? 1.15 : 1;
  return (
    <g>
      <rect width="420" height="340" rx="16" fill="#fff" stroke="#e2e2e5" />
      {[24, 38, 52].map((x) => <circle key={x} cx={x} cy="20" r="4" fill="#d4d4d8" />)}
      <text x="210" y="24" textAnchor="middle" fontSize={12 * f} fill="#8a8a8e">Your team</text>
      <rect x="20" y="52" width="250" height="170" rx="10" fill="#fafafa" stroke="#ececee" />
      <text x="36" y="76" fontSize={11 * f} fill="#8a8a8e">Hours saved per week</text>
      {BARS.map((h, i) => <rect key={i} className="au-bar" style={{ transitionDelay: `${0.5 + i * 0.07}s` }} x={40 + i * 28.5} y={205 - h} width="18" height={h} rx="4" fill={i === 7 ? '#3a3a3d' : '#d2d2d6'} />)}
      <rect x="282" y="52" width="118" height="170" rx="10" fill="#fafafa" stroke="#ececee" />
      <g transform="translate(341 134) rotate(-90)">
        <circle r="36" fill="none" stroke="#e6e6e8" strokeWidth="14" />
        <circle className="au-arc" r="36" fill="none" stroke="#3a3a3d" strokeWidth="14" />
      </g>
      <text x="341" y="139" textAnchor="middle" fontSize={15 * f} fontWeight="500" fill="#111">72%</text>
      <text x="341" y="204" textAnchor="middle" fontSize={11 * f} fill="#8a8a8e">Automated</text>
      {[['1,284', 'Emails triaged'], ['317', 'Invoices posted'], ['412 h', 'Hours returned']].map(([n, l], i) => (
        <g key={l} transform={`translate(${20 + i * 130} 236)`}>
          <rect width="120" height="84" rx="10" fill="#fafafa" stroke="#ececee" />
          <text x="14" y="38" fontSize={21 * f} fontWeight="500" fill="#111" letterSpacing="-0.5">{n}</text>
          <text x="14" y="58" fontSize={10.5 * f} fill="#8a8a8e">{l}</text>
          <rect x="14" y="68" width={30 + i * 14} height="4" rx="2" fill="#d2d2d6" />
        </g>
      ))}
    </g>
  );
}
const Mark = () => (
  <g transform="translate(0 3)" fill="none" stroke="#3a3a3d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="-18" y="-9" width="36" height="28" rx="10" />
    <path d="M0 -9V-19" />
    <circle cx="0" cy="-22" r="2.8" fill="#3a3a3d" />
    <path d="M-23 2v9M23 2v9" />
    <path d="M-7 6v.1M7 6v.1" strokeWidth="5.4" />
    <path d="M-6 13q6 4 12 0" strokeWidth="2.6" />
  </g>
);

function Dots({ ids, dur = 3.4 }: { ids: string[]; dur?: number }) {
  return <>{ids.map((id, i) => (
    <circle key={id} r="3" fill="#3a3a3d">
      <animateMotion dur={`${dur}s`} begin={`${i * 0.55}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href={`#${id}`} /></animateMotion>
    </circle>
  ))}</>;
}

export function Workflows() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduce(r);
    const el = ref.current;
    if (!el) return;
    if (r) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dy = [80, 180, 280, 380];
  const dPaths = dy.map((y) => `M345 ${y} C 430 ${y}, 430 230, 500 230`);
  const my = [30, 92, 154, 216];
  const lane = [352, 340, 328, 316];
  const mPaths = my.map((y, i) => `M300 ${y} H${lane[i] - 14} Q${lane[i]} ${y} ${lane[i]} ${y + 14} V282 C ${lane[i]} 318, 180 308, 180 340`);

  const lines = (paths: string[], pre: string, extra: string[]) => (
    <>
      <mask id={`${pre}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="800">
        {[...paths, ...extra].map((d, i) => <path key={i} className="au-draw" style={{ transitionDelay: `${i * 0.12}s` }} d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth="8" />)}
      </mask>
      <g mask={`url(#${pre}-m)`} fill="none" stroke="#b9b9bf" strokeWidth="1.3" strokeDasharray="3 5" strokeLinecap="round">
        {[...paths, ...extra].map((d, i) => <path key={i} id={`${pre}-p${i}`} d={d} />)}
      </g>
    </>
  );

  return (
    <section id="workflows" className="au-sheet au-wfsec">
      <p className="au-count">002 <i /> WORKFLOWS</p>
      <h2 className="au-h2">Four jobs your team should stop doing</h2>
      <p className="au-sub">The repetitive work that eats whole days. We automate it end to end and keep a human in the loop where it matters.</p>

      <div ref={ref} className={`au-wfd ${on ? 'is-in' : ''}`}>
        <svg className="au-wfd-d" viewBox="0 0 1200 460" role="img" aria-label="Your tools feed one AUTOM workflow engine, which reports to your team dashboard">
          {lines(dPaths, 'd', ['M630 230 H760'])}
          {JOBS.map((j, i) => (
            <g key={j.label}>
              <rect x="20" y={dy[i] - 26} width="140" height="52" rx="14" fill="#fff" stroke="#e2e2e5" />
              {j.icons.map((k, n) => <Glyph key={n} k={k} x={34 + n * 30} y={dy[i] - 9} />)}
              <text x="178" y={dy[i] + 5} fontSize="15" fontWeight="500" fill="#111">{j.label}</text>
            </g>
          ))}
          <rect x="500" y="150" width="130" height="160" rx="40" fill="#fff" stroke="#e2e2e5" />
          <g transform="translate(565 230)"><Mark /></g>
          <g transform="translate(760 60)"><Dash /></g>
          {!reduce && on && <Dots ids={['d-p0', 'd-p1', 'd-p2', 'd-p3', 'd-p4']} />}
        </svg>

        <svg className="au-wfd-m" viewBox="0 0 360 780" role="img" aria-label="Your tools feed one AUTOM workflow engine, which reports to your team dashboard">
          {lines(mPaths, 'm', ['M180 420 V470'])}
          {JOBS.map((j, i) => (
            <g key={j.label}>
              <rect x="0.5" y={my[i] - 26} width="299" height="52" rx="14" fill="#fff" stroke="#e2e2e5" />
              {j.icons.map((k, n) => <Glyph key={n} k={k} x={16 + n * 28} y={my[i] - 9} />)}
              <text x="140" y={my[i] + 5} fontSize="15" fontWeight="500" fill="#111">{j.label}</text>
            </g>
          ))}
          <rect x="140" y="340" width="80" height="80" rx="26" fill="#fff" stroke="#e2e2e5" />
          <g transform="translate(180 380) scale(.8)"><Mark /></g>
          <g transform="translate(0 470) scale(.857)"><Dash m /></g>
          {!reduce && on && <Dots ids={['m-p0', 'm-p1', 'm-p2', 'm-p3', 'm-p4']} dur={2.8} />}
        </svg>
      </div>

      <ul className="au-wf4">
        {WORKFLOWS.map((wf) => (
          <li key={wf.title}>
            <h3>{wf.title}</h3>
            <p>{wf.text}</p>
            <p className="au-wf4-s"><span>Typically saves</span><b>{wf.saves}</b></p>
          </li>
        ))}
      </ul>
    </section>
  );
}
```


---

# Part 2 · Calm variant (Möbius specimen), only when asked

Use this only when the person asks for a calmer, simpler or lighter version of Autom. It is the original reworked for Möbius rules (4-pt grid, less motion); section 11 lists what it drops.


## Autom taste — measured, grey, and proven by its own numbers (v1.0)

The site feels like a calm control room. White sheets, light grey trays with white cards, near-black type, one family. A field of dots drifts behind the first screen, four counters tick up under the headline, and further down a diagram draws the product's real path from input to result. Almost no colour: the data is the decoration.

**Fits:** automation, AI and IT agencies, accounting and bookkeeping firms, SaaS and fintech, logistics and operations companies  ·  **Also works for:** a clinic group that shows waiting times, a solar installer with live output, an energy or utility co-op  ·  **Not for:** food, hospitality, fashion, anything that sells by feeling or photography; any business with no real numbers to show

## 0. How this taste works with web-design
- Keeps from web-design: 0 (ask first), 1 (five decisions), 3 (anatomy), 3b base (nav, footer, basics, shape rules), 6 (imagery), 7b (grid + 4-pt spacing), 8 (motion rules + reduced motion), 9 (copy), 10 (never ship), 11 (check + ui-check).
- Replaces: 2 (direction = signal), 4 (type = this taste's fonts), 5 (colour = this taste's palette). Armin, 11 Dec 2026: a picked taste brings its own fonts and colours; without a picked taste everything stays Möbius.
- Fonts load only from this taste's `fonts/fonts.css` copied into the site. Never Google Fonts or any CDN.

## 1. The idea and the signature moment
**Idea:** the page proves the product with its own numbers, so the data is the look: a dot field and live counters up front, a flow diagram of the product's real path in the middle, measured bars and a calculator after it.

**Why signal, not quiet:** PasteTaste labels this template "quiet". Its quiet parts (white, hairlines, one font, tonal headline) stay. What makes it memorable is not quietness but measurement: counters, a diagram, bars, a calculator. In Möbius that is the signal direction (web-design 2), so it runs as signal: grid and hairlines visible, every big number real, a diagram specific to the product.

**Signature moment: the flow draws itself.** When the diagram section is 25 % in view, dotted lines draw from the inputs to the engine and on to the result panel (1500 ms, staggered 120 ms). Then small dots travel along the lines, the panel's bars rise and its ring fills. The nodes are the business's real inputs and outputs (for an accounting firm: Receipts, Bank feed, Payroll → Reconcile → Ledger). Everything else on the page is still.

## 2. Page anatomy (in this order)
| # | Section | What it does | Taste detail |
|---|---|---|---|
| 1 | Header | Wordmark, 4–6 links, one CTA | Fixed. Wordmark weight 600, tracking .14em, 17 px. Links 14 px muted. 1 px line under it appears after 8 px of scroll. Active link ink with a 2 px underline in `--t-accent` |
| 2 | Hero (001) | The promise and the live proof | Full screen (`100svh`) on white. Dot field behind, cleared around text. Headline in two tones, sub, two buttons (filled ink, outlined ink), then a hairline and four counters |
| 3 | Proof strip | Shows who or what the business works with | One static row of 4–6 real client names or real facts in muted 14 px type. No marquee, no invented logos. If nothing real exists, leave it out |
| 4 | Flow diagram (002) | Shows how the product works | Counter overline, centred h2 and sub, the SVG diagram (signature), then a four-column list with hairline dividers: title, text, "typically saves" figure |
| 5 | Statement band | One big sentence and a text link down | `min-height:68vh`, centred, two lines: first ink, second `--t-faint`. Use one band before the steps and one before the calculator, or only one |
| 6 | Steps (003) | A real sequence, 3–4 steps | Rows alternate: tray panel and open. Giant light numeral on one side, title, text and time ("Week 1") on the other. Numerals rise into view once |
| 7 | Results (004) | Evidence | Four tall bars (ours against alternatives), then four case figures in columns with counted-up numbers, client name and one line |
| 8 | Calculator (005) | Lets the visitor measure their own case | Tray with two cards: inputs (two sliders, plan switch, note) and output (big saving, five rows, button) |
| 9 | Pricing and booking (006) | Plans and the next step | Billing toggle (monthly / yearly, 10 % off), two plan cards (one on a tray grey), then a booking card with form, topic chips, day and time slots |
| 10 | FAQ (007) | Answers the objections | Tray of cards, one open at a time, plus icon turns 45° |
| 11 | Closing and footer | The action again, then contact | Closing sentence with the CTA. Footer on `--t-footer`: wordmark and tagline, newsletter field, social circles, four link columns, legal bar with a real status dot |

Section counters (`002 · WORKFLOWS`) are plain overlines, centred, 11 px, uppercase, tracking .06em, with a 4 px ink dot. Not pills, no border, no background.

## 3. Type
One family: **Geist** variable, loaded from `fonts/fonts.css`. No separate mono. Small labels are Geist uppercase with tabular figures, so there is no third face.
- **Display (h1):** weight 500, `clamp(2.25rem, 4.6vw, 4.125rem)`, line-height 1.04, tracking −0.04em, sentence case. Two tones: first line `--t-ink`, second `--t-faint` (white ground only).
- **h2:** weight 500, `clamp(2.125rem, 4.6vw, 4.125rem)`, line-height 1.04, tracking −0.035em, centred, max 900 px. Statement bands: `clamp(2.375rem, 5.6vw, 5.75rem)`, tracking −0.045em.
- **Card title:** 20 px weight 500, tracking −0.02em. Diagram and column titles 19 px.
- **Body:** sub lines 16 px, line-height 1.5, muted, max 640 px. Card text 14 px / 1.5. Fine print 12 px.
- **Numbers are the voice.** Always Geist, always `font-variant-numeric: tabular-nums`, weight 400–500, tracking −0.04em or tighter. Sizes: hero counters 22 px, case figures `clamp(2.5rem, 4vw, 3.5rem)`, bar values `clamp(2.5rem, 4.4vw, 4.125rem)`, calculator result `clamp(3rem, 5.4vw, 4.875rem)`, price 44 px. Giant step numerals: weight 300, `clamp(12rem, 25vw, 22.5rem)`, line-height .82, tracking −0.05em (phone `clamp(9.5rem, 44vw, 13.75rem)`).
- **Never set numbers or any text in dots**, in a dot-matrix, LED or pixel font, or as a canvas of dots. Dots are a background graphic only.
- Labels (counter overline, toggle labels): 11 px, uppercase, tracking .06em. Weights used: 400, 500, 600 (300 only for the giant numerals).
```css
:root{ --t-font-display:Geist,system-ui,sans-serif; --t-font-text:Geist,system-ui,sans-serif; --t-font-mono:Geist,system-ui,sans-serif; }
.t-num{ font-variant-numeric:tabular-nums; letter-spacing:-.04em; }
```

## 4. Colour
Monochrome by design. The accent is graphite, a grey that works as fill, never a hue.
```css
:root{ --t-bg:#ffffff; --t-surface:#ffffff; --t-tray:#f1f1f2; --t-footer:#f6f6f7;
  --t-ink:#111111; --t-muted:#6b6b70; --t-faint:#8a8a8e; /* faint: large type and decoration only */
  --t-line:#e6e6e8; --t-line-strong:#dcdce0; --t-bar:#d2d2d6; --t-diagram-line:#b9b9bf;
  --t-accent:#3a3a3d; /* progress line, active marker, live dot, ring fill */
  --t-inverse:#1a1a1a; --t-on-inverse:#ffffff; --t-dot:#111111; --t-dot-alpha:1; --t-scrim:rgba(0,0,0,.5); }
@media (prefers-color-scheme: dark){ :root{ --t-bg:#111111; --t-surface:#242426; --t-tray:#1a1a1a; --t-footer:#141414;
  --t-ink:#f1f1f2; --t-muted:#9a9a9f; --t-faint:#6b6b70;
  --t-line:#3a3a3d; --t-line-strong:#4a4a4e; --t-bar:#4a4a4e; --t-diagram-line:#6b6b70;
  --t-accent:#d2d2d6;
  --t-inverse:#f1f1f2; --t-on-inverse:#111111; --t-dot:#f1f1f2; --t-dot-alpha:.55; } }
```
- **Dark set:** every value comes from the template's own greys. Page is its ink `#111`, trays its dark panel `#1a1a1a`, cards its `#242426`, hairlines its graphite `#3a3a3d`, bars its `#4a4a4e`. The "winning" bar card, which is near-black in light, flips to light grey with dark text so it stays the loudest thing on the page.
- **Contrast:** muted on white 5.3:1, on tray 4.7:1; dark muted on tray 6.2:1. `--t-faint` is 3.4:1 on white and 3.5:1 on dark page, so it only sets large type (second headline line, giant cents) and decoration, and only on the page ground, not on trays.
- **Buttons:** primary filled `--t-ink` with `--t-bg` label; hover to `--t-accent` in light, to `--t-muted` in dark. Secondary: transparent, 1 px `--t-ink` outline. Light buttons on a tray: `--t-surface` with `--t-line-strong` outline.
- **Colour use:** accent only for the progress line, active nav marker, live dot and ring. No second hue. Status is always a word ("Running", "Down"), never a coloured dot alone. Errors: ink text 500 plus the word "Error".
- **Dots:** `--t-dot` at `--t-dot-alpha`; they never reach the text colour on top of them (holes are cleared).

## 5. Shape and spacing
Round family, concentric: **tray 32 → card 24** with 8 padding between them.
- `--r-box:24px` cards, bars, image frames. `--r-tray:32px` the grey tray (taste-own token) and step panels. `--r-inner:12px`. `--r-control:999px` buttons, inputs, selects, chips, toggle, segmented control. Icon buttons and social buttons are circles, 44 px.
- Controls: `--h-control:48px` (buttons, inputs, nav CTA), `--h-control-lg:56px` (newsletter field), `--h-chip:36px` (topic, day and time chips), toggle 40 × 24.
- Sheet padding: 96 top and bottom desktop, 64 phone. Statement bands 128 desktop, 84→80 phone. Hero padding-top 96 under the nav.
- Outer margin and content max follow web-design 7b for sites: 32 side margin desktop, content max 1280 (1200 for diagram, results and case columns), gutter 24, tray gap 12, tray padding 8.
- Hairlines (1 px `--t-line`) divide: hero counters from the headline, diagram columns, case columns, calculator rows, the footer top. They are the visible grid. Columns have a 24 px side padding next to a divider.
- Hero stats: max 880, four columns (two on phone, 16 row gap). Plans max 1000, two columns. FAQ max 860. Card grids same height per row.

## 6. Motion
- Tokens: `--t-ease-out: cubic-bezier(.2,.8,.2,1)` (bars, numerals, accordion, hover), `--t-ease-draw: cubic-bezier(.4,0,.2,1)` (diagram lines). Durations: hover 160 ms, accordion and toggle 320 ms, count-up and bar fill 1200 ms, line draw 1500 ms, dot-field loop 28 s.
- **The orchestrated moment** is the flow diagram (section 8, move 3). Starts at 25 % in view, plays once.
- **Hero:** nothing fades in. Headline, sub and buttons are there at first paint. Counters count from 0 to the value in 1200 ms (cubic ease-out), starting 150 ms after load; the real value is in the HTML. The dot field drifts slowly behind.
- **Stays still:** headings, cards, FAQ, pricing, footer. No scroll fade-up, no blur reveal, no stagger on blocks.
- **Allowed small moves:** giant step numeral rises once (clip-path inset 100 % → 0 and translateY 18 % → 0, 1200 ms, when 30 % in view; text beside it is already visible); case figures and bar values count up on first view (1200 ms); bars rise (`height` 0 → value, 1200 ms, 120 ms stagger); top progress line (2 px, `scaleX` from scroll); arrow in "See how it works" nudges 3 px on hover.
- **Statement band B** (optional): two lines slide sideways in opposite directions with scroll, amplitude 15vw. Desktop only, off under 768 px.
- **Reduced motion:** dot field drawn once at its representative frame (7 s), no drift. Diagram, bars, ring and counters show the final state immediately; travelling dots, numeral rise and band slide are off. Without JavaScript all content is visible.
- **Phone:** dot pitch 6 px and lower opacity; diagram swaps to the vertical version; no parallax; no hover-only effects.

## 7. Imagery
Almost none. The visuals are the dot field, the diagram, bars and numbers. Allowed photo: one calm, well-lit portrait of a real person, only on the booking card, round, 40 px avatar next to the phone icon. No decoration photos, no illustrations, no robots or mascots.
- Aspect: portrait 4:5 (source `1760 × 2200`), shown 40 px circle. Neutral grey block with the label `IMAGE 01 · consultant, 4:5` until a real photo exists.
- Example prompt: "Portrait of a consultant at a desk by a window, soft daylight, neutral grey and white clothes, shallow depth, 4:5, no logos, no text."
- Client marks only if real and supplied by the client. Never invent logos or use other companies' logos.

## 8. Signature moves (how to build them)
1. **Dot-field hero.**
   - *Sees:* two soft blobs of black dots drifting either side of the headline, thinning to nothing around the text.
   - *Build:* one `<canvas>` behind the hero, `aria-hidden`, `pointer-events:none`. Grid of dots, pitch 7 px (6 on phone). Two elliptical lobes (centres at 10 %/66 % and 90 %/62 % of width/height, radii 26 %/25 % of width) set the density; smooth value noise warps it. Dot radius = density^0.9 × pitch × 0.5 + 0.25. Drift: cos/sin of a 28 s phase, seamless. Cut elliptical holes around the headline, sub, buttons, counters and the proof strip (smoothstep from 1 to 1.45 of the ellipse). Draw only while visible (IntersectionObserver), DPR capped at 2, fill colour `--t-dot` at `--t-dot-alpha`. Section clouds: same canvas from one edge, pitch 8, opacity .5 (.26 phone), cleared with rounded boxes around every card. Use at most the hero and three sections; never behind forms or the calculator.
   - *Reduced motion:* one static draw.
   - *390 px:* pitch 6, opacity lower.
2. **Live counters.**
   - *Sees:* four figures under a hairline (for example Emails triaged 1,284).
   - *Build:* `<ul>` of four `<li>`, number in 22 px 500 tabular, label 12 px muted below. Count with `requestAnimationFrame`, `1 − (1−p)³`, 1200 ms, then stay still. Format with the site's locale. The numbers must be the client's real ones or marked placeholders.
   - *Reduced motion:* final value.
   - *390 px:* 2 × 2.
3. **The product flow diagram (signature).**
   - *Sees:* input cards on the left, a rounded engine tile in the middle, a result panel on the right, joined by dotted lines that draw in, then dots travelling along them.
   - *Build:* inline SVG, `viewBox 1200 × 460`. Inputs 140 × 52 cards at x = 20, centres y = 80/180/280/380, radius 16, three small line glyphs each (stroke 1.7, `--t-faint`) and a 15 px label. Engine 130 × 160, radius 40, at x = 500, holding the brand's initial in a graphite stroke, not a mascot. Lines: cubic Béziers from each input to the engine's left edge, then a straight line to the result panel, stroke `--t-diagram-line` 1.3, dash `3 5`. Draw with a mask of the same paths using `pathLength=1` and `stroke-dashoffset 1 → 0`, 1500 ms `--t-ease-draw`, 120 ms stagger. Result panel 420 × 340 at (760, 60): header, bar chart (eight bars, last one `--t-accent`), ring (r 36, stroke 14, fills to the share), three small number tiles. Bars `scaleY` 0 → 1 over 900 ms from 500 ms, 70 ms stagger; ring fills over 1400 ms from 600 ms. Travelling dots: r 3, `animateMotion` 3.4 s linear loop, 550 ms apart, only after the draw and only if motion is allowed. Label the panel "Sample data" unless it shows real figures.
   - *Reduced motion:* final drawing, no travelling dots.
   - *390 px:* vertical `viewBox 360 × 780`, inputs 300 wide stacked, lines joining a centred engine, panel below.
4. **Proof bars and case figures.**
   - *Sees:* four tall cards, ours dark and first, others light with a fill level; big value bottom-left; then four numbers in columns.
   - *Build:* four articles, height 440 (300 phone), radius 24. Fill height equals the real value on a 0–100 scale (note the scale in the caption). Value in ink 40–66 px; label top-left. Our card uses `--t-inverse`. Case columns: figure `clamp(2.5rem, 4vw, 3.5rem)`, label 13 px, client name 16 px 500, one line of text.
   - *Reduced motion:* filled and counted.
   - *390 px:* 2 × 2 bars at 300, columns 2 × 2.
5. **The calculator.**
   - *Sees:* move a slider and the saving, payback and first-year result change at once.
   - *Build:* two `<input type=range>` (hours 2–120, cost 12–120, `accent-color:var(--t-ink)`, 4 px track), a two-button segmented control for the plan, output card with the big figure, a `<dl>` of five rows split by hairlines, and the booking button. The formula and the share assumed (template uses 70 % of hours, 4.33 weeks per month) are printed in a 12 px note and must be the client's own. Never present an invented saving as a promise.
   - *Reduced motion:* values update without animation.
   - *390 px:* cards stack, inputs first.

## 9. Fitting it to another business
- **Accounting firm.**
  - Hero: "Hand your bookkeeping to people who check it." Counters: returns filed this season, receipts read, questions answered, hours returned (the firm's real numbers).
  - Diagram: Receipts, Bank feed, Payroll → Reconcile → Client ledger panel.
  - Steps: Intake, Reconcile, Review, File, each with a week.
  - Bars: error rate on the same files, the firm against manual entry and a generic tool, only if measured.
  - Calculator: hours of bookkeeping a month against the fee.
  - Pricing: fixed monthly fee by client size.
  - Dot field in the hero only; nothing playful.
  - Never invent tax or legal claims.
- **SaaS product.**
  - Hero: product promise plus counters from the live system (events processed today, uptime, p95 response, deploys this week), each truly read from the product.
  - Diagram: Sources (API, webhook, CSV) → Pipeline → Dashboard, with the real product names.
  - Steps: Connect, Map, Verify, Ship.
  - Bars: benchmark against alternatives with the method written under the caption.
  - Calculator: usage to monthly price.
  - Pricing: two or three tiers with a yearly toggle.
  - Footer status dot reads the real status page.
- **Regional courier.**
  - Counters: parcels delivered this month, on-time share, average pick-up time, vehicles out.
  - Diagram: Orders, Routes, Drivers → Dispatch → Live board.
  - Steps: Pick-up, Sort, Route, Deliver.
  - Skip pricing for a quote form with day and time chips.

## 10. Never with this taste
- Numbers, labels or headings in a dot-matrix, LED, pixel or "dots as letters" style. Dots are only the background field.
- Dots behind text, form fields or the calculator without cleared holes; a dot field on every section.
- Invented numbers: counters, bars, savings, uptime or client names that are not real. Sample data must say so.
- Bars with a hidden or cut baseline, or heights stretched to make a gap look bigger.
- Green, blue or any hue for "live", "online" or "success". Use graphite and a word.
- Sparkle icons, robot or AI mascots, glowing orbs, grain, noise, iridescent or radial gradient fills, glossy buttons, sheen or wave animations.
- Pill eyebrows above headings; fade-up, blur or slide on every block; a loader before the hero.
- A marquee of client logos you do not have, or other companies' logos.

## 11. Changes from the PasteTaste original (what we reworked)
- **No dot-matrix type.** The template sets all numbers in Geist; only the background is dots. The rule is now written down (sections 3, 8, 10).
- **Removed:** intro loader (it blocked the first screen for up to 2 s and hid the largest element); the blur-and-slide reveal on every block and the word-by-word heading split (replaced by three named motions); the animated water waves on bars; the diagonal ray pattern and sheen on the dark bar card; the iridescent gradient on the booking card and the radial gradient behind the diagram (now flat tray and flat sheet); glossy inset highlights on buttons (flat fill); the logo marquee (invented company names; contrast 2.7:1); the robot mark in the engine tile (now the brand initial); the "Popular" boxed badge (now a plain 11 px label).
- **No pill eyebrows.** The template's section counters and step eyebrows are plain text; kept as plain overlines.
- **Honest data:** bar fills were exaggerated (`10 + (v−55)/45 × 72`); now equal to the value on a 0–100 scale. Values inside light bars were `#d2d2d6` on `#f1efee` (1.3:1); now ink. Fill colour `#f1efee` was warm; now grey `#ececee`-family tray.
- **Contrast:** muted text `#8a8a8e` (3.4:1) raised to `#6b6b70` (5.3:1); 12 px labels at `#9a9a9f`/`#a0a0a5` (≈2.6:1) now `--t-muted`; second headline line `#b4b4b6` (2.0:1) now `--t-faint #8a8a8e` (3.4:1, large only).
- **Dark set designed** (section 4); the original is light only. **Tokens renamed** `--au-*` to `--t-*`; `tokens.json` colours map as ink, mut→muted, line, tray.
- **4-pt grid:** radii 26/36/64/22/14 → 24/32/32/24/16; tray padding 12 → 8; button height 46 → 48 and 38 small button → 48; newsletter field 52 → 56; section padding 80/96 → 96; hooks 140 → 128; card padding 28/30/22 → 24/32; content max 1248 → 1280; social buttons 40 → 44.
- **Motion:** durations aligned (fill 1600 and count 1200 → both 1200); easing `.7,0,.2,1` of the loader dropped; progress ring on the back-to-top button dropped (progress line stays); numeral parallax dropped; phone safeguards added (no slide under 768 px, lower dot density).
- **Dependencies:** `lucide-react` and `next/font/google` removed. Arrows and plus are inline SVG, 1.7 stroke; Geist is loaded from the bundled `fonts/fonts.css`. Nav changed from absolute to fixed with an active-section marker (web-design 3b).
- **Not expressed:** the template's photo of a consultant is demo content, not shipped; real photos are supplied by the client. The booking form and newsletter are visual only and need a real endpoint.

## 12. Check before you show it
- Every figure on the page is real or labelled "Sample data"; counters' HTML holds the final value.
- Dot field: hole around every text block, nothing behind forms; drawing stops off screen; static frame with reduced motion; page stays at 60 fps at 1440 and does not jank at 390.
- No text or number is rendered by canvas, SVG shapes or a dot font. The diagram's labels are real `<text>`.
- Diagram works in both versions (horizontal ≥ 900, vertical below); lines draw once, dots stop with reduced motion; labels meet 4.5:1.
- Bars start at 0 and the scale is stated; count-up ends on the exact value; calculator output matches the formula printed in the note (test two sets of inputs by hand).
- Dark: toggle `prefers-color-scheme`; the winning bar flips, dots stay visible but behind a hole at every text block, no hairline vanishes.
- Contrast: muted 4.5:1 on white, tray and dark card; `--t-faint` only on large type and only on the page ground.
- Nothing from section 10; no green, no gradient, no sparkle; the only accent is graphite.
- Fonts come from `fonts/fonts.css`, no CDN requests in the network panel; tabular numerals do not shift widths while counting.
- Tap targets 44 px at 390; hero counters 2 × 2; no horizontal scroll.
