---
name: taste-hod
description: Hod website taste. Default: rebuild the full original Hod page 1:1 (same layout, sections, motion), only the brand, text and photos change. Calm specimen variant at the end, only on request.
taste: hod
direction: quiet
source: PasteTaste template hod v1.0.0 (pastetaste.com/p/hod), adapted for Möbius 2026-12-11
fonts: Funnel Display (300–800 variable; used at 300 and 400), Funnel Sans (300–800 variable; used at 400)
---

# Hod taste

## Part 1 · The full original (default)

Armin, 11 Dec 2026: when someone picks or names Hod, build **the original Hod page, the same**: same sections in the same order, same layout, same components, same motion (pinned scenes, floating pieces, reveals, hovers, timings, easings), same sizes and colours. Change only what belongs to the business: name, logo, text, prices, contacts, photos. Do not simplify, do not "improve", do not swap it for the calm variant.

How:
1. Read the original brief (below) and every source file (below). They are the real live page, complete.
2. **React / Next site:** port the files as they are (keep the scoped root class and the CSS file), change only data and text.
   **Plain HTML site:** translate component by component into HTML + CSS + JS with the same structure, numbers, durations, easings and scroll distances. Keep every animation.
3. **Libraries:** the original uses `gsap` (with ScrollTrigger) and `lucide-react` where listed in its imports. Install them from npm into the site's build when the site has one, never from a CDN. Without a build, reproduce the same scroll scenes in your own JS with the same numbers; use inline SVG for icons.
4. **Fonts:** the original loads them via `next/font/google`. Use the same families from this taste's `fonts/` folder in the Tastes app instead (see Fonts below); never Google Fonts or a CDN.
5. **Demo photos:** 20 files, the same ones the live demo uses, are in the Tastes app at `/app-assets/by-id/<Tastes app id>/tastes/hod/original/images/<file>` (on disk in the app's `static/tastes/hod/original/images/`). Copy them into the site and keep the file names the code uses; replace them with the business's own photos when they give them (same aspect ratio, crop, never stretch). Source files are also there under `tastes/hod/original/`.
6. Ignore any step in the brief that installs from the PasteTaste registry, runs `npx`, or downloads from pastetaste.com: everything is here. Keep the brief's interview (section 0) short: ask only what the person has not told you yet, in their language.
7. Check at 1440 and 390 that it looks and moves like the original before you show it.

Fonts: `/app-assets/by-id/<Tastes app id>/tastes/hod/fonts/fonts.css` plus the `.woff2` files next to it. Find the Tastes app id with `mapi /api/apps`.

### Original brief (PasteTaste, without the registry install section)

### hod · Claude Code brief

You are installing **hod**, a pastetaste template that is a live page of the pastetaste site (`/p/hod`), in the user's Next.js project. It is the real current page, not a simplified copy: what you install is what the visitor sees on the demo. Follow this brief exactly. Everything named here exists in the registry and the MCP server; do not invent files, props or tools.

#### 0. First, interview the user (before you change anything)

Install first (section I), download the demo photos (section H) and make sure `/hod` renders. Then STOP and ask the questions below in ONE short message, in the user's own language. Every question has a safe default: "skip" means keep the demo content for that item. Do not edit anything until you have the answers; then summarise them in at most six lines and ask "ok?".

1. **Brand.** Business name, a one-line description, the site's language (the demo is English) and who the visitors are. The demo brand "hod" is written `hod.tsx` 9×, `data.ts` 14×, `hod.css` 1×, `app/hod/page.tsx` 9×; replace every one, including the page title and description in `app/hod/page.tsx` and the screen-reader headline and alt texts. Other demo facts that are made up and must be replaced or confirmed: "(312) 555-0147" (1×).
2. **Logo.** The page has no logo file: the brand is the lowercase text "hod" in the header and the uppercase "HOD ARCHITECTS(c)" in the hero and footer, plus the huge red letters "HOD 1971". Do you have a logo? Give me an SVG or PNG path (or paste the SVG). I will save it as `public/logo.svg` and use it in the header and the footer; the hero name and giant letters stay text. Without a logo I keep the wordmark and change the name.
3. **Images.** The page uses 20 photographs (table in section H). Do you have photos for them? Give me a folder or file paths and tell me what goes where (or let me match them by content). I resize and convert them to WebP (max 2000 px wide), save them under `public/images/hod/`, and keep the file names the code uses (or update the names in the data file) and the aspect ratio of the slot (crop, never stretch). For images the user does not have I keep the demo photo or, if they prefer, write a ready-to-paste prompt for an image generator that fits section B.
4. **Text.** Paste your own copy, or describe the business in 3–5 sentences and I will rewrite it. All visible text lives in `components/pastetaste/hod/data.ts`: `AWARDS` (5 entries: y, a, p); `BUDGETS` (5 strings); `FIRM` (name, full, founded, street, floor, city, phone, tel, studio, budget, press, jobs, hours); `IMG` (text, 6 chars); `KINDS` (4 strings); `NAV` (6 entries: id, label); `PARTNERS` (3 entries: name, role, mail, img, since, note); `PROJECTS` (6 entries: id, no, name, place, kind, year, status, client, area, lead, team, img, pos, summary, body, scope); `QUOTE` (text, who); `ROSTER` (12 entries: name, role); `SERVICES` (6 entries: n, t, img); `SOCIALS` (4 entries: id, label, href); `STATS` (4 entries: v, l); `SUBJECTS` (5 strings); `TIMELINE` (6 entries: y, t); `VALUES` (3 entries: k, lead, body); `VALUE_IMG` (3 strings); `VALUE_WORD` (3 strings), plus the headings written directly in `hod.tsx`. I keep each text about as long as the demo so the layout holds. Which sections should I remove or reorder (section E)? Real team, clients, prices, address, email, phone and social links: give me the real ones, otherwise I keep clearly fake placeholders. The enquiry form is a client-side demo: it validates (name, email, a short message) and shows a confirmation but sends nothing; the subject only changes which demo address is displayed. Ask the user where enquiries should go (an email, a form service, their own API route) and wire it, or remove it.
5. **Look (optional).** Brand colours and fonts: I change only `components/pastetaste/hod/tokens.json` (colours, easings, spacing) and the font import in `app/hod/page.tsx` (`Funnel_Display` as `--hd-display`, `Funnel_Sans` as `--hd-text`). Some colours are also written as plain hex inside components (hod.tsx: #cbc8c1); I change those with the token.

Rules: never overwrite the user's own files without showing the change; never invent facts, prices, testimonials, logos or people; keep alt text meaningful; when done, run the build, open desktop (1440) and mobile (390) screenshots and show them.

#### A. Project Description

- **What it is:** the website of an architecture and interiors studio. One long page: a hero with the firm name split over two lines and a rising photo, a studio introduction with a word-by-word statement and a two-speed photo collage, a filterable works list whose red circle follows the active row, a full-screen project view, a hook band, a pinned values scene with sliding words, giant red letters that slide across the screen, a decade-by-decade history, services as sliding words with small photos, partners and roster, awards, a quote over a photo strip, a second hook band, an enquiry form and a footer.
- **Industry:** Architecture · interior design · building studios. **Audience of the site:** Architecture and interior design studios, design-build firms and developers that want an editorial, scroll-led portfolio with project pages and an enquiry form
- **Creative direction (taste):** specimen.
- **Signature moment:** the pinned values scene and the giant red letters: three phrases (Site + light, Craft + repair, People + time) run sideways one after the other while the photo and text for each swap in; later the huge red letters of "HOD 1971" slide across a pinned screen with small coordinates around them.
- **What it contains:** 16 sections on one page: navigation, hero, about the studio, works, project view, first hook band, values, giant red letters, history, services, team, recognition, quote, second hook band, enquiry, footer.

#### B. Art Direction

- **Ground:** quiet paper page (`--paper`, `--paper2`) with near-black ink and three greys (`--g1` to `--g3`); one deep red (`--red`) used only for the giant letters and tiny dots.
- **Type:** Funnel Display for headings and the hero name (`--hd-display`), Funnel Sans for text (`--hd-text`); section labels are numbered small caps like `01 ABOUT THE STUDIO`.
- **Imagery:** architectural photographs: white concrete houses among pines, brick and stone details, models, site shots and portraits of the partners. Cropped with per-project focal points (`pos`). No illustrations.
- **Structure:** wide paddings (`--pad`), hairline-separated lists, pill buttons in paper or white, generous white space, full-screen overlay for a project.
- **Tone of voice:** terse and site-first: "Have a site? Let us walk it first.", "Yours could be one of them."

#### C. Tech Stack

- Next.js 15+ (App Router), React 19, TypeScript. No Tailwind: the page ships its own stylesheet (`hod.css`), scoped to the root class `.hd`, so it does not fight the rest of the project.
- npm: `lucide-react@^1.53.0`, `gsap@^3.15.0`. Registry dependency installed with the template: `dtcg` (compiles tokens.json).
- Fonts via `next/font/google` in the page file: `Funnel_Display` as `--hd-display`, `Funnel_Sans` as `--hd-text`. `next build` downloads Google fonts, so it needs network access.
- No WebGL, no environment variables, no API routes. The enquiry form is a client-side demo: it validates (name, email, a short message) and shows a confirmation but sends nothing; the subject only changes which demo address is displayed. Ask the user where enquiries should go (an email, a form service, their own API route) and wire it, or remove it.
- 2 source files, 76 KB; the root component is a client component, the page file is a server component.

#### D. Design Tokens

10 tokens, derived from the custom properties on `.hd` in the page's own CSS (`--hd-color-paper`, `--hd-color-paper2`, `--hd-color-ink`, `--hd-color-g1`, `--hd-color-g2`, `--hd-color-g3` …). `tokens.json` (W3C DTCG) is compiled by `src/tokens.ts` and applied as an inline style on the page root; the stylesheet reads them as `--paper: var(--hd-color-paper, #f5f4f0)`, so the original value is the fallback. To re-brand, edit `tokens.json`; call `get_tokens` for the live list.

<!-- pt:tokens -->
Prefix `--hd-`. Source: `components/pastetaste/hod/tokens.json` after install.

| Token | CSS variable | Value | Role |
|---|---|---|---|
| `color.paper` | `--hd-color-paper` | #f4f2ee | --paper in hod.css |
| `color.paper2` | `--hd-color-paper2` | #ebe8e2 | --paper2 in hod.css |
| `color.ink` | `--hd-color-ink` | #111 | --ink in hod.css |
| `color.g1` | `--hd-color-g1` | #5f5d58 | --g1 in hod.css |
| `color.g2` | `--hd-color-g2` | #9a9791 | --g2 in hod.css |
| `color.g3` | `--hd-color-g3` | #cbc8c1 | --g3 in hod.css |
| `color.red` | `--hd-color-red` | #d52b2b | --red in hod.css |
| `space.pad` | `--hd-space-pad` | clamp(1.25rem, 6.25vw, 5.6rem) | --pad in hod.css |
| `font.disp` | `--hd-font-disp` | var(--hd-display), Helvetica Neue, Arial, sans-serif | --disp in hod.css |
| `font.txt` | `--hd-font-txt` | var(--hd-text), Helvetica Neue, Arial, sans-serif | --txt in hod.css |
<!-- /pt:tokens -->

Rules when re-branding: keep `--paper` a warm light neutral and `--ink` close to black; `--red` should be one strong colour, since it is used for the giant letters and small dots only. The word-by-word fill goes from `--g3` grey to ink in script (`#cbc8c1` to `#111` in `hod.tsx`), so change those two values together with the tokens.


#### E. Layout & Components

Order on the page, top to bottom. The sections are components inside `hod.tsx` (only `Hod` is exported); to remove or reorder one, edit the list returned by `Hod` at the bottom of that file. Shared pieces (scroll progress, back-to-top, stickers, badges, footer) live in the other source files.

<!-- pt:sections -->
| # | id | File · export | Behaviour |
|---|---|---|---|
| 1 | `nav` | `components/pastetaste/hod/hod.tsx` · `Header` | Header with the name, section links that follow the active section, a social and menu button, plus a full-screen menu (Menu). |
| 2 | `hero` | `components/pastetaste/hod/hod.tsx` · `Hod` | Line of place, discipline and year; the name HOD and ARCHITECTS (c) split over two lines that drift apart on scroll; a house photo that unfolds from the top (inside the Hod component). |
| 3 | `studio` | `components/pastetaste/hod/hod.tsx` · `Hod` | Introduction and approach text, a statement whose words darken on scroll, four figures and a two-speed collage of two photos (inside the Hod component). |
| 4 | `works` | `components/pastetaste/hod/hod.tsx` · `Works` | Filter by kind (All, Residential, Workplace, Cultural, Interiors) and a list of projects; a red circle and preview follow the row you hover or scroll to, a click opens the project view. |
| 5 | `project` | `components/pastetaste/hod/hod.tsx` · `ProjectView` | Full-screen project overlay with facts (place, year, client, area, status), summary, scope, images and previous, next and contact buttons; Escape closes it. |
| 6 | `band-a` | `components/pastetaste/hod/hod.tsx` · `Hod` | Night photo band with a headline and a Start a project pill (inside the Hod component). |
| 7 | `values` | `components/pastetaste/hod/hod.tsx` · `Hod` | Pinned scene on desktop: three phrases slide sideways one after the other while the photo and text swap; a plain stacked version on narrow screens (inside the Hod component). |
| 8 | `letters` | `components/pastetaste/hod/hod.tsx` · `Hod` | Huge red "HOD 1971" letters slide across a pinned screen with address, coordinates and counts around them (inside the Hod component). |
| 9 | `history` | `components/pastetaste/hod/hod.tsx` · `Hod` | Heading, a skyline photo and an accordion timeline by decade (inside the Hod component). |
| 10 | `services` | `components/pastetaste/hod/hod.tsx` · `Hod` | Two rows of service names that slide sideways with small photos between them, a short list with descriptions and three clickable project teasers (inside the Hod component). |
| 11 | `team` | `components/pastetaste/hod/hod.tsx` · `Hod` | Three partner portraits with role, note and email, and an expandable roster of the rest of the studio (inside the Hod component). |
| 12 | `awards` | `components/pastetaste/hod/hod.tsx` · `Hod` | Large award count and a list of awards that expands from three to all (inside the Hod component). |
| 13 | `quote` | `components/pastetaste/hod/hod.tsx` · `Hod` | A quote whose words darken on scroll over a sliding strip of six project photos (inside the Hod component). |
| 14 | `band-b` | `components/pastetaste/hod/hod.tsx` · `Hod` | Closing headline "Yours could be one of them." with a Send an enquiry pill (inside the Hod component). |
| 15 | `contact` | `components/pastetaste/hod/hod.tsx` · `Enquiry` | Address and contact details beside a form (subject, budget, name, email, message) with validation and a confirmation; the written-to address changes with the subject. |
| 16 | `footer` | `components/pastetaste/hod/hod.tsx` · `Hod` | Name, address, social icons, link columns (Studio, Work, Write) and legal line (inside the Hod component). |
<!-- /pt:sections -->

- Copy and data: `data.ts` (see section 0, question 4). The route file is `app/hod/page.tsx`.
- `NAV` in `data.ts` drives the header, the menu and the footer; the ids (`studio`, `works`, `values`, `services`, `team`, `contact`) must match section ids, and ScrollTrigger uses them for the active link.
- Section numbers (01 to 08) are written into the JSX, not generated.

#### F. Motion Specification

- **Language:** SLIDE AND REVEAL: sentences darken word by word, rows of words travel sideways, photos unfold with clip-paths. GSAP and ScrollTrigger (through `gsap.matchMedia`) drive everything, with power3 and power4 ease-outs and scrubbed scroll timelines.
- **Hero:** the two name lines rise in, the photo unfolds from the top and then scales down while the lines drift in opposite directions.
- **Statement and quote:** each word is a span and changes from light grey to ink with scroll.
- **Values:** pinned for 300 % of the viewport; each phrase crosses the screen in turn and the next photo wipes in as the previous phrase leaves.
- **Project view:** a sweep wipes across when a project opens or changes.
- **Reduced motion:** With `prefers-reduced-motion: reduce` none of the scroll animations are registered (the `is-anim` and `is-pin` classes are not added), so the page shows its plain layout and the project view opens without a sweep.

#### G. Responsive Behavior

- **Desktop >= 900 px:** values scene and giant letters are pinned (`is-pin`); the works list shows the preview beside the rows.
- **Below 900 px:** the pinned scenes become plain scrolling rows, the menu replaces the links.
- **At 1100 px:** grids tighten once.
- Breakpoints written in the stylesheet: `max-width: 1100px`, `max-width: 899px`.

#### H. Media Assets

The registry ships text only, so the 20 demo photographs (7198 KB) are not part of `install_template`. After installing, download them (the list and URLs are also in `components/pastetaste/hod/images.json`):

```bash
for f in astor.jpg cabin.jpg cream-stone.jpg elevations.jpg foundry.jpg hero-house.jpg interior-white.jpg kimbark.jpg library.jpg pilsen.jpg pine-facade.jpg pines-house.jpg shed-night.jpg site-rebar.jpg skyline.jpg team-daniel.jpg team-mei.jpg team-nora.jpg white-house-dark.jpg window-cream.jpg; do curl -fsSL --create-dirs -o "public/images/hod/$f" "https://pastetaste.com/p/hod/$f"; done
```

The page degrades gracefully if a file is missing (the frame stays, the image is dropped), but the demo is only complete with them.

| File | Size | Weight | Used in |
|---|---|---|---|
| `astor.jpg` | 1448×1086 | 241 KB | `hod.tsx`, `data.ts (entry "astor")` (entry "astor") |
| `cabin.jpg` | 1448×1086 | 432 KB | `hod.tsx`, `data.ts (entry "geneva")` (entry "geneva") |
| `cream-stone.jpg` | 1600×2400 | 238 KB | `data.ts (entry "contact")`, `data.ts` (entry "contact") |
| `elevations.jpg` | 2200×1675 | 319 KB | `data.ts (entry "contact")` (entry "contact") |
| `foundry.jpg` | 1448×1086 | 340 KB | `hod.tsx`, `data.ts (entry "foundry")` (entry "foundry") |
| `hero-house.jpg` | 2200×2200 | 628 KB | `hod.tsx` |
| `interior-white.jpg` | 2400×1800 | 193 KB | `data.ts (entry "contact")` (entry "contact") |
| `kimbark.jpg` | 1448×1086 | 478 KB | `hod.tsx`, `data.ts (entry "kimbark")` (entry "kimbark") |
| `library.jpg` | 1672×942 | 354 KB | `hod.tsx`, `data.ts (entry "lakeview")` (entry "lakeview") |
| `pilsen.jpg` | 1448×1086 | 261 KB | `hod.tsx`, `data.ts (entry "pilsen")` (entry "pilsen") |
| `pine-facade.jpg` | 2200×1466 | 343 KB | `data.ts (entry "contact")`, `data.ts` (entry "contact") |
| `pines-house.jpg` | 1760×2200 | 708 KB | `hod.tsx` |
| `shed-night.jpg` | 2200×1466 | 305 KB | `hod.tsx` |
| `site-rebar.jpg` | 2200×1650 | 685 KB | `data.ts (entry "contact")`, `data.ts` (entry "contact") |
| `skyline.jpg` | 2400×1600 | 635 KB | `hod.tsx` |
| `team-daniel.jpg` | 1448×1086 | 95 KB | `data.ts` |
| `team-mei.jpg` | 1122×1402 | 81 KB | `data.ts` |
| `team-nora.jpg` | 1402×1122 | 59 KB | `data.ts` |
| `white-house-dark.jpg` | 1474×2200 | 334 KB | `hod.tsx` |
| `window-cream.jpg` | 1459×2200 | 469 KB | `data.ts (entry "contact")` (entry "contact") |

Projects, partners, values and services point at photographs by name in `data.ts` (`img`, `VALUE_IMG`, `pos` focal points); a few are named in `hod.tsx` (hero, collage, band, skyline and the quote strip).

Replace them with the user's own photographs (section 0, question 3). Do not use stock photos from other sites without telling the user.


#### J. Deliverables & Validation

Done means all of the following are true:
- `/hod` renders with no console errors and no failed requests (all 20 photographs load).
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
import { Funnel_Display, Funnel_Sans } from 'next/font/google';
import { Hod } from '@pastetaste/hod/hod';
import '@pastetaste/hod/hod.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/hod/tokens';

const display = Funnel_Display({ subsets: ['latin', 'latin-ext'], weight: 'variable', variable: '--hd-display', display: 'swap' });
const text = Funnel_Sans({ subsets: ['latin', 'latin-ext'], weight: 'variable', variable: '--hd-text', display: 'swap' });

export const metadata: Metadata = {
  title: 'hod · Architecture & interiors, Chicago since 1971',
  description: 'Architecture and interior agency site: studio history, filterable works with a project view, values, team, awards and a project enquiry form.',
};

export default function HodPage() {
  return (
    <div className={`${display.variable} ${text.variable}`} style={cssVars as CSSProperties}>
      <Hod />
    </div>
  );
}
```

### `tokens.json`

```json
{
  "$description": "hod design tokens (W3C DTCG), derived from the custom properties on .hd in the page's CSS by scripts/page-items.mjs.",
  "$extensions": {
    "pastetaste": {
      "template": "hod",
      "prefix": "hd",
      "version": "1.0.0",
      "source": "custom properties on .hd"
    }
  },
  "color": {
    "paper": {
      "$type": "color",
      "$value": "#f4f2ee",
      "$description": "--paper in hod.css"
    },
    "paper2": {
      "$type": "color",
      "$value": "#ebe8e2",
      "$description": "--paper2 in hod.css"
    },
    "ink": {
      "$type": "color",
      "$value": "#111",
      "$description": "--ink in hod.css"
    },
    "g1": {
      "$type": "color",
      "$value": "#5f5d58",
      "$description": "--g1 in hod.css"
    },
    "g2": {
      "$type": "color",
      "$value": "#9a9791",
      "$description": "--g2 in hod.css"
    },
    "g3": {
      "$type": "color",
      "$value": "#cbc8c1",
      "$description": "--g3 in hod.css"
    },
    "red": {
      "$type": "color",
      "$value": "#d52b2b",
      "$description": "--red in hod.css"
    }
  },
  "space": {
    "pad": {
      "$type": "dimension",
      "$value": "clamp(1.25rem, 6.25vw, 5.6rem)",
      "$description": "--pad in hod.css"
    }
  },
  "font": {
    "disp": {
      "$type": "fontFamily",
      "$value": [
        "var(--hd-display)",
        "Helvetica Neue",
        "Arial",
        "sans-serif"
      ],
      "$description": "--disp in hod.css"
    },
    "txt": {
      "$type": "fontFamily",
      "$value": [
        "var(--hd-text)",
        "Helvetica Neue",
        "Arial",
        "sans-serif"
      ],
      "$description": "--txt in hod.css"
    }
  }
}
```

### `tokens.css`

```css
/* Generated from tokens.json by scripts/page-items.mjs. Reference copy of what the page applies as an inline style. */
.hd, .hod-tokens {
  --hd-color-paper: #f4f2ee;
  --hd-color-paper2: #ebe8e2;
  --hd-color-ink: #111;
  --hd-color-g1: #5f5d58;
  --hd-color-g2: #9a9791;
  --hd-color-g3: #cbc8c1;
  --hd-color-red: #d52b2b;
  --hd-space-pad: clamp(1.25rem, 6.25vw, 5.6rem);
  --hd-font-disp: var(--hd-display), "Helvetica Neue", Arial, sans-serif;
  --hd-font-txt: var(--hd-text), "Helvetica Neue", Arial, sans-serif;
}
```

### `content.json`

```json
{
  "brand": {
    "name": "hod"
  },
  "note": "This page has no JSON content layer: the copy is TypeScript. Edit components/pastetaste/hod/data.ts (18 exports) and the few headings written directly in the components.",
  "files": {
    "data": "components/pastetaste/hod/data.ts",
    "components": [
      "components/pastetaste/hod/hod.tsx"
    ]
  },
  "exports": [
    "AWARDS (5 entries: y, a, p)",
    "BUDGETS (5 strings)",
    "FIRM (name, full, founded, street, floor, city, phone, tel, studio, budget, press, jobs, hours)",
    "IMG (text, 6 chars)",
    "KINDS (4 strings)",
    "NAV (6 entries: id, label)",
    "PARTNERS (3 entries: name, role, mail, img, since, note)",
    "PROJECTS (6 entries: id, no, name, place, kind, year, status, client, area, lead, team, img, pos, summary, body, scope)",
    "QUOTE (text, who)",
    "ROSTER (12 entries: name, role)",
    "SERVICES (6 entries: n, t, img)",
    "SOCIALS (4 entries: id, label, href)",
    "STATS (4 entries: v, l)",
    "SUBJECTS (5 strings)",
    "TIMELINE (6 entries: y, t)",
    "VALUES (3 entries: k, lead, body)",
    "VALUE_IMG (3 strings)",
    "VALUE_WORD (3 strings)"
  ]
}
```

### `src/data.ts`

```ts
/* Mock data: hod, an architecture and interior practice in Chicago, founded 1971 in a Fulton Market printworks. */

export const IMG = '/images/hod';

export const FIRM = {
  name: 'hod',
  full: 'hod architecture & interiors',
  founded: 1971,
  street: '1127 W Fulton Market',
  floor: '3rd floor',
  city: 'Chicago, IL 60607',
  phone: '(312) 555-0147',
  tel: '+13125550147',
  studio: 'studio@hod.example',
  budget: 'budget@hod.example',
  press: 'press@hod.example',
  jobs: 'jobs@hod.example',
  hours: 'Mon to Fri, 9:00 to 18:00',
};

export const NAV = [
  { id: 'studio', label: 'Studio' },
  { id: 'works', label: 'Works' },
  { id: 'values', label: 'Values' },
  { id: 'services', label: 'Services' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' },
] as const;
export type SectionId = (typeof NAV)[number]['id'];

export const SERVICES = [
  { n: 'Architecture', t: 'New buildings and extensions, from the first site week to handover. Eleven projects a year, no hand-offs.', img: 'pine-facade.jpg' },
  { n: 'Interiors', t: 'Rooms, joinery and lighting drawn by the same team that draws the walls around them.', img: 'interior-white.jpg' },
  { n: 'Furniture', t: 'Desks, shelving and handrails drawn at full size and built by Chicago workshops we have known for years.', img: 'cream-stone.jpg' },
  { n: 'Renovation', t: 'Two-flats, foundries and bathhouses given a second life, with their best parts left alone.', img: 'window-cream.jpg' },
  { n: 'Heritage', t: 'Surveys, consents and careful repair for listed and landmark buildings.', img: 'elevations.jpg' },
  { n: 'Site planning', t: 'Trees, light and neighbours counted before a single line goes on paper.', img: 'site-rebar.jpg' },
] as const;

export const VALUE_IMG = ['pine-facade.jpg', 'cream-stone.jpg', 'site-rebar.jpg'];
export const VALUE_WORD = ['Site + light', 'Craft + repair', 'People + time'];

export const QUOTE = {
  text: 'They spent a week on our street with a light meter before drawing a single line. Ten years on, the house still reads the daylight better than we do.',
  who: 'Private client, Kimbark House, 2022',
};

export const SOCIALS = [
  { id: 'instagram', label: 'Instagram', href: '#' },
  { id: 'linkedin', label: 'LinkedIn', href: '#' },
  { id: 'pinterest', label: 'Pinterest', href: '#' },
  { id: 'youtube', label: 'YouTube', href: '#' },
] as const;

export const STATS = [
  { v: '212', l: 'Buildings and interiors completed' },
  { v: '24', l: 'Architects, interior designers and model makers' },
  { v: '9', l: 'AIA Chicago design awards' },
  { v: '48%', l: 'Of our work comes from returning clients' },
];

export const TIMELINE = [
  { y: '1971', t: 'Ruth Hollis and Marten Ode rent the top floor of a printworks on West Fulton Market.' },
  { y: '1984', t: 'First public building: the Austin Branch Library, still open six days a week.' },
  { y: '1997', t: 'The studio moves two floors down. The old press room becomes the model shop.' },
  { y: '2011', t: 'Nora Hollis becomes director after eleven years as a project architect.' },
  { y: '2018', t: 'Daniel Okafor opens the interiors studio. Furniture is now drawn in-house.' },
  { y: '2024', t: 'Lakeview Branch Library wins the AIA Chicago Design Excellence Award.' },
];

export type Kind = 'Residential' | 'Workplace' | 'Cultural' | 'Interiors';
export const KINDS: Kind[] = ['Residential', 'Workplace', 'Cultural', 'Interiors'];

export type Project = {
  id: string;
  no: string;
  name: string;
  place: string;
  kind: Kind;
  year: string;
  status: string;
  client: string;
  area: string;
  lead: string;
  team: string;
  img: string;
  /** focal point for crops */
  pos?: string;
  summary: string;
  body: string[];
  scope: string[];
};

export const PROJECTS: Project[] = [
  {
    id: 'lakeview', no: '01', name: 'Lakeview Branch Library', place: 'Lakeview, Chicago', kind: 'Cultural', year: '2023', status: 'Completed',
    client: 'Chicago Public Library', area: '31,000 sq ft', lead: 'Nora Hollis', team: 'Nora Hollis, Mei Arakawa, Theo Brandt, Priya Raman',
    img: 'library.jpg', pos: '50% 55%',
    summary: 'A neighbourhood library under a sawtooth roof of board-formed concrete, with one reading room for 140 people lit from the north all day.',
    body: [
      'The old branch was a low brick box with blinds drawn on every window. We spent a week on the site with a light meter before drawing anything, and the roof came straight out of that week: six north-facing clerestories, no direct sun on the reading tables, no glare on screens.',
      'The concrete was poured against rough-sawn pine boards so the grain prints into the walls. Shelving, reading tables and the long service desk are white oak, built by a joinery shop on Lake Street. The children’s library opens onto a walled garden on Ashland Avenue that the branch uses for story hour from May to October.',
    ],
    scope: ['Architecture', 'Interiors', 'Furniture', 'Landscape coordination'],
  },
  {
    id: 'kimbark', no: '02', name: 'Kimbark House', place: 'Hyde Park, Chicago', kind: 'Residential', year: '2022', status: 'Completed',
    client: 'Private client', area: '4,200 sq ft', lead: 'Nora Hollis', team: 'Nora Hollis, Jonah Lutz, Elsa Nyberg',
    img: 'kimbark.jpg', pos: '50% 50%',
    summary: 'A 1912 brick two-flat turned into one house for a family of five, with a three-storey stair hall cut through the middle.',
    body: [
      'We kept the street facade exactly as it was and rebuilt the rear wall in reclaimed Chicago common brick, salvaged from a warehouse demolition in Bridgeport. Inside, the two stacked apartments become one house around a new stair hall that pulls daylight down to the kitchen.',
      'Floors are the original maple, sanded and oiled. The new steel windows at the back are set deep in the brick so the summer sun never reaches the glass after 11 a.m.',
    ],
    scope: ['Architecture', 'Interiors', 'Structural coordination'],
  },
  {
    id: 'astor', no: '03', name: 'Astor Street Apartment', place: 'Gold Coast, Chicago', kind: 'Interiors', year: '2021', status: 'Completed',
    client: 'Private client', area: '2,600 sq ft', lead: 'Daniel Okafor', team: 'Daniel Okafor, Ines Kowalczyk',
    img: 'astor.jpg', pos: '50% 50%',
    summary: 'A 1929 co-op apartment for a retired couple and a library of 6,000 books, in white oak, lime plaster and travertine.',
    body: [
      'The brief was one sentence: every book on a shelf, none of them in the bedroom. White oak shelving runs the full length of the gallery, 41 feet, with a rolling ladder on a bronze rail we had cast in Pilsen.',
      'Walls are lime plaster in three coats, left unpainted. The kitchen is a single block of honed travertine. New steel casements sit in the original openings so the building’s board approved them in one meeting.',
    ],
    scope: ['Interiors', 'Joinery', 'Lighting', 'Furniture selection'],
  },
  {
    id: 'foundry', no: '04', name: 'Kinzie Foundry Offices', place: 'River West, Chicago', kind: 'Workplace', year: '2024', status: 'Completed',
    client: 'Northpier Freight', area: '58,000 sq ft', lead: 'Daniel Okafor', team: 'Daniel Okafor, Marcus Bell, Lucía Ferrer, Kofi Mensah',
    img: 'foundry.jpg', pos: '50% 50%',
    summary: 'A 1924 iron foundry converted into one open work hall for 380 people, with the crane rails left overhead.',
    body: [
      'The casting floor is 260 feet long and 48 feet high. Rather than fill it with floors, we kept it as one room and hung a steel mezzanine along the north wall for the meeting rooms, so every desk sees the full length of the hall.',
      'The oak desks were built by a shop in Pilsen in four sizes. Acoustic panels sit behind the original timber roof boards, which were lifted, cleaned and put back in their numbered order.',
    ],
    scope: ['Architecture', 'Workplace strategy', 'Interiors', 'Furniture'],
  },
  {
    id: 'pilsen', no: '05', name: 'Pilsen School of Music', place: 'Pilsen, Chicago', kind: 'Cultural', year: '2025', status: 'Completed',
    client: 'Pilsen Community Music Trust', area: '22,500 sq ft', lead: 'Mei Arakawa', team: 'Mei Arakawa, Theo Brandt, Sam Whitfield',
    img: 'pilsen.jpg', pos: '50% 50%',
    summary: 'A community music school in an 1896 public bathhouse: 22 practice rooms and a 180-seat recital hall where the pool used to be.',
    body: [
      'The bathhouse sat empty for thirty years. We kept the glazed brick, the clerestory and the tiled pool basin, and built the recital hall inside the basin so the audience sits on raked oak benches below street level.',
      'Practice rooms are boxes within boxes, isolated on rubber pads, so a drum kit and a cello can play next to each other. The courtyard hosts free concerts every Thursday in summer.',
    ],
    scope: ['Architecture', 'Acoustic coordination', 'Interiors', 'Heritage consent'],
  },
  {
    id: 'geneva', no: '06', name: 'Lake Geneva Cabin', place: 'Lake Geneva, Wisconsin', kind: 'Residential', year: '2020', status: 'Completed',
    client: 'Private client', area: '1,450 sq ft', lead: 'Jonah Lutz', team: 'Jonah Lutz, Nora Hollis',
    img: 'cabin.jpg', pos: '50% 60%',
    summary: 'A weekend cabin on a wooded lot above the lake: one long room in charred cedar under a single pitched roof.',
    body: [
      'The lot slopes 30 feet to the water through old oaks, and we moved the cabin twice on paper to keep every one of them. It sits on twelve steel piers, so the roots and the ground cover run underneath.',
      'One long room holds the kitchen, the table and the fire. A sleeping loft sits under the ridge, and a screened porch at the west end faces the sunset over the lake.',
    ],
    scope: ['Architecture', 'Interiors', 'Site planning'],
  },
];

export const PARTNERS = [
  { name: 'Nora Hollis', role: 'Director, lead architect', mail: 'nora@hod.example', img: 'team-nora.jpg', since: 'At hod since 2000', note: 'Leads the public buildings. Grew up in the studio and still keeps her mother’s drafting stool.' },
  { name: 'Daniel Okafor', role: 'Partner, interiors', mail: 'daniel@hod.example', img: 'team-daniel.jpg', since: 'At hod since 2012', note: 'Runs the interiors studio and the furniture shop. Draws every handrail at full size.' },
  { name: 'Mei Arakawa', role: 'Senior architect', mail: 'mei@hod.example', img: 'team-mei.jpg', since: 'At hod since 2015', note: 'Heritage buildings and acoustics. Led the Pilsen School of Music from survey to opening night.' },
];

export const ROSTER = [
  { name: 'Theo Brandt', role: 'Project architect' },
  { name: 'Lucía Ferrer', role: 'Project architect' },
  { name: 'Marcus Bell', role: 'Technical lead' },
  { name: 'Priya Raman', role: 'Architect' },
  { name: 'Jonah Lutz', role: 'Architect' },
  { name: 'Kofi Mensah', role: 'Architect' },
  { name: 'Ines Kowalczyk', role: 'Interior designer' },
  { name: 'Elsa Nyberg', role: 'Interior designer' },
  { name: 'Sam Whitfield', role: 'Model shop' },
  { name: 'Hannah Ostrowski', role: 'Studio manager' },
  { name: 'Ruth Hollis', role: 'Founder, Fridays only' },
  { name: 'Marten Ode', role: 'Founder, 1936 to 2019' },
];

export const VALUES = [
  {
    k: 'site + light',
    lead: 'Every building starts with a week on the site, not a week at a desk.',
    body: 'Before we draw anything we measure the light at four times of day, count the trees worth keeping and knock on the neighbours’ doors. The sawtooth roof at Lakeview came out of that week.',
  },
  {
    k: 'craft + repair',
    lead: 'We choose materials that age well and that a local trade can fix.',
    body: 'Brick, oak, lime plaster, steel windows with replaceable seals. We keep a list of forty Chicago fabricators we have worked with for over ten years, and we visit the shop before anything is made.',
  },
  {
    k: 'people + time',
    lead: 'The partner at your first meeting is the one on site at handover.',
    body: 'No hand-offs to a delivery team. We take on eleven projects a year so the person who sketched your building is the one who answers the phone ten years later.',
  },
];

export const AWARDS = [
  { y: '2024', a: 'Design Excellence Award, AIA Chicago', p: 'Lakeview Branch Library' },
  { y: '2024', a: 'Adaptive Reuse Award, Landmarks Illinois', p: 'Kinzie Foundry Offices' },
  { y: '2023', a: 'Best Public Building, Chicago Architecture Biennial', p: 'Lakeview Branch Library' },
  { y: '2022', a: 'Residential Honor Award, AIA Illinois', p: 'Kimbark House' },
  { y: '2021', a: 'Interiors Honoree, Best of Year', p: 'Astor Street Apartment' },
];

export const SUBJECTS = ['New building', 'Renovation', 'Interiors only', 'Press', 'Careers'] as const;
export type Subject = (typeof SUBJECTS)[number];
export const BUDGETS = ['Under $500k', '$500k to $2M', '$2M to $10M', 'Over $10M', 'Not sure yet'];
```

### `src/hod.css`

```css
/* HOD: quiet paper page, one thin grotesk, one deep red used only for the giant letters and tiny dots. */
.hd {
  --paper: var(--hd-color-paper, #f4f2ee); --paper2: var(--hd-color-paper2, #ebe8e2); --ink: var(--hd-color-ink, #111); --g1: var(--hd-color-g1, #5f5d58); --g2: var(--hd-color-g2, #9a9791); --g3: var(--hd-color-g3, #cbc8c1); --red: var(--hd-color-red, #d52b2b);
  --pad: var(--hd-space-pad, clamp(1.25rem, 6.25vw, 5.6rem));
  --disp: var(--hd-font-disp, var(--hd-display), 'Helvetica Neue', Arial, sans-serif);
  --txt: var(--hd-font-txt, var(--hd-text), 'Helvetica Neue', Arial, sans-serif);
  background: var(--paper); color: var(--ink); font-family: var(--txt); font-size: 15px; line-height: 1.5;
  -webkit-font-smoothing: antialiased; overflow-x: clip; min-height: 100vh;
}
.hd *, .hd *::before, .hd *::after { box-sizing: border-box; }
.hd img { display: block; max-width: 100%; }
.hd a { color: inherit; text-decoration: none; }
.hd button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
:where(.hd) :where(h1, h2, h3, h4, p, ul, ol, dl, dd, figure, blockquote) { margin: 0; padding: 0; }
:where(.hd) :where(ul, ol) { list-style: none; }
.hd :focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.hd small { font-size: 11px; letter-spacing: .03em; }
.hd section { position: relative; }
.hd [id] { scroll-margin-top: 56px; }

.hd-h2 { font-family: var(--disp); font-weight: 300; font-size: clamp(2.1rem, 4.6vw, 4.4rem); line-height: 1.02; letter-spacing: -.025em; }
.hd-p { max-width: 30rem; color: var(--g1); margin-top: 1.5rem; }
.hd-link { font-size: 13px; border-bottom: 1px solid currentColor; padding-bottom: 1px; }
.hd-link:hover { color: var(--g1); }

/* section head: "01 /" left, label right */
.hd-sh { display: flex; justify-content: space-between; font-size: 11px; letter-spacing: .04em; margin-bottom: clamp(2.5rem, 6vw, 5rem); }

/* pills: white, never black or blue; no glow */
.hd-pill { display: inline-flex; align-items: center; height: 48px; padding: 0 28px; border-radius: 999px; font-size: 14px; border: 1px solid var(--ink); transition: background .3s, color .3s, border-color .3s; }
.hd-pill.is-paper { background: #fff; color: var(--ink); }
.hd-pill.is-white { background: #fff; color: var(--ink); border-color: #fff; }
.hd-pill:hover { background: var(--paper2); }
.hd-pill.is-white:hover { background: var(--paper); }

/* progress + back to top */
.hd-prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 90; pointer-events: none; }
.hd-prog i { display: block; height: 100%; background: var(--ink); transform-origin: 0 50%; transform: scaleX(0); }
.hd-top { position: fixed; right: 22px; bottom: 22px; z-index: 70; width: 56px; height: 56px; border-radius: 50%; background: #fff; opacity: 0; transform: translateY(14px) scale(.9); pointer-events: none; transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1); }
.hd-top.is-on { opacity: 1; transform: none; pointer-events: auto; }
.hd-top svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.hd-top span { position: absolute; inset: 7px; border-radius: 50%; background: var(--ink); color: #fff; display: grid; place-items: center; }

/* header */
.hd-head { position: fixed; top: 0; left: 0; right: 0; z-index: 60; height: 56px; padding-inline: var(--pad); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(8px); font-size: 11px; letter-spacing: .04em; }
.hd-head-c { display: flex; gap: clamp(1rem, 2.2vw, 2.2rem); text-transform: uppercase; }
.hd-head-c a { color: var(--g1); transition: color .2s; position: relative; }
.hd-head-c a.is-on, .hd-head-c a:hover { color: var(--ink); }
.hd-head-c a.is-on::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 1px; background: var(--ink); }
.hd-head-r { justify-self: end; }
.hd-head-r:hover { text-decoration: underline; text-underline-offset: 3px; }
.hd-head-btn { display: none; justify-self: end; font-size: 11px; letter-spacing: .04em; }

.hd-menu { position: fixed; inset: 0; z-index: 100; background: var(--paper); padding: 0 var(--pad) 2rem; display: flex; flex-direction: column; }
.hd-menu-bar { height: 56px; display: flex; align-items: center; justify-content: space-between; font-size: 11px; letter-spacing: .04em; }
.hd-menu nav { margin-top: 3rem; display: flex; flex-direction: column; gap: .2rem; }
.hd-menu nav button { text-align: left; font-family: var(--disp); font-weight: 300; font-size: clamp(2.4rem, 12vw, 3.6rem); letter-spacing: -.03em; line-height: 1.12; display: flex; align-items: baseline; gap: 1rem; }
.hd-menu nav small { color: var(--g2); font-family: var(--txt); font-size: 11px; width: 1.6rem; }
.hd-menu-foot { margin-top: auto; display: grid; gap: .3rem; color: var(--g1); font-size: 14px; }

/* hero */
.hd-hero { padding-top: 56px; }
.hd-hrow { display: grid; grid-template-columns: 1fr 1fr 1fr; padding: 1.1rem var(--pad) 0; font-size: 11px; letter-spacing: .04em; }
.hd-hrow span:nth-child(2) { text-align: center; }
.hd-hrow span:nth-child(3) { text-align: right; }
.hd-title { position: relative; margin-top: clamp(3rem, 8vw, 7.5rem); font-family: var(--disp); font-weight: 300; font-size: clamp(3.3rem, 10.4vw, 11rem); line-height: .96; letter-spacing: -.035em; }
.hd-hl { display: block; overflow: hidden; padding-bottom: .04em; }
.hd-hl-in { display: block; will-change: transform; }
.hd-hl-a { margin-left: calc(var(--pad) + 8vw); }
.hd-hl-b { margin-left: calc(var(--pad) + 19vw); }
.hd-title sup { font-size: .26em; font-weight: 300; vertical-align: top; position: relative; top: .55em; margin-left: .16em; letter-spacing: 0; }
.hd-hnote { position: absolute; right: var(--pad); top: 12%; font-family: var(--txt); font-weight: 400; font-size: clamp(.8rem, 1.25vw, 1.15rem); line-height: 1.3; letter-spacing: 0; text-align: left; }
.hd-hphoto { margin-top: clamp(1.5rem, 3vw, 3rem); height: clamp(18rem, 46vw, 40rem); overflow: hidden; }
.hd-hphoto img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 62%; will-change: transform; }

/* about */
.hd-about { padding: clamp(6rem, 11vw, 10rem) var(--pad) clamp(4rem, 8vw, 7rem); }
.hd-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem var(--pad); max-width: 62rem; }
.hd-cols h3 { font-weight: 400; font-size: 1.15rem; margin-bottom: 1.6rem; }
.hd-cols p { max-width: 24rem; font-size: 14px; line-height: 1.55; color: var(--ink); }
.hd-statement { margin-top: clamp(5rem, 11vw, 10rem); font-family: var(--disp); font-weight: 300; font-size: clamp(1.9rem, 4.4vw, 4.2rem); line-height: 1.12; letter-spacing: -.025em; max-width: 21em; }
.hd-stats { margin-top: clamp(4rem, 8vw, 7rem); display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.hd-stats dt { font-family: var(--disp); font-weight: 300; font-size: clamp(2rem, 3.4vw, 3.2rem); letter-spacing: -.03em; line-height: 1; }
.hd-stats dd { margin-top: .6rem; font-size: 12px; color: var(--g1); max-width: 12rem; }
.hd-collage { position: relative; margin-top: clamp(5rem, 10vw, 9rem); height: clamp(34rem, 62vw, 62rem); }
.hd-collage figure { position: absolute; margin: 0; }
.hd-collage img { width: 100%; height: 100%; object-fit: cover; will-change: transform; }
.hd-collage figure > img { position: relative; }
.hd-col-a { left: 0; top: 0; width: 38%; aspect-ratio: 4/5; }
.hd-col-b { right: 0; top: 14%; width: 30%; aspect-ratio: 2/3; }
.hd-collage figure { overflow: visible; }
.hd-collage figure img { overflow: hidden; }
.hd-collage figcaption { margin-top: .7rem; font-size: 11px; color: var(--g1); }
.hd-col-a, .hd-col-b { display: flex; flex-direction: column; }
.hd-col-a img, .hd-col-b img { flex: 1; min-height: 0; }
.hd.is-anim .hd-col-a, .hd.is-anim .hd-col-b { overflow: hidden; }

/* works */
.hd-works { padding: clamp(5rem, 9vw, 8rem) var(--pad) clamp(5rem, 9vw, 8rem); }
.hd-works-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; margin-bottom: clamp(3rem, 6vw, 5rem); }
.hd-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
.hd-chips button { height: 38px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--g3); font-size: 13px; transition: border-color .25s, background .25s; display: inline-flex; align-items: center; gap: .35rem; }
.hd-chips button sup { font-size: 9px; color: var(--g2); }
.hd-chips button:hover { border-color: var(--ink); }
.hd-chips button.is-on { background: #fff; border-color: var(--ink); }
.hd-wlist { position: relative; }
.hd-wlist ul { position: relative; }
.hd-wrow-li { border-top: 1px solid var(--g3); }
.hd-wrow-li:last-child { border-bottom: 1px solid var(--g3); }
.hd-wrow { row-gap: 0; align-content: center; display: grid; grid-template-columns: 4.5rem minmax(0, 1fr) 15rem minmax(0, .55fr); align-items: center; width: 100%; text-align: left; min-height: 6.4rem; padding: 1rem 0; color: var(--g2); transition: color .35s; }
.hd-wrow-li.is-on .hd-wrow { color: var(--ink); }
.hd-wrow-no { font-size: 11px; }
.hd-wrow-nm { font-family: var(--disp); font-weight: 300; font-size: clamp(1.5rem, 2.9vw, 2.9rem); letter-spacing: -.025em; line-height: 1.05; max-width: 14em; }
.hd-wrow-pl { grid-column: 4; font-size: 13px; }
.hd-wrow-ky { grid-column: 4; font-size: 11px; margin-top: .15rem; }
.hd-wrow { grid-template-areas: "no nm . pl" "no nm . ky"; }
.hd-wrow-no { grid-area: no; } .hd-wrow-nm { grid-area: nm; } .hd-wrow-pl { grid-area: pl; } .hd-wrow-ky { grid-area: ky; margin-top: 0; }
.hd-circle { position: absolute; z-index: 2; left: calc(4.5rem + (100% - 4.5rem - 15rem) * .55); top: 0; width: 13rem; height: 13rem; border-radius: 50%; overflow: hidden; pointer-events: none; background: var(--paper2); }
.hd-circle img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.22); transition: opacity .5s, transform .9s cubic-bezier(.2,.8,.2,1); }
.hd-circle img.is-on { opacity: 1; transform: scale(1); }
.hd-wcount { margin-top: 1.4rem; font-size: 12px; color: var(--g1); }

/* project view */
.hd-pv-wrap { position: fixed; inset: 0; z-index: 110; }
.hd-pv { position: absolute; inset: 0; overflow-y: auto; background: var(--paper); visibility: hidden; overscroll-behavior: contain; }
.hd-pv[data-ready] { visibility: visible; }
.hd-pv-bar { position: sticky; top: 0; z-index: 3; height: 56px; padding-inline: var(--pad); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(8px); font-size: 11px; letter-spacing: .04em; }
.hd-pv-bar button { justify-self: end; }
.hd-pv-hero { height: min(76vh, 52vw); overflow: hidden; }
.hd-pv-hero img { width: 100%; height: 100%; object-fit: cover; animation: hd-pv-in 1.4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes hd-pv-in { from { transform: scale(1.12); } to { transform: none; } }
.hd-pv-body { padding: clamp(3rem, 6vw, 5rem) var(--pad); display: grid; grid-template-columns: 1.3fr 1fr; gap: 3rem var(--pad); }
.hd-pv-kind { font-size: 11px; letter-spacing: .04em; text-transform: uppercase; color: var(--g1); }
.hd-pv-title h2 { font-family: var(--disp); font-weight: 300; font-size: clamp(2.4rem, 5.6vw, 5.6rem); line-height: 1; letter-spacing: -.03em; margin-top: 1.2rem; }
.hd-pv-sum { margin-top: 1.8rem; max-width: 34rem; font-size: 1.1rem; line-height: 1.45; }
.hd-pv-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 1.4rem 1.5rem; align-content: start; }
.hd-pv-meta dt { font-size: 11px; color: var(--g2); text-transform: uppercase; letter-spacing: .04em; }
.hd-pv-meta dd { margin-top: .25rem; font-size: 14px; }
.hd-pv-text { grid-column: 2; display: grid; gap: 1rem; font-size: 14px; color: var(--g1); line-height: 1.6; }
.hd-pv-text p { max-width: 32rem; }
.hd-pv-scope b { font-weight: 400; color: var(--ink); margin-right: .6rem; }
.hd-pv-foot { padding: 2rem var(--pad) 3rem; display: flex; justify-content: space-between; align-items: center; gap: 2rem; flex-wrap: wrap; border-top: 1px solid var(--g3); margin-inline: var(--pad); padding-inline: 0; }
.hd-pv-next { text-align: left; display: grid; gap: .3rem; }
.hd-pv-next span { font-family: var(--disp); font-weight: 300; font-size: clamp(1.4rem, 2.6vw, 2.4rem); letter-spacing: -.02em; }
.hd-pv-next:hover span { color: var(--g1); }
.hd-pv-foot-r { display: flex; align-items: center; gap: 1.8rem; }
.hd-sweep { position: absolute; inset: 0; z-index: 5; background: var(--ink); color: var(--paper); visibility: hidden; display: flex; align-items: center; overflow: hidden; pointer-events: none; clip-path: inset(100% 0 0 0); }
.hd-sweep-row { white-space: pre; font-family: var(--disp); font-weight: 300; font-size: clamp(3.4rem, 11vw, 11rem); letter-spacing: -.035em; line-height: 1; will-change: transform; }

/* hook band A: full-bleed dark photograph with centred statement */
.hd-band { height: clamp(32rem, 62vw, 50rem); overflow: hidden; display: grid; place-items: center; text-align: center; color: #fff; background: #222; }
.hd-band-img { position: absolute; inset: -10% 0; width: 100%; height: 120%; object-fit: cover; object-position: 50% 60%; filter: brightness(.6); }
.hd-band-in { position: relative; display: grid; justify-items: center; gap: 1.6rem; padding: 0 var(--pad); }
.hd-band-in h2 { font-family: var(--disp); font-weight: 300; font-size: clamp(2.4rem, 6.4vw, 6rem); line-height: 1; letter-spacing: -.03em; }
.hd-band-in small { letter-spacing: .06em; opacity: .85; }

/* values */
.hd-val { padding: clamp(5rem, 9vw, 8rem) 0 0; }
.hd-val-head { padding-inline: var(--pad); }
.hd-val-stage { display: grid; }
.hd-vitem { padding: 0 var(--pad) clamp(4rem, 9vw, 6rem); display: grid; gap: 1.6rem; overflow: hidden; }
.hd-vrow { white-space: pre; font-family: var(--disp); font-weight: 300; font-size: clamp(3.4rem, 17vw, 6rem); letter-spacing: -.035em; line-height: 1; color: var(--ink); }
.hd-vfig { aspect-ratio: 4/3; overflow: hidden; }
.hd-vfig img { width: 100%; height: 100%; object-fit: cover; }
.hd-vtxt small { color: var(--g1); }
.hd-vtxt h3 { margin-top: 1rem; font-family: var(--disp); font-weight: 300; font-size: 1.6rem; line-height: 1.12; letter-spacing: -.02em; }
.hd-vtxt p { margin-top: 1rem; color: var(--g1); font-size: 14px; }
.hd.is-pin .hd-val { padding: 0; height: 100vh; overflow: hidden; }
.hd.is-pin .hd-val-head { position: absolute; top: 5rem; left: 0; right: 0; z-index: 6; margin: 0; }
.hd.is-pin .hd-val-head .hd-sh { margin: 0; }
.hd.is-pin .hd-val-stage { position: absolute; inset: 0; display: block; }
.hd.is-pin .hd-vitem { position: absolute; inset: 0; padding: 0; display: block; overflow: visible; }
.hd.is-pin .hd-vfig { position: absolute; z-index: 1; right: var(--pad); top: 19vh; width: 30vw; height: 52vh; aspect-ratio: auto; }
.hd.is-pin .hd-vrow { position: absolute; z-index: 3; left: 0; top: 50%; translate: 0 -50%; font-size: 17vw; padding-bottom: .06em; }
.hd.is-pin .hd-vtxt { position: absolute; z-index: 4; left: var(--pad); bottom: 8vh; width: min(32rem, 40vw); }
.hd.is-pin .hd-vtxt h3 { font-size: clamp(1.4rem, 2vw, 2rem); }

/* giant red letters */
.hd-letters { background: #d5d7d5; height: 78vh; overflow: hidden; display: flex; align-items: center; }
.hd-letters::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(0,0,0,.14) 1px, transparent 1px); background-size: 25% 100%; background-position: 0 0; pointer-events: none; }
.hd-lt-grid span { position: absolute; z-index: 3; font-size: 10px; letter-spacing: .04em; line-height: 1.35; color: #222; }
.hd-lt-grid .c1 { left: var(--pad); top: 5.5rem; } .hd-lt-grid .c2 { left: calc(var(--pad) + 25%); top: 5.5rem; }
.hd-lt-grid .c3 { right: var(--pad); top: 5.5rem; text-align: right; }
.hd-lt-grid .c4 { left: var(--pad); bottom: 1.6rem; } .hd-lt-grid .c5 { right: var(--pad); bottom: 1.6rem; text-align: right; }
.hd-lt-grid .dot { position: absolute; z-index: 3; width: 7px; height: 7px; border-radius: 50%; background: var(--red); left: calc(var(--pad) + 25% - 3px); bottom: 1.8rem; }
.hd-lt-track { position: relative; z-index: 2; display: flex; flex-wrap: wrap; justify-content: center; padding-inline: var(--pad); font-family: var(--disp); font-weight: 400; color: var(--red); font-size: 24vw; line-height: .8; letter-spacing: -.05em; will-change: transform; }
.hd-lt-track .sp { width: .3em; }
.hd.is-anim .hd-lt-track { flex-wrap: nowrap; justify-content: flex-start; padding-inline: 0; font-size: 100vw; width: max-content; }
.hd.is-pin .hd-letters { height: 100vh; }
.hd.is-pin .hd-lt-track { font-size: 82vh; }

/* history */
.hd-hist { padding: clamp(6rem, 10vw, 9rem) var(--pad); }
.hd-hist-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem var(--pad); align-items: start; }
.hd-hist-l figure { margin-top: clamp(2rem, 4vw, 3.5rem); width: 62%; aspect-ratio: 4/3; overflow: hidden; }
.hd-hist-l img { width: 100%; height: 100%; object-fit: cover; }
.hd-tl { padding-top: .5rem; }
.hd-tl button { display: flex; width: 100%; align-items: center; justify-content: space-between; text-align: left; padding: .7rem 0; }
.hd-tl-y { font-family: var(--disp); font-weight: 300; font-size: clamp(2.2rem, 4vw, 3.8rem); letter-spacing: -.03em; color: var(--g2); transition: color .3s; line-height: 1.1; }
.hd-tl li.is-open .hd-tl-y, .hd-tl button:hover .hd-tl-y { color: var(--ink); }
.hd-tl-pm { position: relative; width: 14px; height: 14px; }
.hd-tl-pm::before, .hd-tl-pm::after { content: ''; position: absolute; background: currentColor; left: 0; right: 0; top: 6.5px; height: 1px; transition: transform .35s; }
.hd-tl-pm::after { transform: rotate(90deg); }
.hd-tl li.is-open .hd-tl-pm::after { transform: rotate(0); }
.hd-tl-b { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s cubic-bezier(.2,.8,.2,1); }
.hd-tl li.is-open .hd-tl-b { grid-template-rows: 1fr; }
.hd-tl-b p { overflow: hidden; max-width: 26rem; color: var(--g1); font-size: 14px; }
.hd-tl li.is-open .hd-tl-b p { padding-bottom: 1rem; }

/* services */
.hd-serv { padding: clamp(5rem, 9vw, 8rem) 0; }
.hd-serv .hd-sh { padding-inline: var(--pad); }
.hd-srow { overflow: hidden; padding-block: .3rem; }
.hd-srow-in { display: flex; flex-wrap: wrap; align-items: center; gap: 0; width: auto; padding-inline: var(--pad); }
.hd.is-anim .hd-srow-in { flex-wrap: nowrap; width: max-content; }
.hd-sw { display: flex; align-items: center; gap: clamp(1rem, 2.4vw, 2.6rem); font-family: var(--disp); font-weight: 300; font-size: clamp(3.2rem, 11.5vw, 13rem); letter-spacing: -.035em; line-height: 1.02; white-space: nowrap; margin-right: clamp(1rem, 2.4vw, 2.6rem); }
.hd-sw img { height: .52em; width: 1.05em; object-fit: cover; border-radius: 4px; flex: none; }
.hd-slist { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.4rem var(--pad); padding: clamp(3rem, 6vw, 5rem) var(--pad) 0; }
.hd-slist h3 { font-weight: 400; font-size: 1.05rem; }
.hd-slist p { margin-top: .6rem; font-size: 13px; color: var(--g1); max-width: 20rem; }
.hd-tease { padding: clamp(4rem, 8vw, 7rem) var(--pad) 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2rem; }
.hd-tease button { text-align: left; display: grid; gap: .25rem; align-content: start; }
.hd-tease img { width: 100%; aspect-ratio: 4/3; object-fit: cover; margin-bottom: .6rem; transition: opacity .3s; }
.hd-tease button:hover img { opacity: .82; }
.hd-tease span { font-size: 14px; }
.hd-tease small { color: var(--g1); }

/* team */
.hd-team { padding: clamp(5rem, 9vw, 8rem) var(--pad); }
.hd-partners { margin-top: clamp(3rem, 6vw, 5rem); display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem 1.5rem; }
.hd-pt-img { aspect-ratio: 4/5; overflow: hidden; margin-bottom: 1.2rem; background: var(--paper2); }
.hd-pt-img img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
.hd-pt h3 { font-family: var(--disp); font-weight: 300; font-size: 1.6rem; letter-spacing: -.02em; }
.hd-pt-role { margin-top: .3rem; font-size: 12px; color: var(--g1); }
.hd-pt-note { margin-top: .9rem; font-size: 13px; max-width: 22rem; }
.hd-pt .hd-link { display: inline-block; margin-top: .9rem; }
.hd-roster { margin-top: clamp(2.5rem, 5vw, 4rem); }
.hd-roster-b { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s cubic-bezier(.2,.8,.2,1); }
.hd-roster-b.is-open { grid-template-rows: 1fr; }
.hd-roster-b ul { overflow: hidden; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem 1.5rem; }
.hd-roster-b.is-open ul { padding-top: 1.8rem; }
.hd-roster-b li { font-size: 14px; display: grid; }
.hd-roster-b li small { color: var(--g1); }

/* recognition */
.hd-aw { padding: clamp(3rem, 6vw, 5rem) var(--pad) clamp(5rem, 9vw, 8rem); }
.hd-aw-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem var(--pad); align-items: start; }
.hd-aw-big { font-family: var(--disp); font-weight: 300; font-size: clamp(2rem, 3.6vw, 3.4rem); line-height: 1.05; letter-spacing: -.03em; }
.hd-aw ul { display: grid; gap: 1.1rem; margin-bottom: 1.6rem; }
.hd-aw li { display: grid; grid-template-columns: 3.4rem 1fr; gap: 0 .5rem; font-size: 14px; }
.hd-aw li small { color: var(--g2); padding-top: .2em; }
.hd-aw li em { grid-column: 2; font-style: normal; color: var(--g1); font-size: 12px; }

/* quote */
.hd-quote { padding: clamp(5rem, 9vw, 8rem) var(--pad) clamp(5rem, 9vw, 8rem); overflow: hidden; }
.hd-quote blockquote { max-width: 62rem; }
.hd-qtext { font-family: var(--disp); font-weight: 300; font-size: clamp(1.9rem, 4vw, 3.8rem); line-height: 1.12; letter-spacing: -.025em; color: var(--ink); }
.hd.is-anim .hd-qtext .hd-w, .hd.is-anim .hd-statement .hd-w { color: var(--g3); }
.hd-quote footer { margin-top: 2rem; font-size: 12px; color: var(--g1); }
.hd-qphotos { margin-top: clamp(3rem, 6vw, 5rem); display: flex; gap: .8rem; width: max-content; }
.hd-qphotos img { width: clamp(6.5rem, 11vw, 10rem); aspect-ratio: 1; object-fit: cover; }

/* hook band B */
.hd-hook { padding: clamp(5rem, 9vw, 8rem) var(--pad); background: var(--paper2); display: grid; justify-items: center; gap: 1.6rem; text-align: center; }
.hd-hook h2 { font-family: var(--disp); font-weight: 300; font-size: clamp(2.4rem, 6vw, 5.6rem); line-height: 1; letter-spacing: -.03em; }
.hd-hook small { letter-spacing: .06em; color: var(--g1); }

/* contact */
.hd-contact { padding: clamp(5rem, 9vw, 8rem) var(--pad); }
.hd-contact-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 3rem var(--pad); align-items: start; }
.hd-addr { margin-top: 3rem; display: grid; gap: 1.4rem; font-size: 14px; }
.hd-addr small { display: block; color: var(--g2); margin-bottom: .2rem; }
.hd-addr a:hover { text-decoration: underline; text-underline-offset: 3px; }
.hd-form { display: grid; gap: 1.6rem; }
.hd-form fieldset { border: 0; padding: 0; margin: 0; display: grid; gap: .9rem; }
.hd-form legend { font-size: 12px; color: var(--g1); margin-bottom: .9rem; padding: 0; }
.hd-f2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1.6rem; }
.hd-form label { display: grid; gap: .5rem; font-size: 12px; color: var(--g1); }
.hd-form input, .hd-form select, .hd-form textarea { font: inherit; font-size: 15px; color: var(--ink); background: transparent; border: 0; border-bottom: 1px solid var(--g2); border-radius: 0; padding: .55rem 0; width: 100%; }
.hd-form textarea { resize: vertical; min-height: 6rem; }
.hd-form input:focus, .hd-form select:focus, .hd-form textarea:focus { outline: none; border-color: var(--ink); }
.hd-form [aria-invalid="true"] { border-color: var(--red); }
.hd-form em { font-style: normal; color: var(--red); font-size: 12px; }
.hd-form-end { display: flex; align-items: center; gap: 1.4rem; flex-wrap: wrap; font-size: 12px; color: var(--g1); }
.hd-done h3 { font-family: var(--disp); font-weight: 300; font-size: clamp(2rem, 3.4vw, 3.2rem); letter-spacing: -.03em; }
.hd-done p { margin: 1rem 0 1.4rem; color: var(--g1); max-width: 28rem; }

/* footer */
.hd-foot { border-top: 1px solid var(--g3); padding: clamp(3.5rem, 6vw, 5rem) var(--pad) 1.6rem; font-size: 14px; }
.hd-foot-top { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1.3fr; gap: 2.5rem var(--pad); }
.hd-foot-top h4 { font-weight: 400; font-size: 11px; color: var(--g2); letter-spacing: .04em; text-transform: uppercase; margin-bottom: 1rem; }
.hd-foot-top nav, .hd-foot-top > div:not(.hd-foot-b) { display: flex; flex-direction: column; gap: .45rem; align-items: flex-start; }
.hd-foot-top a:hover { text-decoration: underline; text-underline-offset: 3px; }
.hd-foot-name { font-size: 11px; letter-spacing: .04em; margin-bottom: 1rem; }
.hd-foot-b p { color: var(--g1); }
.hd-soc { display: flex; gap: .6rem; margin-top: 1.4rem; }
.hd-soc a { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--g3); display: grid; place-items: center; transition: background .25s, border-color .25s; }
.hd-soc a:hover { background: #fff; border-color: var(--ink); text-decoration: none; }
.hd-foot-bot { margin-top: clamp(3rem, 6vw, 5rem); display: flex; justify-content: space-between; gap: 1rem 2rem; flex-wrap: wrap; font-size: 11px; color: var(--g1); }

/* ───────── tablet and mobile ───────── */
@media (max-width: 1100px) {
  .hd-wrow { grid-template-columns: 3rem minmax(0, 1fr) 12rem minmax(0, .6fr); }
  .hd-circle { width: 10rem; height: 10rem; left: calc(3rem + (100% - 3rem - 12rem) * .6); }
  .hd-hl-a { margin-left: calc(var(--pad) + 4vw); } .hd-hl-b { margin-left: calc(var(--pad) + 11vw); }
}
@media (max-width: 899px) {
  .hd-head { grid-template-columns: 1fr auto; }
  .hd-head-c, .hd-head-r { display: none; }
  .hd-head-btn { display: block; }
  .hd-hrow { font-size: 10px; }
  .hd-hrow span:nth-child(2) { display: none; }
  .hd-hrow { grid-template-columns: 1fr 1fr; }
  .hd-title { font-size: 13.2vw; margin-top: 3.2rem; }
  .hd-hl-a, .hd-hl-b { margin-left: var(--pad); }
  .hd-hl-b { margin-left: calc(var(--pad) + 6vw); }
  .hd-hnote { display: block; position: static; margin: 1.2rem var(--pad) 0 var(--pad); font-size: .85rem; }
  .hd-hphoto { height: 24rem; }
  .hd-cols, .hd-hist-grid, .hd-aw-grid, .hd-contact-grid, .hd-pv-body { grid-template-columns: 1fr; }
  .hd-pv-text { grid-column: auto; }
  .hd-stats { grid-template-columns: 1fr 1fr; gap: 2rem 1.2rem; }
  .hd-collage { height: 38rem; }
  .hd-col-a { width: 62%; } .hd-col-b { width: 44%; top: 38%; }
  .hd-wrow { grid-template-columns: 2.4rem minmax(0, 1fr) 5.8rem; grid-template-areas: "no nm ." "no pl ." "no ky ."; min-height: 5.8rem; row-gap: .1rem; }
  .hd-wrow-pl, .hd-wrow-ky { grid-column: auto; font-size: 12px; }
  .hd-wrow-nm { font-size: 1.45rem; max-width: 13em; }
  .hd-circle { width: 5.2rem; height: 5.2rem; left: auto; right: 0; }
  .hd-pv-hero { height: 50vh; }
  .hd-slist, .hd-tease, .hd-partners { grid-template-columns: 1fr; }
  .hd-tease { grid-template-columns: 1fr 1fr; } .hd-tease button:last-child { display: none; }
  .hd-roster-b ul { grid-template-columns: 1fr 1fr; }
  .hd-f2 { grid-template-columns: 1fr; }
  .hd-foot-top { grid-template-columns: 1fr 1fr; }
  .hd-foot-b { grid-column: 1 / -1; }
  .hd-letters { height: 56vh; }
  .hd-lt-grid .c2, .hd-lt-grid .c5 { display: none; }
  .hd-top { right: 14px; bottom: 14px; width: 50px; height: 50px; }
  .hd-band-in h2 { font-size: 2.6rem; }
  .hd-hist-l figure { width: 100%; }
  .hd-vrow { font-size: 15vw; }
}

/* motion off or reduced: everything simply sits in its final place */
@media (prefers-reduced-motion: reduce) {
  .hd *, .hd *::before, .hd *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
  .hd-top { transition: none; }
}
```

### `src/hod.tsx`

```tsx
'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AWARDS, BUDGETS, FIRM, IMG, KINDS, NAV, PARTNERS, PROJECTS, QUOTE, ROSTER, SERVICES, SOCIALS, STATS, SUBJECTS,
  TIMELINE, VALUES, VALUE_IMG, VALUE_WORD,
  type Kind, type Project, type SectionId, type Subject,
} from './data';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
const src = (f: string) => `${IMG}/${f}`;

/* ───────── small atoms ───────── */
const Words = ({ text, className }: { text: string; className?: string }) => (
  <span className={className} aria-label={text}>
    {text.split(' ').map((w, i) => (<span key={i} className="hd-w" aria-hidden>{w}{' '}</span>))}
  </span>
);

const Pill = ({ href, children, onClick, tone = 'paper' }: { href?: string; children: ReactNode; onClick?: () => void; tone?: 'paper' | 'white' }) =>
  href ? <a className={`hd-pill is-${tone}`} href={href} onClick={onClick}>{children}</a> : <button type="button" className={`hd-pill is-${tone}`} onClick={onClick}>{children}</button>;

function SecHead({ no, label }: { no: string; label: string }) {
  return (
    <div className="hd-sh" data-rv>
      <span>{no} /</span>
      <span>{label}</span>
    </div>
  );
}

function Social({ id }: { id: string }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (id === 'instagram') return <svg {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>;
  if (id === 'linkedin') return <svg {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="2.5" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.5 1-2 2-2s2 .7 2 2.2V16" /></svg>;
  if (id === 'pinterest') return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M11 9.5c1.8-.8 3.6.4 3.3 2.2-.3 1.9-1.6 3-2.6 2.6-.9-.4-.8-1.6-.3-3.3L10 17.5" /></svg>;
  return <svg {...p}><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" /></svg>;
}

/* ───────── scroll progress + back to top ───────── */
function ScrollUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      const foot = document.querySelector('.hd footer');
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
      <div className="hd-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`hd-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#d6d3cc" strokeWidth="2" />
          <circle cx="30" cy="30" r="26" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 30 30)" />
        </svg>
        <span><ArrowUp size={18} strokeWidth={1.6} /></span>
      </button>
    </>
  );
}

/* ───────── header + mobile menu ───────── */
function Header({ active, onMenu }: { active: SectionId | ''; onMenu: () => void }) {
  return (
    <header className="hd-head">
      <a href="#top" className="hd-head-l" aria-label="hod architects, top">HOD ARCHITECTS&copy;</a>
      <nav className="hd-head-c" aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-on' : ''} aria-current={active === n.id ? 'true' : undefined}>{n.label}</a>
        ))}
      </nav>
      <a href="#contact" className="hd-head-r">START A PROJECT</a>
      <button type="button" className="hd-head-btn" onClick={onMenu} aria-haspopup="dialog">MENU</button>
    </header>
  );
}

function Menu({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener('keydown', k); };
  }, [onClose]);
  const jump = (id: string) => { onClose(); setTimeout(() => go(id), 30); };
  return (
    <div className="hd-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="hd-menu-bar">
        <span>HOD ARCHITECTS&copy;</span>
        <button type="button" onClick={onClose} autoFocus>CLOSE</button>
      </div>
      <nav>
        {NAV.map((n, i) => (
          <button key={n.id} type="button" onClick={() => jump(n.id)}><small>{String(i + 1).padStart(2, '0')}</small>{n.label}</button>
        ))}
      </nav>
      <div className="hd-menu-foot">
        <a href={`tel:${FIRM.tel}`}>{FIRM.phone}</a>
        <a href={`mailto:${FIRM.studio}`}>{FIRM.studio}</a>
        <span>{FIRM.street}, {FIRM.floor}<br />{FIRM.city}</span>
      </div>
    </div>
  );
}

/* ───────── works: circle list ───────── */
function Works({ onOpen }: { onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState<Kind | 'All'>('All');
  const list = useMemo(() => PROJECTS.filter((p) => filter === 'All' || p.kind === filter), [filter]);
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const hover = useRef(false);
  const ul = useRef<HTMLUListElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const cur = list.find((p) => p.id === activeId) ?? list[0];

  // move the circle to the active row
  useEffect(() => {
    const c = circle.current; const u = ul.current;
    if (!c || !u || !cur) return;
    const row = u.querySelector<HTMLElement>(`[data-id="${cur.id}"]`);
    if (!row) return;
    const y = row.offsetTop + row.offsetHeight / 2 - c.offsetHeight / 2;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) gsap.set(c, { y }); else gsap.to(c, { y, duration: 0.7, ease: 'power3.out', overwrite: true });
  }, [cur, list]);

  // scroll chooses the active row when the pointer isn't over the list
  useEffect(() => {
    const u = ul.current; if (!u) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hd-wrow-li').forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => { if (s.isActive && !hover.current) setActiveId(li.dataset.id!); } });
      });
    }, u);
    const t = setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => { ctx.revert(); clearTimeout(t); };
  }, [list]);

  return (
    <section id="works" className="hd-works">
      <SecHead no="02" label="SELECTED WORKS" />
      <div className="hd-works-top" data-rv>
        <h2 className="hd-h2">Six buildings we would<br />show you first.</h2>
        <div className="hd-chips" role="group" aria-label="Filter works by type">
          {(['All', ...KINDS] as const).map((k) => (
            <button key={k} type="button" aria-pressed={filter === k} className={filter === k ? 'is-on' : ''} onClick={() => { setFilter(k); setActiveId((PROJECTS.find((p) => k === 'All' || p.kind === k) ?? PROJECTS[0]).id); }}>
              {k}<sup>{k === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.kind === k).length}</sup>
            </button>
          ))}
        </div>
      </div>
      <div className="hd-wlist" onMouseLeave={() => { hover.current = false; }}>
        <div className="hd-circle" ref={circle} aria-hidden>
          {PROJECTS.map((p) => (<img key={p.id} src={src(p.img)} alt="" loading="lazy" className={cur?.id === p.id ? 'is-on' : ''} style={{ objectPosition: p.pos }} />))}
        </div>
        <ul ref={ul} aria-live="polite">
          {list.map((p) => (
            <li key={p.id} data-id={p.id} className={`hd-wrow-li ${cur?.id === p.id ? 'is-on' : ''}`}>
              <button type="button" className="hd-wrow" onMouseEnter={() => { hover.current = true; setActiveId(p.id); }} onFocus={() => setActiveId(p.id)} onClick={() => onOpen(p.id)} aria-label={`Open project: ${p.name}`}>
                <span className="hd-wrow-no">{p.no}</span>
                <span className="hd-wrow-nm">{p.name}</span>
                <span className="hd-wrow-pl">{p.place}</span>
                <span className="hd-wrow-ky">{p.kind}, {p.year}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="hd-wcount">Showing {list.length} of {PROJECTS.length}. Click a title to open the project.</p>
      </div>
    </section>
  );
}

/* ───────── project view (panel with sliding name row) ───────── */
function ProjectView({ id, tick, onClose, onStep, onContact }: { id: string; tick: number; onClose: () => void; onStep: (d: 1 | -1) => void; onContact: () => void }) {
  const [shown, setShown] = useState<string | null>(null);
  const sweep = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const target = PROJECTS[idx];
  const p = PROJECTS.find((x) => x.id === shown) ?? target;

  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener('keydown', k); };
  }, [onClose]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) { setShown(id); panel.current?.scrollTo(0, 0); return; }
    const s = sweep.current; const r = row.current;
    if (!s || !r) return;
    const tl = gsap.timeline();
    gsap.set(s, { autoAlpha: 1, clipPath: 'inset(100% 0 0 0)' });
    gsap.set(r, { x: () => window.innerWidth * 0.55 });
    tl.to(s, { clipPath: 'inset(0% 0 0 0)', duration: 0.65, ease: 'power4.inOut' })
      .to(r, { x: () => -r.scrollWidth * 0.5, duration: 1.5, ease: 'none' }, 0)
      .call(() => { setShown(id); panel.current?.scrollTo(0, 0); }, undefined, 0.7)
      .to(s, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power4.inOut' }, 0.8)
      .set(s, { autoAlpha: 0 });
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const rowText = Array.from({ length: 4 }, () => target.name).join('  /  ');
  return (
    <div className="hd-pv-wrap" role="dialog" aria-modal="true" aria-label={`Project: ${p.name}`}>
      <div className="hd-pv" ref={panel} data-ready={shown ? '1' : undefined}>
        <div className="hd-pv-bar">
          <span>{p.no} / {String(PROJECTS.length).padStart(2, '0')}</span>
          <span className="hd-pv-bar-n">{p.name}</span>
          <button type="button" onClick={onClose} autoFocus>CLOSE</button>
        </div>
        <div className="hd-pv-hero"><img src={src(p.img)} alt={`${p.name}, ${p.place}`} style={{ objectPosition: p.pos }} /></div>
        <div className="hd-pv-body">
          <div className="hd-pv-title">
            <p className="hd-pv-kind">{p.kind} &middot; {p.year}</p>
            <h2>{p.name}</h2>
            <p className="hd-pv-sum">{p.summary}</p>
          </div>
          <dl className="hd-pv-meta">
            {([['Place', p.place], ['Client', p.client], ['Area', p.area], ['Status', p.status], ['Lead', p.lead]] as const).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <div className="hd-pv-text">
            {p.body.map((t, i) => <p key={i}>{t}</p>)}
            <p className="hd-pv-scope"><b>Scope</b> {p.scope.join(', ')}</p>
            <p className="hd-pv-scope"><b>Team</b> {p.team}</p>
          </div>
        </div>
        <div className="hd-pv-foot">
          <button type="button" className="hd-pv-next" onClick={() => onStep(1)}>
            <small>NEXT PROJECT</small><span>{next.name}</span>
          </button>
          <div className="hd-pv-foot-r">
            <button type="button" className="hd-link" onClick={() => onStep(-1)}>Previous</button>
            <Pill onClick={onContact}>Start a similar project</Pill>
          </div>
        </div>
      </div>
      <div className="hd-sweep" ref={sweep} aria-hidden>
        <div className="hd-sweep-row" ref={row}>{rowText}</div>
      </div>
    </div>
  );
}

/* ───────── enquiry form ───────── */
function Enquiry() {
  const [subject, setSubject] = useState<Subject>('New building');
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') ?? '').trim(); const email = String(f.get('email') ?? '').trim(); const msg = String(f.get('msg') ?? '').trim();
    const er: Record<string, string> = {};
    if (name.length < 2) er.name = 'Please add your name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) er.email = 'Please enter a valid email.';
    if (msg.length < 10) er.msg = 'Tell us a little more, at least a sentence.';
    setErr(er);
    if (Object.keys(er).length === 0) setDone(name.split(' ')[0]);
  };
  const to = subject === 'Press' ? FIRM.press : subject === 'Careers' ? FIRM.jobs : FIRM.budget;
  return (
    <section id="contact" className="hd-contact">
      <SecHead no="08" label="PROJECT ENQUIRY" />
      <div className="hd-contact-grid">
        <div className="hd-contact-l" data-rv>
          <h2 className="hd-h2">Tell us about<br />the site.</h2>
          <p className="hd-p">Partners read every enquiry within two working days. Send a street address and one sentence, that is enough to begin.</p>
          <ul className="hd-addr">
            <li><small>STUDIO</small>{FIRM.street}, {FIRM.floor}<br />{FIRM.city}</li>
            <li><small>CALL</small><a href={`tel:${FIRM.tel}`}>{FIRM.phone}</a><br />{FIRM.hours}</li>
            <li><small>WRITE</small><a href={`mailto:${to}`}>{to}</a></li>
          </ul>
        </div>
        {done ? (
          <div className="hd-done" role="status" data-rv>
            <h3>Thank you, {done}.</h3>
            <p>Your enquiry ({subject.toLowerCase()}) is with the partners. Expect a reply from {to} within two working days.</p>
            <button type="button" className="hd-link" onClick={() => { setDone(null); setErr({}); }}>Send another</button>
          </div>
        ) : (
          <form className="hd-form" onSubmit={submit} noValidate data-rv>
            <fieldset>
              <legend>I would like to talk about</legend>
              <div className="hd-chips">
                {SUBJECTS.map((s) => (<button key={s} type="button" aria-pressed={subject === s} className={subject === s ? 'is-on' : ''} onClick={() => setSubject(s)}>{s}</button>))}
              </div>
            </fieldset>
            <div className="hd-f2">
              <label>Name<input name="name" autoComplete="name" aria-invalid={!!err.name} placeholder="Your name" />{err.name && <em role="alert">{err.name}</em>}</label>
              <label>Email<input name="email" type="email" autoComplete="email" aria-invalid={!!err.email} placeholder="you@example.com" />{err.email && <em role="alert">{err.email}</em>}</label>
            </div>
            <label>Budget
              <select name="budget" defaultValue={BUDGETS[4]}>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
            </label>
            <label>About the project
              <textarea name="msg" rows={4} aria-invalid={!!err.msg} placeholder="Where is the site, what is there now, what would you like?" />{err.msg && <em role="alert">{err.msg}</em>}
            </label>
            <div className="hd-form-end">
              <button type="submit" className="hd-pill is-paper">Send enquiry</button>
              <span>We never share your details.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

/* ───────── page ───────── */
export function Hod() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<SectionId | ''>('');
  const [menu, setMenu] = useState(false);
  const [view, setView] = useState<{ id: string; tick: number } | null>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [moreAwards, setMoreAwards] = useState(false);
  const [moreTeam, setMoreTeam] = useState(false);

  const openProject = useCallback((id: string) => setView((v) => ({ id, tick: (v?.tick ?? 0) + 1 })), []);
  const closeProject = useCallback(() => {
    const el = document.querySelector('.hd-pv-wrap');
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.to(el, { autoAlpha: 0, duration: 0.3, onComplete: () => setView(null) });
    else setView(null);
  }, []);
  const step = useCallback((d: 1 | -1) => setView((v) => {
    if (!v) return v;
    const i = PROJECTS.findIndex((p) => p.id === v.id);
    return { id: PROJECTS[(i + d + PROJECTS.length) % PROJECTS.length].id, tick: v.tick + 1 };
  }), []);
  const toContact = useCallback(() => { setView(null); setTimeout(() => go('contact'), 40); }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current; if (!el) return;
    const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s, el);
    const mm = gsap.matchMedia();

    // active section (always on)

    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)' }, (c) => {
      const { motion, wide } = c.conditions as { motion: boolean; wide: boolean };
      if (!motion) return;
      el.classList.add('is-anim');
      if (wide) el.classList.add('is-pin');
      const vw = () => window.innerWidth;

      // hero intro and scroll drift
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro.from('.hd-hl-in', { yPercent: 115, duration: 1.3, stagger: 0.12 })
        .from('.hd-hnote, .hd-hrow', { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.08 }, 0.5)
        .fromTo('.hd-hphoto', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.5, ease: 'power3.inOut' }, 0.35);
      gsap.fromTo('.hd-hphoto img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.hd-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hd-hl-a', { x: () => -vw() * 0.05, ease: 'none', scrollTrigger: { trigger: '.hd-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hd-hl-b', { x: () => vw() * 0.05, ease: 'none', scrollTrigger: { trigger: '.hd-hero', start: 'top top', end: 'bottom top', scrub: true } });

      // generic reveals
      q('[data-rv]').forEach((n) => gsap.from(n, { autoAlpha: 0, y: 28, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%', once: true } }));

      // statement and quote: words darken on scroll (vid1 line fill, vid5 quote)
      q('.hd-fill').forEach((f) => {
        gsap.fromTo(f.querySelectorAll('.hd-w'), { color: '#cbc8c1' }, { color: '#111', stagger: 0.08, ease: 'none', scrollTrigger: { trigger: f, start: 'top 82%', end: 'bottom 48%', scrub: true } });
      });

      // collage at two speeds
      gsap.fromTo('.hd-col-a', { yPercent: 14 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hd-collage', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.hd-col-b', { yPercent: -16 }, { yPercent: 34, ease: 'none', scrollTrigger: { trigger: '.hd-collage', start: 'top bottom', end: 'bottom top', scrub: true } });
      q('.hd-col-a img, .hd-col-b img').forEach((i) => gsap.fromTo(i, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: i, start: 'top bottom', end: 'bottom 30%', scrub: true } }));

      // hook band: image drifts, statement lifts
      q('.hd-band-img').forEach((b) => gsap.fromTo(b, { yPercent: -10, scale: 1.12 }, { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

      // values: sliding word row while the picture swaps (vid2)
      if (wide) {
        const items = q('.hd-vitem');
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.hd-val', start: 'top top', end: '+=300%', pin: true, scrub: 0.6, anticipatePin: 1 } });
        items.forEach((it, i) => {
          const r = it.querySelector('.hd-vrow') as HTMLElement; const fig = it.querySelector('.hd-vfig') as HTMLElement; const tx = it.querySelector('.hd-vtxt') as HTMLElement;
          if (i > 0) { gsap.set(fig, { clipPath: 'inset(100% 0 0 0)' }); gsap.set(tx, { autoAlpha: 0, y: 24 }); }
          // rows run strictly one after the other: the next enters only once the previous has fully left
          tl.fromTo(r, { x: () => (i === 0 ? vw() * 0.06 : vw()) }, { x: () => -r.scrollWidth, ease: 'none', duration: 1 }, i);
          if (i > 0) {
            tl.to(items[i - 1].querySelector('.hd-vtxt'), { autoAlpha: 0, y: -16, duration: 0.08, ease: 'none' }, i - 0.12);
            tl.to(fig, { clipPath: 'inset(0% 0 0 0)', duration: 0.12, ease: 'power2.inOut' }, i - 0.08);
            tl.to(tx, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'none' }, i + 0.02);
          }
        });
        tl.to({}, { duration: 0.01 });
      } else {
        q('.hd-vitem').forEach((it) => gsap.fromTo(it.querySelector('.hd-vrow'), { x: vw() * 0.2 }, { x: -vw() * 0.2, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: true } }));
      }

      // giant red letters sliding across (vid4)
      const track = el.querySelector<HTMLElement>('.hd-lt-track');
      if (track) {
        const dist = () => track.scrollWidth + vw();
        gsap.fromTo(track, { x: () => vw() }, {
          x: () => -track.scrollWidth, ease: 'none',
          scrollTrigger: wide
            ? { trigger: '.hd-letters', start: 'top top', end: () => `+=${dist() * 0.9}`, pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true }
            : { trigger: '.hd-letters', start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true },
        });
      }

      // services: words slide, small photos between (vid5)
      q('.hd-srow').forEach((r, i) => {
        const inn = r.querySelector('.hd-srow-in') as HTMLElement;
        const span = () => Math.max(0, inn.scrollWidth - r.clientWidth);
        gsap.fromTo(inn, { x: () => (i % 2 ? -span() : 0) }, { x: () => (i % 2 ? 0 : -span()), ease: 'none', scrollTrigger: { trigger: r, start: 'top 95%', end: 'bottom 5%', scrub: 0.6, invalidateOnRefresh: true } });
      });

      // team portraits
      q('.hd-pt img').forEach((i) => gsap.fromTo(i, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: i, start: 'top bottom', end: 'bottom 40%', scrub: true } }));

      // quote photos
      gsap.fromTo('.hd-qphotos', { x: () => vw() * 0.1 }, { x: () => -vw() * 0.1, ease: 'none', scrollTrigger: { trigger: '.hd-qphotos', start: 'top bottom', end: 'bottom top', scrub: true } });

      return () => { el.classList.remove('is-anim', 'is-pin'); };
    });

    const navST = NAV.map((n) => ScrollTrigger.create({ trigger: `#${n.id}`, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) setActive(n.id); } }));
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { window.removeEventListener('load', onLoad); navST.forEach((s) => s.kill()); mm.revert(); };
  }, []);

  const t = TIMELINE;
  const row1 = SERVICES.slice(0, 3); const row2 = SERVICES.slice(3);
  return (
    <div className="hd" ref={root} id="top">
      <ScrollUI />
      <Header active={active} onMenu={() => setMenu(true)} />
      {menu && <Menu onClose={() => setMenu(false)} />}

      {/* HERO */}
      <section className="hd-hero">
        <div className="hd-hrow"><span>CHICAGO, ILLINOIS</span><span>ARCHITECTURE &amp; INTERIORS</span><span>SINCE 1971</span></div>
        <h1 className="hd-title">
          <span className="hd-hl hd-hl-a"><span className="hd-hl-in">HOD</span></span>
          <span className="hd-hl hd-hl-b"><span className="hd-hl-in">ARCHITECTS<sup>&copy;</sup></span></span>
          <span className="hd-hnote">architecture &amp;<br />interior design</span>
        </h1>
        <div className="hd-hphoto"><img src={src('hero-house.jpg')} alt="White concrete house with pines and grass" fetchPriority="high" /></div>
      </section>

      {/* 01 STUDIO */}
      <section id="studio" className="hd-about">
        <SecHead no="01" label="ABOUT THE STUDIO" />
        <div className="hd-cols" data-rv>
          <div>
            <h3>Introduction</h3>
            <p>Brick, oak, lime plaster and steel. hod has drawn libraries, houses, foundries and bathhouses in Chicago since 1971, from one floor of a former printworks on Fulton Market. Today 24 architects, interior designers and model makers work in the same building.</p>
          </div>
          <div>
            <h3>Our approach</h3>
            <p>We take on eleven projects a year, so the partner at your first meeting is the one on site at handover. Every building starts with a week on the site, not a week at a desk.</p>
          </div>
        </div>
        <p className="hd-statement hd-fill">
          <Words text="Architecture is verified on site, not on paper. We measure the light, count the trees worth keeping and knock on the neighbours’ doors before we draw a line." />
        </p>
        <dl className="hd-stats" data-rv>
          {STATS.map((s) => (<div key={s.l}><dt>{s.v}</dt><dd>{s.l}</dd></div>))}
        </dl>
        <div className="hd-collage" aria-hidden={false}>
          <figure className="hd-col-a"><img src={src('pines-house.jpg')} alt="House among pines, detail of white wall" loading="lazy" /><figcaption>(A) House among pines</figcaption></figure>
          <figure className="hd-col-b"><img src={src('white-house-dark.jpg')} alt="White house with dark vertical siding" loading="lazy" /><figcaption>(B) Siding study</figcaption></figure>
        </div>
      </section>

      {/* 02 WORKS */}
      <Works onOpen={openProject} />

      {/* HOOK BAND A */}
      <section className="hd-band" aria-label="Start with a site walk">
        <img className="hd-band-img" src={src('shed-night.jpg')} alt="" loading="lazy" />
        <div className="hd-band-in" data-rv>
          <small>OPEN TO NEW SITES</small>
          <h2>Have a site?<br />Let us walk it first.</h2>
          <Pill href="#contact" tone="white">Start a project</Pill>
        </div>
      </section>

      {/* 03 VALUES */}
      <section id="values" className="hd-val">
        <div className="hd-val-head">
          <SecHead no="03" label="HOW WE WORK" />
        </div>
        <div className="hd-val-stage">
          {VALUES.map((v, i) => (
            <article key={v.k} className="hd-vitem">
              <div className="hd-vrow" aria-hidden>{Array.from({ length: 3 }, () => VALUE_WORD[i]).join('  /  ')}</div>
              <figure className="hd-vfig"><img src={src(VALUE_IMG[i])} alt="" loading="lazy" /></figure>
              <div className="hd-vtxt">
                <small>{String(i + 1).padStart(2, '0')} / {String(VALUES.length).padStart(2, '0')} &nbsp; {VALUE_WORD[i].toUpperCase()}</small>
                <h3>{v.lead}</h3>
                <p>{v.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GIANT RED LETTERS */}
      <section className="hd-letters" aria-label="hod, Chicago, 1971">
        <div className="hd-lt-grid" aria-hidden>
          <span className="c1">(A) {FIRM.street}</span>
          <span className="c2">(B) 41.886&deg; N, 87.652&deg; W</span>
          <span className="c3">EST. 1971<br />212 BUILDINGS</span>
          <span className="c4">CHICAGO,<br />ILLINOIS</span>
          <span className="c5">ARCHITECTURE &amp;<br />INTERIORS</span>
          <i className="dot" />
        </div>
        <div className="hd-lt-track" aria-hidden>
          {'HOD 1971'.split('').map((ch, i) => (<span key={i} className={ch === ' ' ? 'sp' : undefined}>{ch}</span>))}
        </div>
      </section>

      {/* 04 HISTORY */}
      <section id="history" className="hd-hist">
        <SecHead no="04" label="THE STUDIO, DECADE BY DECADE" />
        <div className="hd-hist-grid">
          <div className="hd-hist-l" data-rv>
            <h2 className="hd-h2">Fifty-five years,<br />one block of<br />Fulton Market.</h2>
            <figure><img src={src('skyline.jpg')} alt="Chicago skyline across Lake Michigan" loading="lazy" /></figure>
          </div>
          <ol className="hd-tl" data-rv>
            {t.map((r, i) => (
              <li key={r.y} className={open === i ? 'is-open' : ''}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span className="hd-tl-y">{r.y}</span>
                  <span className="hd-tl-pm" aria-hidden />
                </button>
                <div className="hd-tl-b"><p>{r.t}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 SERVICES */}
      <section id="services" className="hd-serv">
        <SecHead no="05" label="WHAT WE DO" />
        {[row1, row2].map((r, ri) => (
          <div key={ri} className="hd-srow" aria-hidden>
            <div className="hd-srow-in">
              {r.map((s, i) => (
                <span key={s.n} className="hd-sw">
                  <span>{s.n.toUpperCase()}</span>
                  {i < r.length - 1 && <img src={src(s.img)} alt="" loading="lazy" />}
                </span>
              ))}
            </div>
          </div>
        ))}
        <ul className="hd-slist" data-rv>
          {SERVICES.map((s) => (<li key={s.n}><h3>{s.n}</h3><p>{s.t}</p></li>))}
        </ul>
        <div className="hd-tease" data-rv>
          {['lakeview', 'kimbark', 'foundry'].map((id) => {
            const p = PROJECTS.find((x) => x.id === id)!;
            return (
              <button key={id} type="button" onClick={() => openProject(id)} aria-label={`Open project: ${p.name}`}>
                <img src={src(p.img)} alt="" loading="lazy" style={{ objectPosition: p.pos }} />
                <span>{p.name}</span><small>{p.kind}, {p.year}</small>
              </button>
            );
          })}
        </div>
      </section>

      {/* 06 TEAM */}
      <section id="team" className="hd-team">
        <SecHead no="06" label="THE PEOPLE" />
        <h2 className="hd-h2" data-rv>The partners you will meet<br />at the first meeting.</h2>
        <div className="hd-partners">
          {PARTNERS.map((p) => (
            <article key={p.name} className="hd-pt" data-rv>
              <div className="hd-pt-img"><img src={src(p.img)} alt={`${p.name}, ${p.role}`} loading="lazy" /></div>
              <h3>{p.name}</h3>
              <p className="hd-pt-role">{p.role}<br />{p.since}</p>
              <p className="hd-pt-note">{p.note}</p>
              <a href={`mailto:${p.mail}`} className="hd-link">{p.mail}</a>
            </article>
          ))}
        </div>
        <div className="hd-roster">
          <button type="button" className="hd-link" aria-expanded={moreTeam} onClick={() => setMoreTeam(!moreTeam)}>{moreTeam ? 'Hide the rest of the studio' : `Meet the rest of the studio (${ROSTER.length})`}</button>
          <div className={`hd-roster-b ${moreTeam ? 'is-open' : ''}`}><ul>{ROSTER.map((r) => (<li key={r.name}>{r.name}<small>{r.role}</small></li>))}</ul></div>
        </div>
      </section>

      {/* 07 RECOGNITION */}
      <section className="hd-aw">
        <SecHead no="07" label="RECOGNITION" />
        <div className="hd-aw-grid" data-rv>
          <p className="hd-aw-big">9 AIA Chicago<br />design awards</p>
          <div>
            <ul>
              {AWARDS.slice(0, moreAwards ? AWARDS.length : 3).map((a) => (<li key={a.a + a.p}><small>{a.y}</small><span>{a.a}</span><em>{a.p}</em></li>))}
            </ul>
            <button type="button" className="hd-link" onClick={() => setMoreAwards(!moreAwards)}>{moreAwards ? 'Show fewer' : `Show all ${AWARDS.length}`}</button>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="hd-quote">
        <blockquote>
          <p className="hd-fill hd-qtext"><Words text={`“${QUOTE.text}”`} /></p>
          <footer data-rv>{QUOTE.who}</footer>
        </blockquote>
        <div className="hd-qphotos" aria-hidden>
          {['kimbark.jpg', 'astor.jpg', 'cabin.jpg', 'pilsen.jpg', 'foundry.jpg', 'library.jpg'].map((f) => (<img key={f} src={src(f)} alt="" loading="lazy" />))}
        </div>
      </section>

      {/* HOOK BAND B */}
      <section className="hd-hook" data-rv>
        <small>ELEVEN PROJECTS A YEAR</small>
        <h2>Yours could be<br />one of them.</h2>
        <Pill href="#contact">Send an enquiry</Pill>
      </section>

      {/* 08 CONTACT */}
      <Enquiry />

      {/* FOOTER */}
      <footer className="hd-foot">
        <div className="hd-foot-top">
          <div className="hd-foot-b">
            <p className="hd-foot-name">HOD ARCHITECTS&copy;</p>
            <p>Architecture and interiors, Chicago since 1971.<br />{FIRM.street}, {FIRM.floor}<br />{FIRM.city}</p>
            <div className="hd-soc">
              {SOCIALS.map((s) => (<a key={s.id} href={s.href} aria-label={s.label}><Social id={s.id} /></a>))}
            </div>
          </div>
          <nav aria-label="Footer"><h4>Studio</h4>{NAV.map((n) => (<a key={n.id} href={`#${n.id}`}>{n.label}</a>))}</nav>
          <div><h4>Work</h4>{KINDS.map((k) => (<a key={k} href="#works">{k}</a>))}</div>
          <div><h4>Write</h4><a href={`mailto:${FIRM.budget}`}>{FIRM.budget}</a><a href={`mailto:${FIRM.press}`}>{FIRM.press}</a><a href={`mailto:${FIRM.jobs}`}>{FIRM.jobs}</a><a href={`tel:${FIRM.tel}`}>{FIRM.phone}</a></div>
        </div>
        <div className="hd-foot-bot">
          <span>&copy; 2026 {FIRM.full}. Illinois design firm license 184-004211.</span>
          <span>{FIRM.hours}</span>
          <span>Privacy &nbsp; Terms &nbsp; Accessibility</span>
        </div>
      </footer>

      {view && <ProjectView id={view.id} tick={view.tick} onClose={closeProject} onStep={step} onContact={toContact} />}
    </div>
  );
}

export type { Project };
```

### `src/tokens.ts`

```ts
import raw from '@pastetaste/hod/tokens.json';
import { compile } from '@pastetaste/dtcg';

/**
 * hod's design tokens, compiled from tokens.json at build time. Edit tokens.json to re-brand.
 * The page applies `cssVars` as an inline style on its root element; .hd in the CSS reads them
 * with the original value as fallback, so nothing changes if a token is deleted.
 */
const compiled = compile(raw as Record<string, unknown>, 'hd');

/** CSS custom properties (--hd-color-…, --hd-font-…), applied on the page root. */
export const cssVars = compiled.cssVars;
```


---

# Part 2 · Calm variant (Möbius specimen), only when asked

Use this only when the person asks for a calmer, simpler or lighter version of Hod. It is the original reworked for Möbius rules (4-pt grid, less motion); section 11 lists what it drops.


## Hod taste — paper, one thin grotesk, one red name (v1.0)

The site feels like a studio monograph on warm paper. Big thin headlines, wide margins, hairlines instead of boxes, and photographs doing most of the talking. One deep red appears only in the giant name letters and a few tiny dots. PasteTaste labels this template "specimen"; for Möbius we use direction **quiet**, because the page is calm, editorial and photo-led, and the photos are the only loud thing on it.
**Fits:** architecture studios, interior designers, design-build firms, developers  ·  **Also works for:** furniture and joinery workshops, landscape designers, photographers or artists with a project archive  ·  **Not for:** shops with a cart, nightlife and events, anything that needs lots of text or has no good photos of its own work

## 0. How this taste works with web-design
- Keeps from web-design: 0 (ask first), 1 (five decisions), 3 (anatomy), 3b base (nav, footer, basics, shape rules), 6 (imagery), 7b (grid + 4-pt spacing), 8 (motion rules + reduced motion), 9 (copy), 10 (never ship), 11 (check + ui-check).
- Replaces: 2 (direction = quiet), 4 (type = this taste's fonts), 5 (colour = this taste's palette). Armin, 11 Dec 2026: a picked taste brings its own fonts and colours; without a picked taste everything stays Möbius.
- Fonts load only from this taste's `fonts/fonts.css` copied into the site. Never Google Fonts or any CDN.
- Quiet means: one orchestrated moment, everything else still. Where the template did more, this file does less (see 11).

## 1. The idea and the signature moment
**Idea:** the studio's name is the building. Plain paper, thin type and real photographs, until the name turns into huge red letters that walk across the screen.
**Signature moment (one per page): the giant letters.** A full-height pinned screen in cool light grey (`--t-stage`). Four thin vertical hairlines split it into quarters. The studio name and founding year ("HOD 1971") sit in red at about 82 vh tall, wider than the screen. While the visitor scrolls through about 90 % of the track's width in extra scroll, the letters slide from the right edge to the left edge. Around them, small 10–12 px notes sit in the corners like a drawing sheet: address, coordinates, "est. year", number of buildings, city. One red dot (7 px) sits on the first hairline at the bottom. Use the real name, year and address of the business. Without a founding year, use the name alone or name plus city.
Everything else on the page is still, or drifts a little with scroll.

## 2. Page anatomy (in this order)
| # | Section | What it does | Taste detail |
|---|---|---|---|
| 1 | Header | Fixed, 56 px. Name left, section links centre, one contact link right. Under 900 px: name + "Menu" | Links 12 px uppercase, tracking .04em, muted; the active section is ink with a 1 px underline. Paper at 92 % + 8 px blur. A 2 px ink progress line sits on top |
| 2 | Hero | A small row (place · discipline · since year), then the name over two lines, then one wide photo | Name is Funnel Display 300 in capitals, line 2 is indented further than line 1, small ® or © as superscript. A two-line note sits top right of the name. Photo is 18–40 rem tall, full width |
| 3 | Studio | Two short text columns ("Introduction", "Our approach"), a large statement, four figures, a two-photo collage | Section head "01 /" left, label right. The statement is 21 em wide max. Figures are 300-weight numbers with a 12 px caption |
| 4 | Works | Filter chips by kind, then a hairline list of projects with a round photo that sits beside the active row | Row: number, name (big, thin), place, kind. Inactive rows muted, active ink. Click opens the project view |
| 5 | Hook band | Dark full-bleed photo with one centred headline and one pill | The only dark block. Photo dimmed to 60 %, text white |
| 6 | Values | Three phrases like "Site + light", each with a photo and a short text | Quiet version: three stacked blocks, each phrase drifts sideways while it crosses the screen. No pin |
| 7 | Giant letters | The signature moment (section 1) | Stage `--t-stage`, letters `--t-accent` |
| 8 | History | Left: thin headline and one photo. Right: accordion of decades | Years are large 300-weight numbers, muted until open. Plus/minus drawn from two 1 px lines |
| 9 | Services | Two rows of service names as huge words with small photos between them, then a three-column list, then three project teasers | Rows drift in opposite directions. Description list is 14 px muted |
| 10 | People and recognition | Three partner portraits (4:5) with role, note, email; an expandable roster; a big award count with a list that opens from three to all | Roster and list open with a grid-rows 0fr to 1fr transition |
| 11 | Quote, closing band, enquiry, footer | One long client quote with a strip of six square photos, a paper-2 band with the closing line and a pill, an enquiry form, a four-column footer | Form fields have only a bottom hairline. Footer starts with a hairline |

**Menu sheet (under 900 px):** full-screen paper dialog with a 56 px bar (name, "Close"), then the section names stacked in Funnel Display 300 at `clamp(38px, 12vw, 58px)` with a small number (01, 02 …) before each, and at the bottom phone, email and address in 14 px muted. Escape and "Close" shut it; page scroll is locked while open.
**Enquiry form:** left, a thin h2 ("Tell us about the site."), one short line of promise and an address list (label 12 px muted, value 14 px). Right, a row of subject chips, name and email side by side, a budget select, a message field, a pill "Send enquiry". Fields have a bottom hairline only, ink on focus; errors are 12 px `--t-accent-text` text under the field with `role="alert"`. On success the form is replaced by "Thank you, <name>." Wire it to a real destination or remove it; never fake a send.
**Footer:** hairline on top, four columns (name and address with social round buttons, section links, work kinds, contact lines), then a bottom line with copyright, hours and legal links. Social buttons are 40 px round, hairline border, white on hover.

**Project view (opens from works or teasers):** a full-screen sheet over the page. Sticky 56 px bar (number / total, name, "Close"). Hero photo, then two columns: title, kind and year, summary on the left; a facts list (place, client, area, status, lead) on the right; body text, scope and team under it. Footer: "Next project" with its name, "Previous" link and a pill "Start a similar project". Escape closes it. It is a dialog: focus moves in, is trapped, and returns to the row on close.

## 3. Type
- **Display: Funnel Display**, weight **300**, capitals only for the hero name and the sliding service words; sentence case everywhere else. Tracking −.025 to −.035em on big sizes. The giant letters use weight 400.
- **Text: Funnel Sans**, weight 400. Body 16 px, line-height 1.5. Small text 14 px (lists, captions), labels 12 px.
- **Labels:** 12 px Funnel Sans, uppercase, tracking .04em, muted. This is the plain overline; there is no mono face. Section heads are "01 /" left and the label right, as plain text.
- **Numerals:** figures, years and project numbers use `font-variant-numeric: tabular-nums` in lists.
- **h3 inside text columns:** Funnel Sans 400, 18 px. Never bold. Never weights above 400 in this taste.
- Sizes (clamp, px; template rem converted):
  - Hero name `clamp(52px, 10.4vw, 176px)`, line-height .96, tracking −.035em
  - Section h2 `clamp(36px, 4.6vw, 72px)`, line-height 1.04, tracking −.025em
  - Statement and quote `clamp(32px, 4.2vw, 68px)`, line-height 1.12
  - Project name in list `clamp(24px, 2.9vw, 48px)`, line-height 1.08
  - Services words `clamp(52px, 11.5vw, 208px)`, line-height 1.04
  - Figures and award count `clamp(32px, 3.4vw, 52px)`, line-height 1
  - Giant letters 82 vh pinned, `24vw` where not pinned
- Text width: 65 ch max for text, 30 rem for short intros.
```css
:root{
  --t-font-display:"Funnel Display","Helvetica Neue",Arial,sans-serif;
  --t-font-text:"Funnel Sans","Helvetica Neue",Arial,sans-serif;
}
```

## 4. Colour
The whole palette is warm paper, one near-black, three greys and one red. Photos bring all other colour.
```css
:root{
  --t-bg:#f4f2ee;        /* paper */
  --t-surface:#ebe8e2;   /* paper 2: closing band, photo placeholders, hover fill */
  --t-ink:#111111;       /* all main text, active states, progress line */
  --t-muted:#5f5d58;     /* body secondary, labels, captions (5.9:1 on bg) */
  --t-faint:#8a8780;     /* large inactive display text and input underlines only (3.2:1) */
  --t-line:#cbc8c1;      /* hairlines and chip borders; never text */
  --t-white:#ffffff;     /* pills and chips fill, round buttons */
  --t-stage:#d5d7d5;     /* the giant-letters screen */
  --t-accent:#d52b2b;    /* giant letters, dots, error underline */
  --t-accent-text:#b42323; /* small red text, e.g. form errors (5.9:1) */
}
```
Light only, by design. The paper page is the taste; a dark set would turn it into a different site. Set `color-scheme: light` on the root so the browser UI does not flip.
- Red is for the giant letters (large, 3.5:1 on the stage, fine for display size), the 7 px dots and error text. Nothing else is red: no links, no buttons, no hover.
- No gradients. The only photo overlay is the 60 % dim on the hook band.
- Pills are white with an ink 1 px border, on paper; hover goes to `--t-surface`. Never black pills, never coloured.
- Text on the dark band is white over the dimmed photo (checked at 60 %; if the photo is bright, dim more).

## 5. Shape and spacing
- Focus ring: 2 px ink outline, 3 px offset, on every pressable thing. On the dark band and the project sweep the ring is white.
- **One family, two shapes.** Photos, panels, stages and bands are square (`--r-box: 0`, `--r-inner: 0`). Everything pressable, and the round photo beside the active work row, is fully round (`--r-control: 999px`). Nothing else gets a radius.
- Control heights: pills 48, filter chips 40, round icon buttons 40, back-to-top 56. Header 56. Touch targets at least 44 on phone (chips get 44 under 900 px).
- Side padding `--t-pad: clamp(20px, 6.25vw, 88px)`. Every section starts and ends on this padding; one left edge.
- Section padding vertical: `clamp(80px, 9vw, 128px)` on desktop, 64–96 on phone. Gaps between a section head and its content: `clamp(40px, 6vw, 80px)`.
- Grid: 12 columns, gutter = `--t-pad` on desktop. Two-text columns max 992 px wide. Hairline lists run the full width, row min-height 104 px (96 on phone).
- Photo ratios: hero 16:7 to 2:1 (min 288 px tall), collage 4:5 and 2:3, services thumbnails 2:1 (height .52 em), partner 4:5, teaser 4:3, quote strip 1:1 (104–160 px).
- Template values off the 4-pt grid were rounded; see 11.

## 6. Motion
- Scroll scrubbing is built in plain JS: one passive scroll listener, one `requestAnimationFrame` per frame, only `transform`, `clip-path`, `opacity` and `color` change. Recompute sizes after `document.fonts.ready` and on resize.
- Easing: out `cubic-bezier(0.16, 1, 0.3, 1)`, in-out `cubic-bezier(0.65, 0, 0.35, 1)`. Micro 160 ms, ui 320 ms, reveal 700 ms, scene 1200 ms.
- **Page load (the only entrance):** the two hero name lines rise from behind their own mask (`translateY(110%)` to 0), 1200 ms, stagger 120 ms. The small rows and note appear with the second line, no movement, 320 ms opacity. The hero photo is visible from the first paint and only settles from `scale(1.08)` to 1 over 1200 ms.
- **Scrubbed (desktop, 900 px and up, scroll writes one CSS variable `--p` from 0 to 1 per section):**
  - Giant letters: pinned, `translateX` from `100vw` to `-100%` of the track. This is the one scene.
  - Hero: lines drift apart ±5 vw while the hero leaves, photo scale 1.08 to 1.
  - Statement and quote: each word goes from `--t-faint` to `--t-ink` in order, 80 ms-equivalent stagger of the progress, over the section's scroll.
  - Collage: the two photos move at different speeds (±10–30 % of their own height).
  - Values phrases and services rows drift sideways, services rows in opposite directions. Small, no pin.
  - Quote photo strip moves ±10 vw.
- **Works list:** the round photo moves to the active row in 700 ms (ease out). Its image cross-fades 500 ms and scales 1.2 to 1. Hover sets the active row; on touch and phone the active row is the one at 58 % of the viewport height.
- **Project view:** a dark sweep (ink with the project name repeated, in paper) covers the screen bottom to top in 650 ms with `inset()` clip, the name slides left over 1500 ms, then the sweep leaves upward in 700 ms. The sheet is ready underneath. Hero photo inside eases from `scale(1.12)` in 1200 ms.
- Accordion (history, roster, awards): `grid-template-rows` 0fr to 1fr in 500 ms, plus/minus line rotates in 320 ms.
- **Still:** header, text columns, stats, lists, team, form, footer. No fade-up on blocks. A photo may enter once with a clip `inset(8% 0 0 0)` to 0 over 700 ms, never opacity from 0.
- **Reduced motion:** no scrub, no pin. Letters stage shows the full name in one line, wrapped and centred at 24 vw, static. Words are all ink. Rows and phrases sit in place, services words wrap. Sweep is skipped. Smooth scroll is off.
- **Under 900 px:** no pin, no scrub, no parallax. Every scene is its stacked, static version (see 8). Under 768 px nothing moves except the project-view sweep, accordions and menu.

## 7. Imagery
- Photos load lazily except the hero (`fetchpriority="high"`). Give every image `width` and `height` so the pinned and scrubbed sections never jump when photos arrive.
- Real photographs of the studio's own built work. Natural daylight, no HDR glow, no people posing in front. Overcast or low raking light is best. Materials in close-ups: brick, concrete, oak, plaster, steel.
- Colour: neutral to warm, slightly low saturation, so the paper stays the loudest colour. One night photo (lit windows, dark sky) for the hook band.
- Crops: keep a per-project focal point (`object-position`) in the data so the key part of a building is never cut. Crop, never stretch.
- Spots: hero (wide, house or facade, 2:1), collage A (4:5) and B (2:3), each project (4:3, shown in the circle, the sheet hero and the teaser), values (4:3), history (4:3), services thumbnails (2:1), portraits (4:5), quote strip (1:1), hook band (wide, night).
- Captions: "(A) House among pines" style, 12 px muted, under collage photos only.
- Example prompt for a stand-in only when the owner has no photo yet: "Documentary architecture photograph, white board-formed concrete house among pine trees, overcast daylight, soft shadows, no people, wide framing, muted colours, 35 mm look." Mark any generated image as a placeholder.
- Never use an illustration or a drawn stand-in for a building.

## 8. Signature moves (how to build them)
1. **Giant letters pinned scene.** Visitor sees red letters crossing a grey screen. Build: a tall wrapper (`height: calc(100vh + 0.9 * trackWidth)`), inside it a `position: sticky; top: 0; height: 100vh` stage. The track is `display: flex; width: max-content; font-size: 82vh; line-height: .8; letter-spacing: -.05em; white-space: nowrap`. A scroll listener (rAF, passive) computes `p` from the wrapper's position and sets `track.style.transform = translate3d(...)` from `100vw` to `-trackWidth`. The grid lines are a `linear-gradient(to right, rgba(0,0,0,.14) 1px, transparent 1px)` with `background-size: 25% 100%`. Corner notes are absolutely placed 12 px text. Reduced motion and under 900 px: no sticky; track wraps, 24 vw, centred, 78 vh high stage becomes 56 vh with the middle and right-bottom notes hidden. The text is `aria-hidden`; give the section an `aria-label` with the name, city and year.
2. **Works list with the round photo.** Visitor sees a thin list; the photo sits beside whichever row they hover or scroll to. Build: a `ul` of hairline rows (grid: 72 / 1fr / 240 / .55fr) and one absolutely positioned 208 px round `div` with stacked `img`s; set its `top` to the active row's centre; rows show a muted colour unless `.is-on`. Filter chips are real `button`s with `aria-pressed`; showing a count (small superscript) is optional. Under 900 px: circle 80 px at the right edge of the row, grid becomes number / name+place+kind / space.
3. **Words that darken.** Visitor sees a large statement fill from grey to black while reading. Build: split the text into word `span`s (keep the full text in an `aria-label` on the parent, words `aria-hidden`); on scroll map section progress to a word index and set `color` per word. Start colour is `--t-faint`, never lighter, so the text is always readable. Reduced motion and phone: all words `--t-ink` from the start.
4. **Full-screen project view.** Visitor clicks a row and the name sweeps across in ink, then a sheet with the project opens. Build: a fixed `inset: 0` dialog with `role="dialog" aria-modal="true"`, scroll inside it, `overscroll-behavior: contain`, lock page scroll. The sweep is a fixed ink layer animated with `clip-path: inset(100% 0 0 0)` to `inset(0)` to `inset(0 0 100% 0)` while a `white-space: pre` row of the name translates. Previous and next switch the content without closing. Reduced motion: no sweep, sheet appears at once. Phone: facts stack above the text.
5. **Sliding service words.** Visitor sees two huge rows of words with small photos in between, moving against each other. Build: each row is `overflow: hidden`, inner `display: flex; width: max-content`, moved with `translateX` from scroll progress (row 1 to the left, row 2 to the right, travel = inner width minus viewport). Real service text sits under it in a normal list, so the sliding rows are `aria-hidden`. Reduced motion and phone: rows wrap and sit still.

## 9. Fitting it to another business
The anatomy order stays; swap the nouns, the photos and the one scene's text. Keep the quiet rules the same for every business.
- **Interior designer, one person:** drop the partners and roster; show one portrait and a letter-style text. Giant letters become the surname. Works list of 4 to 6 rooms; the project view shows only a photo gallery, a one-line brief and materials.
- **Furniture and joinery workshop:** works list becomes "pieces" with kind = type (table, shelf, bench) and a "made in" year. Giant letters are the workshop name; the corner notes become wood species and workshop address. Hook band photo: the workshop at night with a light on.
- **Landscape or garden designer:** replace "Site + light" values with seasons or planting principles; letters carry the name and a latitude. Photos are wider and greener than the template's, but the paper, the thin type and the single red stay. Pick a different single accent only if the owner approves.

## 10. Never with this taste
- No more than two photos side by side in one row, except the quote strip.
- No second accent colour, and red on nothing but the giant letters, dots and error text.
- No bold type. Funnel at 300 and 400 only.
- No black, blue or tinted pills; no pill "eyebrow" label above a heading. Pills are for buttons and filters only.
- No cards with shadows, no boxed sections, no rounded photos. Hairlines and white space instead.
- No fade-up on blocks, no more than one pinned scene, no parallax under 900 px.
- No stock photos, no illustrations of buildings, no generated "perfect" renders presented as real work.
- No sparkle icons, no grain, no gradients, no dot-matrix fonts.
- No invented awards, years, counts, clients or team members: placeholders the owner must fill.

## 11. Changes from the PasteTaste original (what we reworked)
- Tokens renamed from `--hd-*` and `.hd` scope to `--t-*`. Template's greys `g1/g2/g3` became `--t-muted`, `--t-faint`, `--t-line`, plus `--t-stage` (the original used the plain hex `#d5d7d5`) and `--t-accent-text`.
- **Contrast:** the original used `#9a9791` (2.6:1) for small text (section numbers, facts labels, small captions). Small text now uses `--t-muted` (5.9:1); `--t-faint` `#8a8780` (3.2:1) only for large inactive display text and input underlines. Red error text `#d52b2b` (4.5:1, borderline at 12 px) moved to `#b42323`. The word-fill start colour `#cbc8c1` (1.5:1) became `--t-faint`.
- **Removed fade-up:** the original ran a `y: 28`, 1 s fade-up on about every block (`data-rv`). Removed. Only the hero lines and the signature scene move; blocks stay still.
- **One orchestrated moment:** the original pinned both the values scene and the giant letters. Values are now a quiet unpinned drift; the letters are the single pinned scene.
- **Hero photo** was wiped in from fully clipped; it is now visible from first paint (web-design 8: biggest first-screen element never starts empty).
- Section head "01 /" and the small overlines ("OPEN TO NEW SITES") stay plain text; no pill eyebrows were in the original, and chips/CTAs remain the only pills.
- **Dependencies:** gsap and ScrollTrigger replaced by one rAF scroll listener writing CSS variables, `position: sticky` for the pin, and CSS transitions. `lucide-react` was only used for social icons: use four small inline SVGs (1.5 px stroke), or text links. `next/font/google` replaced by the bundled `fonts/fonts.css`.
- **No dark set:** the original has none; we keep light only (section 4).
- **Spacing rounded to the 4-pt grid:** `--pad` max 5.6 rem (89.6 px) to 88 px; chips 38 to 40; type sizes converted from rem to px with 1 px rounding; small text 11 px to 12 px and body 15 px to 16 px (readability). Hero indent in `vw` kept as is (layout, not spacing).
- Radius: 4 px on service thumbnails became 0 so the page is one family (square panels, round controls).
- Breakpoints: all scrubbed and pinned scenes only from 900 px (original also ran parallax on tablets and phones). Under 768 px the original's reveal-on-scroll is gone.
- Header progress line and the back-to-top round button are kept but optional; the button is hidden when reduced motion is on and not needed on short pages.
- **Could not express:** per-letter control of the original's GSAP timeline (letters timed with the viewport height scrub 0.5 s lag) is approximated by a plain rAF scroll mapping; the exact "smoothing" lag is not reproduced.
- The original's demo copy (Chicago, 1971, partners, awards, licence number) is mock data and is never reused. All names, numbers and addresses come from the business or stay clearly marked as placeholders.

## 12. Check before you show it
- Section order matches 2; the signature scene is section 7 and nothing else pins.
- Only one colour besides ink and paper greys, and red shows on letters, dots and error text only. Inspect the page: no other `--t-accent` use.
- Funnel weights in use are 300 and 400 only; no fallback font visible at 1440 or 390 (check `document.fonts`).
- Small text never uses `--t-faint`. Contrast of every muted and faint use measured; error text uses `--t-accent-text`.
- Giant-letters scene: with the real name, the letters are fully visible at some point during the pin and never end up half off screen; at 390 and with reduced motion the name is on one or two lines, readable, nothing clipped.
- Works list: the round photo lines up with the active row after filtering, resizing and fonts loading; filter chips are 44 px on phone; a list with 1 result still looks right.
- Project view: Escape closes it, focus is trapped and returns, page behind does not scroll, previous and next work from the first and last project.
- One pinned scene only. Under 900 px, nothing pins or drifts. Reduced motion: nothing moves, every word is ink.
- No block uses fade-up. The hero photo is visible at first paint. Photos are real (or marked placeholders) with focal points that keep the building in frame.
- Hook band text passes 4.5:1 over the dimmed photo at 1440 and 390.
- Then web-design 11 (five scores, 1440 and 390 screenshots) and `ui-check`, including the menu sheet, the project view and the form errors.
