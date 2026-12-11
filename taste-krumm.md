---
name: taste-krumm
description: Krumm website taste. Default: rebuild the full original Krumm page 1:1 (same layout, sections, motion), only the brand, text and photos change. Calm specimen variant at the end, only on request.
taste: krumm
direction: kinetic
source: PasteTaste template krumm v1.0.0 (pastetaste.com/p/krumm), adapted for Möbius 2026-12-11
fonts: Archivo variable (wght 100-900, wdth 62-125)
---

# Krumm taste

## Part 1 · The full original (default)

Armin, 11 Dec 2026: when someone picks or names Krumm, build **the original Krumm page, the same**: same sections in the same order, same layout, same components, same motion (pinned scenes, floating pieces, reveals, hovers, timings, easings), same sizes and colours. Change only what belongs to the business: name, logo, text, prices, contacts, photos. Do not simplify, do not "improve", do not swap it for the calm variant.

How:
1. Read the original brief (below) and every source file (below). They are the real live page, complete.
2. **React / Next site:** port the files as they are (keep the scoped root class and the CSS file), change only data and text.
   **Plain HTML site:** translate component by component into HTML + CSS + JS with the same structure, numbers, durations, easings and scroll distances. Keep every animation.
3. **Libraries:** the original uses `gsap` (with ScrollTrigger) and `lucide-react` where listed in its imports. Install them from npm into the site's build when the site has one, never from a CDN. Without a build, reproduce the same scroll scenes in your own JS with the same numbers; use inline SVG for icons.
4. **Fonts:** the original loads them via `next/font/google`. Use the same families from this taste's `fonts/` folder in the Tastes app instead (see Fonts below); never Google Fonts or a CDN.
5. **Demo photos:** 8 files, the same ones the live demo uses, are in the Tastes app at `/app-assets/by-id/<Tastes app id>/tastes/krumm/original/images/<file>` (on disk in the app's `static/tastes/krumm/original/images/`). Copy them into the site and keep the file names the code uses; replace them with the business's own photos when they give them (same aspect ratio, crop, never stretch). Source files are also there under `tastes/krumm/original/`.
6. Ignore any step in the brief that installs from the PasteTaste registry, runs `npx`, or downloads from pastetaste.com: everything is here. Keep the brief's interview (section 0) short: ask only what the person has not told you yet, in their language.
7. Check at 1440 and 390 that it looks and moves like the original before you show it.

Fonts: `/app-assets/by-id/<Tastes app id>/tastes/krumm/fonts/fonts.css` plus the `.woff2` files next to it. Find the Tastes app id with `mapi /api/apps`.

### Original brief (PasteTaste, without the registry install section)

### Krumm · Claude Code brief

You are installing **Krumm**, a pastetaste template that is a live page of the pastetaste site (`/p/krumm`), in the user's Next.js project. It is the real current page, not a simplified copy: what you install is what the visitor sees on the demo. Follow this brief exactly. Everything named here exists in the registry and the MCP server; do not invent files, props or tools.

#### 0. First, interview the user (before you change anything)

Install first (section I), download the demo photos (section H) and make sure `/krumm` renders. Then STOP and ask the questions below in ONE short message, in the user's own language. Every question has a safe default: "skip" means keep the demo content for that item. Do not edit anything until you have the answers; then summarise them in at most six lines and ask "ok?".

1. **Brand.** Business name, a one-line description, the site's language (the demo is English) and who the visitors are. The demo brand "Krumm" is written `krumm.tsx` 5×, `data.ts` 11×, `extras.tsx` 6×, `krumm.css` 1×, `app/krumm/page.tsx` 9×; replace every one, including the page title and description in `app/krumm/page.tsx` and the screen-reader headline and alt texts. Other demo facts that are made up and must be replaced or confirmed: "Lea Hofbauer" (7×), "Jonas" (7×), "Tomás Ferreira" (5×), "Gumpendorfer" (2×), "Vienna" (22×), "Wien" (4×), "krumm.example" (3×), "Halle Nord" (4×), "+43 1 905 21 18" (1×).
2. **Logo.** The page has no logo file: the brand is a text wordmark ("Krumm Studio / Motion & identity") in the fixed header, the giant hero type, the "Studio" footer line and the legal bar. Do you have a logo? Give me an SVG or PNG path (or paste the SVG). I will save it as `public/logo.svg` and put it in the header next to or instead of the wordmark; the hero type stays text because it is the signature effect (it is set from `HERO_ROWS` in `data.ts`, one string per row). Without a logo I keep the text wordmark and just change the name.
3. **Images.** The page uses 8 photographs (table in section H). Do you have photos for them? Give me a folder or file paths and tell me what goes where (or let me match them by content). I resize and convert them to WebP (max 2000 px wide), save them under `public/images/krumm/`, and keep the file names the code uses (or update the names in the data file) and the aspect ratio of the slot (crop, never stretch). For images the user does not have I keep the demo photo or, if they prefer, write a ready-to-paste prompt for an image generator that fits section B.
4. **Text.** Paste your own copy, or describe the business in 3–5 sentences and I will rewrite it. All visible text lives in `components/pastetaste/krumm/data.ts`: `BUDGETS` (4 strings); `CLIENTS` (12 entries: name, s); `HERO_ROWS` (wide, tall); `IMG` (text, 8 chars); `INDEX` (12 entries: no, project, client, disc, city, year, text, credits); `NAV` (5 entries: id, l); `NEEDS` (6 strings); `SERVICES` (6 entries: key, name, line, items, time, from); `STATEMENT` (text, 213 chars); `STATS` (4 entries: n, l); `STUDIO` (name, full, line, street, city, coords, email, jobs, phone, phoneHref, est, people); `TAGS` (4 strings); `TEAM` (6 entries: name, role, since); `WHEN` (4 strings); `WORK` (6 entries: id, a, b, client, year, tags, text, img, alt), plus the headings written directly in `krumm.tsx`. I keep each text about as long as the demo so the layout holds. Which sections should I remove or reorder (section E)? Real team, clients, prices, address, email, phone and social links: give me the real ones, otherwise I keep clearly fake placeholders. The brief form (Contact) and the newsletter field (footer) are client-side demos: they validate and show a confirmation but send nothing. Ask the user where submissions should go (an email, a form service, their own API route) and wire it, or remove the form.
5. **Look (optional).** Brand colours and fonts: I change only `components/pastetaste/krumm/tokens.json` (colours, easings, spacing) and the font import in `app/krumm/page.tsx` (`Archivo` as `--km-face`). Some colours are also written as plain hex inside components (extras.tsx: #d9d6cf; extras.tsx: #e5322a); I change those with the token.

Rules: never overwrite the user's own files without showing the change; never invent facts, prices, testimonials, logos or people; keep alt text meaningful; when done, run the build, open desktop (1440) and mobile (390) screenshots and show them.

#### A. Project Description

- **What it is:** the website of a motion and identity studio. One long page: a hero where the studio name is set in giant type that bends and rolls with the scroll, a work drum you scroll through with tag filters, services, numbers and clients, the studio and team, a sortable index of every project, and a brief form.
- **Industry:** Motion design · brand identity · creative studios. **Audience of the site:** Motion, identity and film-title studios, small design agencies and type foundries that want their own site to move like their work
- **Creative direction (taste):** kinetic.
- **Signature moment:** the hero type. "KRUMM STUDIO / BENT ON MOTION" is set in Archivo Extra Condensed Black and warped per letter on a cylinder as you scroll (a founder portrait slides up through it); the same WarpType component returns as the "Make it move" band, and a rolling type (RollType) closes two of the call-to-action bands.
- **What it contains:** 13 sections on one page: header, hero, statement, first call-to-action band, work drum, services, second call-to-action band, numbers and clients, the studio, join band, project index, brief form, footer.

#### B. Art Direction

- **Ground:** warm white paper (`color.paper`), near-black ink (`color.ink`), one signal red (`color.red`). Red carries the display type (hero, section titles), the small corner labels and nav, the scroll-progress line and ring, the stickers and one full-bleed call-to-action band; black type sits in the work drum and the dark band. Greys (`color.grey`, `color.line`, `color.ph`) for secondary text, hairlines and image placeholders.
- **Type:** one family, Archivo, at three widths: wdth 62 / weight 900 for the bent display type and section titles, wdth 100 for text, wdth 112 for the small uppercase corner labels (`km-lab`). No second font, no serif.
- **Labels:** corner labels in small wide caps with numbered section markers "(03) Services". Stickers are rotated text-only pills that wobble with scroll speed; badges are circular text that turns with scroll. No icons except arrows and the back-to-top arrow.
- **Imagery:** real photographs only, all shown in black and white: the stylesheet puts `filter: grayscale(1) contrast(1.06)` on every `.km-photo img`, so colour photos work too and turn monochrome (change that one rule to show colour). Eight images: six work stills, a founder portrait in the hero and a team photograph in the studio section. No illustrations, no stock gradients.
- **Structure:** full-bleed sections with hairline rules, a 12-column feel without visible guides, generous vertical rhythm. The header switches between a light and a dark tone depending on the section under it (`data-tone`).
- **Tone of voice:** short, dry, confident. Headings like "What we bend", "Fourteen people in one long room", "Stills are just slow films."

#### C. Tech Stack

- Next.js 15+ (App Router), React 19, TypeScript. No Tailwind: the page ships its own stylesheet (`krumm.css`), scoped to the root class `.km`, so it does not fight the rest of the project.
- npm: `lucide-react@^1.53.0`. Registry dependency installed with the template: `dtcg` (compiles tokens.json).
- Fonts via `next/font/google` in the page file: `Archivo` as `--km-face`. `next build` downloads Google fonts, so it needs network access.
- No WebGL, no environment variables, no API routes. The brief form (Contact) and the newsletter field (footer) are client-side demos: they validate and show a confirmation but send nothing. Ask the user where submissions should go (an email, a form service, their own API route) and wire it, or remove the form.
- 3 source files, 101 KB; the root component is a client component, the page file is a server component.

#### D. Design Tokens

13 tokens, derived from the custom properties on `.km` in the page's own CSS (`--km-color-paper`, `--km-color-ink`, `--km-color-red`, `--km-color-grey`, `--km-color-line`, `--km-color-ph` …). `tokens.json` (W3C DTCG) is compiled by `src/tokens.ts` and applied as an inline style on the page root; the stylesheet reads them as `--paper: var(--km-color-paper, #f5f4f0)`, so the original value is the fallback. To re-brand, edit `tokens.json`; call `get_tokens` for the live list.

<!-- pt:tokens -->
Prefix `--km-`. Source: `components/pastetaste/krumm/tokens.json` after install.

| Token | CSS variable | Value | Role |
|---|---|---|---|
| `color.paper` | `--km-color-paper` | #f5f4f0 | --paper in krumm.css |
| `color.ink` | `--km-color-ink` | #0e0e0e | --ink in krumm.css |
| `color.red` | `--km-color-red` | #e5322a | --red in krumm.css |
| `color.grey` | `--km-color-grey` | #8c8a84 | --grey in krumm.css |
| `color.line` | `--km-color-line` | #d9d6cf | --line in krumm.css |
| `color.ph` | `--km-color-ph` | #cdcbc5 | --ph in krumm.css |
| `color.ink2` | `--km-color-ink2` | #1b1b1a | --ink2 in krumm.css |
| `font.face` | `--km-font-face` | var(--km-face), Helvetica Neue, Arial, sans-serif | --face in krumm.css |
| `space.gut` | `--km-space-gut` | clamp(16px, 1.67vw, 28px) | --gut in krumm.css |
| `space.hh` | `--km-space-hh` | 62px | --hh in krumm.css |
| `motion.easing.expo` | `--km-motion-easing-expo` | 0.16, 1, 0.3, 1 | --expo in krumm.css |
| `motion.easing.ease` | `--km-motion-easing-ease` | 0.45, 0, 0.15, 1 | --ease in krumm.css |
| `motion.easing.boing` | `--km-motion-easing-boing` | 0.34, 1.56, 0.64, 1 | --boing in krumm.css |
<!-- /pt:tokens -->

Rules when re-branding: keep `red` a single saturated accent that reads on `paper`, on `ink` and as a full-bleed band; keep `paper` warm and light and `ink` close to black (the page is built for contrast, not for a mid-grey look); `line` and `ph` should stay a few percent darker than `paper`. The back-to-top ring in `extras.tsx` draws its two strokes with the literal hex values of `line` and `red`; change them there too.


#### E. Layout & Components

Order on the page, top to bottom. The sections are components inside `krumm.tsx` (only `Krumm` is exported); to remove or reorder one, edit the list returned by `Krumm` at the bottom of that file. Shared pieces (scroll progress, back-to-top, stickers, badges, footer) live in the other source files.

<!-- pt:sections -->
| # | id | File · export | Behaviour |
|---|---|---|---|
| 1 | `header` | `components/pastetaste/krumm/krumm.tsx` · `Header` | Fixed header with brand, section links, live Vienna time and coordinates; switches between light and dark tone by the section under it; full-screen menu on small screens. |
| 2 | `hero` | `components/pastetaste/krumm/krumm.tsx` · `Hero` | Pinned hero: the studio name in giant type that bends per letter on a cylinder as you scroll (WarpType, two rows wide, four rows on phones) and a founder portrait that slides up through it. |
| 3 | `statement` | `components/pastetaste/krumm/krumm.tsx` · `Statement` | Facts column (founded, people, working) and a large statement paragraph whose words light up one by one as it scrolls into view; words marked with asterisks in `STATEMENT` are accented. |
| 4 | `hook-roll` | `components/pastetaste/krumm/krumm.tsx` · `HookRoll` | Paper band: rolling headline (RollType), a sticker, a one-line pitch and a button to the contact form. |
| 5 | `work` | `components/pastetaste/krumm/krumm.tsx` · `Work` | Rolling drum of projects driven by scroll position: rows rotate on a cylinder, the active row opens with image and details, tag filters (Identity, Motion, Campaign, Type) and previous/next controls; keyboard and reduced-motion friendly. |
| 6 | `services` | `components/pastetaste/krumm/krumm.tsx` · `Services` | Six services as an accordion list; a big word drum on the left follows the hovered or open item; each panel has a line, items, typical timeline and a starting price. |
| 7 | `hook-warp` | `components/pastetaste/krumm/krumm.tsx` · `HookWarp` | Dark band with the "Make it move" line bent by WarpType as it passes through the viewport, a sticker and a button. |
| 8 | `numbers` | `components/pastetaste/krumm/krumm.tsx` · `Numbers` | Counting statistics (numbers animate on entry), a rotating text badge and a client list. |
| 9 | `studio` | `components/pastetaste/krumm/krumm.tsx` · `Studio` | Team photograph with captions that drifts with scroll, a lead paragraph, the team list and a hiring link. |
| 10 | `hook-join` | `components/pastetaste/krumm/krumm.tsx` · `HookJoin` | Red band with rolling headline "Pull up a chair." and a mailto button for the open role. |
| 11 | `index` | `components/pastetaste/krumm/krumm.tsx` · `Index` | Sortable table of every project (by year, name or discipline) with expandable rows; collapses to a two-line list on phones. |
| 12 | `contact` | `components/pastetaste/krumm/krumm.tsx` · `Contact` | Brief form: name, email, company, timing, needs as chips, budget as radios and a message; validates inline and shows a confirmation panel. The demo has no backend. |
| 13 | `footer` | `components/pastetaste/krumm/extras.tsx` · `Footer` | Large email link, social glyphs, newsletter field with validation, link columns, address, hours and a legal bar. |
<!-- /pt:sections -->

- Copy and data: `data.ts` (see section 0, question 4). The route file is `app/krumm/page.tsx`.
- The header reads `data-tone` on each section to switch between its light and dark look, so every new section needs `data-tone="light"` (or `hero`).
- `NAV` in `data.ts` drives the header links, the menu and the footer column; the ids must match the section `id`s.

#### F. Motion Specification

- **Language:** BEND: type is geometry. Letters sit on a cylinder and rotate with the scroll; everything else is quiet and uses two curves (an expo-out `motion.easing.expo` for entrances and an ease-in-out `motion.easing.ease` for state changes), plus one springy `boing` for stickers and bouncing reveals.
- **Hero:** WarpType rotates each letter of two rows around the X axis as `--t` (0 to 1, the scroll progress through the pinned hero) advances; an intro plays once on load. The founder portrait translates up through the type.
- **Work drum:** the section is tall; scroll progress `t` becomes a position `p` along the list. Each row is placed on a cylinder (`translateZ(-R) rotateX(-phi) translateZ(R)`), fades with distance and opens its detail when active. Choosing a tag filter jumps back to the start of the drum.
- **Playful layer:** scroll velocity wobbles the stickers, scroll distance turns the round badges, and big headings bounce in once when they enter the viewport.
- **Counters:** the statistics count up when they enter the viewport. A 2 px progress line at the top and a round back-to-top button (visible only near the footer) follow the scroll.
- **Header:** switches tone (light on the dark hero and bands, dark on paper) by measuring which `data-tone` section crosses the top edge on every scroll frame.
- **Reduced motion:** `prefers-reduced-motion: reduce` makes WarpType skip its intro and stay flat (no bend, no spin), stops the badge rotation, the sticker wobble and the bouncing reveals, shows the counters at their final numbers, shortens every CSS transition to a blink and scrolls instantly instead of smoothly. The work drum still follows the scroll position because it is the navigation. All text stays visible.

#### G. Responsive Behavior

- **Desktop > 760 px:** hero type in two long rows, work drum with a wide gap around the active row and the image on the right, services as two columns (word drum and list), studio in two columns, index as a table with a header row.
- **Phone <= 760 px:** hero type in four short rows with deeper bend, header shows the brand and a Menu button that opens a full-screen menu, work drum is narrower with the image strip under the list, the project index collapses to two-line rows, the corner labels get smaller. No horizontal overflow at 390 px (the root clips overflow).
- Breakpoints written in the stylesheet: `max-width: 760px`.

#### H. Media Assets

The registry ships text only, so the 8 demo photographs (1945 KB) are not part of `install_template`. After installing, download them (the list and URLs are also in `components/pastetaste/krumm/images.json`):

```bash
for f in hero.jpg studio.jpg work-1.jpg work-2.jpg work-3.jpg work-4.jpg work-5.jpg work-6.jpg; do curl -fsSL --create-dirs -o "public/images/krumm/$f" "https://pastetaste.com/p/krumm/$f"; done
```

The page degrades gracefully if a file is missing (the frame stays, the image is dropped), but the demo is only complete with them.

| File | Size | Weight | Used in |
|---|---|---|---|
| `hero.jpg` | 2000×1500 | 178 KB | `krumm.tsx` |
| `studio.jpg` | 2000×1334 | 324 KB | `krumm.tsx` |
| `work-1.jpg` | 2000×1334 | 245 KB | `data.ts (entry "halle")` (entry "halle") |
| `work-2.jpg` | 2000×1334 | 310 KB | `data.ts (entry "kalte")` (entry "kalte") |
| `work-3.jpg` | 2000×1334 | 193 KB | `data.ts (entry "volt")` (entry "volt") |
| `work-4.jpg` | 2000×1334 | 273 KB | `data.ts (entry "atlas")` (entry "atlas") |
| `work-5.jpg` | 2000×1334 | 178 KB | `data.ts (entry "sans")` (entry "sans") |
| `work-6.jpg` | 2000×1334 | 245 KB | `data.ts (entry "noise")` (entry "noise") |

All eight photographs are displayed in black and white by the CSS rule `.km-photo img { filter: grayscale(1) contrast(1.06) }`; each `Photo` fades in on load and is dropped if the file is missing. `hero.jpg` and `studio.jpg` show (made-up) people: never keep photographs of people who are not the user's team.

Replace them with the user's own photographs (section 0, question 3). Do not use stock photos from other sites without telling the user.


#### J. Deliverables & Validation

Done means all of the following are true:
- `/krumm` renders with no console errors and no failed requests (all 8 photographs load).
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
import { Archivo } from 'next/font/google';
import { Krumm } from '@pastetaste/krumm/krumm';
import '@pastetaste/krumm/krumm.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/krumm/tokens';

/* One family, three widths: Archivo at wdth 62 / wght 900 for the bent display type, 100 for text, 112 for the corner labels. */
const face = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--km-face', display: 'swap' });

export const metadata: Metadata = {
  title: 'Krumm · Motion & identity studio, Vienna',
  description: 'Motion and identity studio site: bending hero type, a rolling work drum with filters, services, numbers, the studio, a sortable project index and a brief form.',
};

export default function KrummPage() {
  return (
    <div className={face.variable} style={cssVars as CSSProperties}>
      <Krumm />
    </div>
  );
}
```

### `tokens.json`

```json
{
  "$description": "Krumm design tokens (W3C DTCG), derived from the custom properties on .km in the page's CSS by scripts/page-items.mjs.",
  "$extensions": {
    "pastetaste": {
      "template": "krumm",
      "prefix": "km",
      "version": "1.0.0",
      "source": "custom properties on .km"
    }
  },
  "color": {
    "paper": {
      "$type": "color",
      "$value": "#f5f4f0",
      "$description": "--paper in krumm.css"
    },
    "ink": {
      "$type": "color",
      "$value": "#0e0e0e",
      "$description": "--ink in krumm.css"
    },
    "red": {
      "$type": "color",
      "$value": "#e5322a",
      "$description": "--red in krumm.css"
    },
    "grey": {
      "$type": "color",
      "$value": "#8c8a84",
      "$description": "--grey in krumm.css"
    },
    "line": {
      "$type": "color",
      "$value": "#d9d6cf",
      "$description": "--line in krumm.css"
    },
    "ph": {
      "$type": "color",
      "$value": "#cdcbc5",
      "$description": "--ph in krumm.css"
    },
    "ink2": {
      "$type": "color",
      "$value": "#1b1b1a",
      "$description": "--ink2 in krumm.css"
    }
  },
  "font": {
    "face": {
      "$type": "fontFamily",
      "$value": [
        "var(--km-face)",
        "Helvetica Neue",
        "Arial",
        "sans-serif"
      ],
      "$description": "--face in krumm.css"
    }
  },
  "space": {
    "gut": {
      "$type": "dimension",
      "$value": "clamp(16px, 1.67vw, 28px)",
      "$description": "--gut in krumm.css"
    },
    "hh": {
      "$type": "dimension",
      "$value": "62px",
      "$description": "--hh in krumm.css"
    }
  },
  "motion": {
    "easing": {
      "expo": {
        "$type": "cubicBezier",
        "$value": [
          0.16,
          1,
          0.3,
          1
        ],
        "$description": "--expo in krumm.css"
      },
      "ease": {
        "$type": "cubicBezier",
        "$value": [
          0.45,
          0,
          0.15,
          1
        ],
        "$description": "--ease in krumm.css"
      },
      "boing": {
        "$type": "cubicBezier",
        "$value": [
          0.34,
          1.56,
          0.64,
          1
        ],
        "$description": "--boing in krumm.css"
      }
    }
  }
}
```

### `tokens.css`

```css
/* Generated from tokens.json by scripts/page-items.mjs. Reference copy of what the page applies as an inline style. */
.km, .krumm-tokens {
  --km-color-paper: #f5f4f0;
  --km-color-ink: #0e0e0e;
  --km-color-red: #e5322a;
  --km-color-grey: #8c8a84;
  --km-color-line: #d9d6cf;
  --km-color-ph: #cdcbc5;
  --km-color-ink2: #1b1b1a;
  --km-font-face: var(--km-face), "Helvetica Neue", Arial, sans-serif;
  --km-space-gut: clamp(16px, 1.67vw, 28px);
  --km-space-hh: 62px;
  --km-motion-easing-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --km-motion-easing-ease: cubic-bezier(0.45, 0, 0.15, 1);
  --km-motion-easing-boing: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### `content.json`

```json
{
  "brand": {
    "name": "Krumm"
  },
  "note": "This page has no JSON content layer: the copy is TypeScript. Edit components/pastetaste/krumm/data.ts (15 exports) and the few headings written directly in the components.",
  "files": {
    "data": "components/pastetaste/krumm/data.ts",
    "components": [
      "components/pastetaste/krumm/krumm.tsx",
      "components/pastetaste/krumm/extras.tsx"
    ]
  },
  "exports": [
    "BUDGETS (4 strings)",
    "CLIENTS (12 entries: name, s)",
    "HERO_ROWS (wide, tall)",
    "IMG (text, 8 chars)",
    "INDEX (12 entries: no, project, client, disc, city, year, text, credits)",
    "NAV (5 entries: id, l)",
    "NEEDS (6 strings)",
    "SERVICES (6 entries: key, name, line, items, time, from)",
    "STATEMENT (text, 213 chars)",
    "STATS (4 entries: n, l)",
    "STUDIO (name, full, line, street, city, coords, email, jobs, phone, phoneHref, est, people)",
    "TAGS (4 strings)",
    "TEAM (6 entries: name, role, since)",
    "WHEN (4 strings)",
    "WORK (6 entries: id, a, b, client, year, tags, text, img, alt)"
  ]
}
```

### `src/data.ts`

```ts
/* Mock data: Krumm, a motion and identity studio in Vienna (Mariahilf). "Today" is late October 2026. */

export const IMG = '/images/krumm';

export const STUDIO = {
  name: 'Krumm',
  full: 'Krumm Studio',
  line: 'Motion & identity studio',
  street: 'Gumpendorfer Straße 81',
  city: '1060 Wien, Austria',
  coords: '48.1946° N  16.3501° E',
  email: 'hello@krumm.example',
  jobs: 'jobs@krumm.example',
  phone: '+43 1 905 21 18',
  phoneHref: '+4319052118',
  est: 2013,
  people: 14,
};

export const NAV = [
  { id: 'work', l: 'Work' },
  { id: 'services', l: 'Services' },
  { id: 'studio', l: 'Studio' },
  { id: 'index', l: 'Index' },
  { id: 'contact', l: 'Contact' },
];

/** Hero type: two long rows on wide screens, four short rows on phones. */
export const HERO_ROWS = {
  wide: ['KRUMM STUDIO', 'BENT ON MOTION'],
  tall: ['KRUMM', 'STUDIO', 'BENT ON', 'MOTION'],
};

export const STATEMENT =
  'Krumm is a motion and identity studio in *Vienna.* We *bend* type, build brands that *move* and cut title sequences for film, stage and screen. Fourteen people, one rule: if it can stand still, it can also *move.*';

export type Tag = 'Identity' | 'Motion' | 'Campaign' | 'Type';
export const TAGS: Tag[] = ['Identity', 'Motion', 'Campaign', 'Type'];

export type Work = {
  id: string;
  a: string;
  b: string;
  client: string;
  year: number;
  tags: Tag[];
  text: string;
  img: string;
  alt: string;
};

export const WORK: Work[] = [
  {
    id: 'halle',
    a: 'Halle',
    b: 'Nord',
    client: 'Halle Nord, Hamburg',
    year: 2026,
    tags: ['Identity', 'Motion'],
    text: 'Identity for a contemporary dance house. The logotype stretches with the tempo of each season’s programme.',
    img: 'work-1.jpg',
    alt: 'A dancer mid-leap in an empty concrete hall',
  },
  {
    id: 'kalte',
    a: 'Kalte',
    b: 'Stadt',
    client: 'Kaltblut Films',
    year: 2025,
    tags: ['Motion'],
    text: 'Main titles for an eight-part Viennese noir. 92 seconds, shot on a wet rooftop and finished in the edit.',
    img: 'work-2.jpg',
    alt: 'A figure with an umbrella on a rainy cobbled street at night',
  },
  {
    id: 'volt',
    a: 'Volt',
    b: 'Radio',
    client: 'Volt Radio, Berlin',
    year: 2025,
    tags: ['Identity', 'Motion'],
    text: 'Rebrand for an independent station. The wordmark compresses with the loudness of whatever is on air.',
    img: 'work-3.jpg',
    alt: 'A radio host’s hands on a mixing desk in front of a microphone',
  },
  {
    id: 'atlas',
    a: 'Atlas',
    b: 'Run',
    client: 'Atlas Running Co.',
    year: 2024,
    tags: ['Campaign', 'Motion'],
    text: 'Launch campaign for a racing shoe: one film shot at 4 a.m. on the Ringstraße, 40 cut-downs, 6 city posters.',
    img: 'work-4.jpg',
    alt: 'A runner on an empty boulevard at dawn, shot from a low angle',
  },
  {
    id: 'sans',
    a: 'Krumm',
    b: 'Sans',
    client: 'In-house typeface',
    year: 2024,
    tags: ['Type'],
    text: 'Our own variable typeface: nine weights, four widths and a curve axis that bends every letter up to 18°.',
    img: 'work-5.jpg',
    alt: 'A designer in front of large type proofs pinned to a studio wall',
  },
  {
    id: 'noise',
    a: 'Noise',
    b: 'Week',
    client: 'Noise Week, Linz',
    year: 2023,
    tags: ['Campaign', 'Identity', 'Type'],
    text: 'Festival campaign: 300 posters pasted across Linz, each one warped by the waveform of a different act.',
    img: 'work-6.jpg',
    alt: 'A crowd with raised hands under strobe light at a concert',
  },
];

export const SERVICES = [
  {
    key: 'Identity',
    name: 'Brand identity',
    line: 'Logotypes, type systems and rules that hold from a favicon to a twelve-metre banner.',
    items: ['Strategy workshop', 'Logotype and wordmark', 'Type and colour system', 'Brand guidelines'],
    time: '8–14 weeks',
    from: 'from €30k',
  },
  {
    key: 'Motion',
    name: 'Motion systems',
    line: 'How a brand moves: easing, rhythm, transitions and templates your own team can use.',
    items: ['Motion principles', 'Logo animation', 'After Effects and Rive templates', 'Social toolkits'],
    time: '4–8 weeks',
    from: 'from €18k',
  },
  {
    key: 'Titles',
    name: 'Title sequences',
    line: 'Main titles, trailers and idents for film, series and stage, from first board to broadcast master.',
    items: ['Concept boards', 'Typography and edit', 'Animation and compositing', 'Broadcast deliverables'],
    time: '6–12 weeks',
    from: 'from €25k',
  },
  {
    key: 'Type',
    name: 'Custom type',
    line: 'Display faces and variable fonts drawn in-house, licensed or made exclusive to one brand.',
    items: ['Display typefaces', 'Variable fonts', 'Lettering', 'Font engineering'],
    time: '3–9 months',
    from: 'from €22k',
  },
  {
    key: 'Campaigns',
    name: 'Campaigns',
    line: 'Posters, films and cut-downs for launches that need to be seen across a whole city.',
    items: ['Key visual', 'Outdoor and print', 'Film and cut-downs', 'Social roll-out'],
    time: '4–10 weeks',
    from: 'from €35k',
  },
  {
    key: 'Spaces',
    name: 'Exhibition & spatial',
    line: 'Exhibition graphics, wayfinding and screen content for rooms people walk through.',
    items: ['Exhibition graphics', 'Wayfinding', 'Projection and LED content', 'Signage'],
    time: '8–16 weeks',
    from: 'from €40k',
  },
];

export const STATS = [
  { n: 13, l: 'Years bending type in Vienna' },
  { n: 212, l: 'Projects shipped since 2013' },
  { n: 41, l: 'Title sequences for film and series' },
  { n: 27, l: 'International design awards' },
];

export const CLIENTS = [
  { name: 'Halle Nord', s: 'Hamburg' },
  { name: 'Kaltblut Films', s: 'Vienna' },
  { name: 'Volt Radio', s: 'Berlin' },
  { name: 'Atlas Running', s: 'Copenhagen' },
  { name: 'Noise Week', s: 'Linz' },
  { name: 'Salon Rouge', s: 'Vienna' },
  { name: 'Mira Optics', s: 'Zurich' },
  { name: 'Verlag Ostwind', s: 'Leipzig' },
  { name: 'Donau Ballet', s: 'Budapest' },
  { name: 'Fabrik 12', s: 'Graz' },
  { name: 'Filmtage Wien', s: 'Vienna' },
  { name: 'Lumen Bank', s: 'Munich' },
];

export const TEAM = [
  { name: 'Lea Hofbauer', role: 'Founder, creative director', since: 2013 },
  { name: 'Jonas Reiter', role: 'Partner, motion director', since: 2014 },
  { name: 'Mirela Kovač', role: 'Type designer', since: 2017 },
  { name: 'Tomás Ferreira', role: '3D and compositing lead', since: 2019 },
  { name: 'Ida Strand', role: 'Design director, identity', since: 2020 },
  { name: 'Paul Wenger', role: 'Executive producer', since: 2021 },
];

export type Entry = { no: number; project: string; client: string; disc: string; city: string; year: number; text: string; credits: string };

export const INDEX: Entry[] = [
  { no: 1, project: 'Halle Nord', client: 'Halle Nord', disc: 'Identity', city: 'Hamburg', year: 2026, text: 'A stretching logotype, a season poster system and 60 trailers cut from rehearsal footage.', credits: 'Lea Hofbauer, Ida Strand, Jonas Reiter' },
  { no: 2, project: 'Kalte Stadt', client: 'Kaltblut Films', disc: 'Title sequence', city: 'Vienna', year: 2025, text: 'Main titles for an eight-part noir series. Practical rain, macro lenses and one custom stencil face.', credits: 'Jonas Reiter, Tomás Ferreira' },
  { no: 3, project: 'Volt Radio', client: 'Volt Radio', disc: 'Identity', city: 'Berlin', year: 2025, text: 'A variable wordmark that reacts to loudness on air, plus on-air idents and a studio signage kit.', credits: 'Ida Strand, Mirela Kovač' },
  { no: 4, project: 'Atlas Run', client: 'Atlas Running Co.', disc: 'Campaign', city: 'Copenhagen', year: 2024, text: 'Launch film, 40 cut-downs and six city posters for a carbon-plate racing shoe.', credits: 'Lea Hofbauer, Jonas Reiter, Paul Wenger' },
  { no: 5, project: 'Krumm Sans', client: 'In-house', disc: 'Type', city: 'Vienna', year: 2024, text: 'A variable grotesk with nine weights, four widths and a curve axis. Free for students.', credits: 'Mirela Kovač' },
  { no: 6, project: 'Salon Rouge', client: 'Salon Rouge', disc: 'Identity', city: 'Vienna', year: 2023, text: 'Identity, menu and neon for a late-night cabaret in the 7th district.', credits: 'Ida Strand' },
  { no: 7, project: 'Noise Week', client: 'Noise Week', disc: 'Campaign', city: 'Linz', year: 2023, text: '300 wheat-pasted posters, each warped by the waveform of a different act on the line-up.', credits: 'Lea Hofbauer, Mirela Kovač' },
  { no: 8, project: 'Clear Sight', client: 'Mira Optics', disc: 'Motion', city: 'Zurich', year: 2022, text: 'Six product films for a lens maker, shot through their own glass.', credits: 'Tomás Ferreira, Paul Wenger' },
  { no: 9, project: 'Ostwind Classics', client: 'Verlag Ostwind', disc: 'Identity', city: 'Leipzig', year: 2022, text: 'Covers and a type system for a 40-title paperback series.', credits: 'Ida Strand' },
  { no: 10, project: 'Season 21/22', client: 'Donau Ballet', disc: 'Campaign', city: 'Budapest', year: 2021, text: 'Season campaign built from long-exposure photographs of the company in rehearsal.', credits: 'Lea Hofbauer, Jonas Reiter' },
  { no: 11, project: 'Fabrik 12', client: 'Fabrik 12', disc: 'Spatial', city: 'Graz', year: 2020, text: 'Exhibition graphics and wayfinding for a converted steelworks, printed straight onto concrete.', credits: 'Ida Strand, Paul Wenger' },
  { no: 12, project: 'Festival Trailer', client: 'Filmtage Wien', disc: 'Motion', city: 'Vienna', year: 2019, text: 'A 45-second festival trailer animated entirely from scanned film leader.', credits: 'Jonas Reiter, Tomás Ferreira' },
];

export const NEEDS = ['Identity', 'Motion', 'Titles', 'Type', 'Campaign', 'Spatial'];
export const BUDGETS = ['Under €25k', '€25–60k', '€60–120k', '€120k+'];
export const WHEN = ['As soon as possible', 'In the next 3 months', 'Later in 2027', 'Just exploring'];
```

### `src/extras.tsx`

```tsx
'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV, STUDIO } from './data';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const reducedNow = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── scroll progress bar + round back-to-top (only while the footer is in view) ───────── */
export function ScrollUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? clamp(window.scrollY / max, 0, 1) : 0);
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
      <div className="km-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`km-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: reducedNow() ? 'auto' : 'smooth' })}>
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#d9d6cf" strokeWidth="2" />
          <circle cx="30" cy="30" r="26" fill="none" stroke="#e5322a" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 30 30)" />
        </svg>
        <span><ArrowUp size={18} strokeWidth={1.8} /></span>
      </button>
    </>
  );
}

/* ───────── playful layer: scroll velocity wobbles stickers, scroll turns badges, reveals bounce in ───────── */
export function Playful() {
  useEffect(() => {
    if (reducedNow()) return;
    const stk = [...document.querySelectorAll<HTMLElement>('.km-stk')];
    const bdg = [...document.querySelectorAll<HTMLElement>('.km-badge')];
    let last = window.scrollY, v = 0, raf = 0, alive = true;
    const frame = () => {
      if (!alive) return;
      const y = window.scrollY;
      v += ((y - last) - v) * 0.18;
      last = y;
      const w = clamp(v * 0.5, -14, 14);
      for (const el of stk) {
        const base = Number(el.dataset.r || 0);
        el.style.transform = `rotate(${(base + w * (base < 0 ? -1 : 1)).toFixed(2)}deg) translateY(${(w * -0.6).toFixed(2)}px)`;
      }
      for (const el of bdg) el.style.setProperty('--turn', `${(y * 0.12).toFixed(1)}deg`);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // bouncy reveals for the big section titles and short intros that start below the fold
    const sel = '.km-h2, .km-svc-intro, .km-num-intro, .km-studio-lead, .km-contact-h, .km-contact-intro, .km-stats li, .km-hook-foot';
    const els = [...document.querySelectorAll<HTMLElement>(`.km ${sel}`)].filter((e) => e.getBoundingClientRect().top > window.innerHeight * 0.95);
    els.forEach((e, i) => { e.classList.add('km-rv'); e.style.setProperty('--rd', `${(i % 4) * 70}ms`); });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    els.forEach((e) => io.observe(e));
    return () => { alive = false; cancelAnimationFrame(raf); io.disconnect(); els.forEach((e) => e.classList.remove('km-rv', 'is-in')); };
  }, []);
  return null;
}

/** Text-only sticker label: rotated pill that wobbles with scroll velocity (driven by <Playful />). */
export function Sticker({ children, r = -6, tone = 'red', className = '' }: { children: string; r?: number; tone?: 'red' | 'ink' | 'paper'; className?: string }) {
  return <span className={`km-stk km-lab is-${tone} ${className}`} data-r={r} style={{ transform: `rotate(${r}deg)` } as CSSProperties} aria-hidden>{children}</span>;
}

/** Small circular text badge that turns with the page. */
export function Badge({ text, className = '' }: { text: string; className?: string }) {
  const id = `km-bp-${useId().replace(/:/g, '')}`;
  return (
    <svg className={`km-badge ${className}`} viewBox="0 0 120 120" aria-hidden>
      <defs><path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
      <circle cx="60" cy="60" r="58" className="km-badge-bg" />
      <g className="km-badge-ring"><text className="km-badge-t"><textPath href={`#${id}`} startOffset="0" textLength="272" lengthAdjust="spacing">{text}</textPath></text></g>
      <path className="km-badge-ar" d="M46 74 74 46M54 46h20v20" fill="none" strokeWidth="3" />
    </svg>
  );
}

/* ───────── rolling type: letters ride a wave and bulge toward the edges as the band scrolls past ───────── */
export function RollType({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ls = [...el.querySelectorAll<HTMLElement>('.km-rl')];
    const n = ls.length;
    const still = reducedNow();
    let raf = 0;
    const fn = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -60 || r.top > vh + 60) return;
      const p = still ? 0.5 : clamp((vh - r.top) / (vh + r.height), 0, 1);
      const roll = (p - 0.5) * 2;
      ls.forEach((l, j) => {
        const x = n > 1 ? (j / (n - 1)) * 2 - 1 : 0;
        const ph = p * Math.PI * 2.4 + j * 0.42;
        const s = Math.sin(ph);
        const sy = 1 + 0.32 * x * x;
        l.style.transform = `translateY(${(s * 0.09).toFixed(3)}em) rotate(${(s * -5 + x * roll * 6).toFixed(2)}deg) scale(${(1 - 0.06 * x * x).toFixed(3)}, ${sy.toFixed(3)})`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(fn); };
    fn();
    if (!still) { window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on); }
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [text]);
  const words = text.split(' ');
  return (
    <p ref={ref} className={`km-roll ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="km-rw" aria-hidden>{[...w].map((c, j) => <span key={j} className="km-rl">{c}</span>)}</span>
      ))}
    </p>
  );
}

/* ───────── brand glyphs (lucide has none) ───────── */
const G = { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': true } as const;
const SOCIALS = [
  { n: 'Instagram', href: 'https://instagram.com/krumm.studio', g: (
    <svg {...G} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>) },
  { n: 'Behance', href: 'https://behance.net/krummstudio', g: (
    <svg {...G} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5h5.2a2.8 2.8 0 0 1 0 5.6H2.5zM2.5 12.1h6a3 3 0 0 1 0 6H2.5z" /><path d="M14.5 7h6" /><path d="M21.2 14.4h-6.8c0 3.6 5.4 3.8 6.3.7" /><path d="M14.4 14.4a3.4 3.4 0 0 1 6.8 0" /></svg>) },
  { n: 'Vimeo', href: 'https://vimeo.com/krummstudio', g: (
    <svg {...G} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.500 7.500c-.2 2.200-1.600 5-4.200 8.200-2.600 3.300-4.800 4.900-6.300 4.900-1 0-1.800-.9-2.400-2.800L7.100 12.600C6.600 10.800 6.100 9.800 5.500 9.800c-.2 0-.8.400-1.700 1.100L2.800 9.600 5.600 7.100c1.200-1.100 2.200-1.600 2.900-1.700 1.600-.2 2.600.9 2.900 3.300.4 2.600.6 4.200.8 4.800.4 1.800.9 2.700 1.500 2.700.5 0 1.100-.7 2-2 .9-1.300 1.300-2.400 1.400-3 .1-1.100-.3-1.600-1.400-1.600-.5 0-1.100.1-1.700.4 1.100-3.700 3.300-5.500 6.500-5.400 2.400.1 3.500 1.600 3.200 4.500z" /></svg>) },
  { n: 'LinkedIn', href: 'https://linkedin.com/company/krumm-studio', g: (
    <svg {...G} fill="currentColor"><rect x="3.5" y="9.5" width="3.6" height="11" /><circle cx="5.3" cy="5.4" r="2.1" /><path d="M10 9.5h3.4v1.6c.6-1.1 1.900-1.900 3.600-1.900 3.200 0 3.900 2.100 3.900 4.900v6.400h-3.600v-5.600c0-1.400-.1-2.700-1.700-2.700s-2 1.200-2 2.600v5.700H10z" /></svg>) },
];

const COLS: { h: string; links: { l: string; href: string }[] }[] = [
  { h: 'Explore', links: NAV.map((n) => ({ l: n.l, href: `#${n.id}` })) },
  { h: 'Studio', links: [
    { l: 'Careers', href: `mailto:${STUDIO.jobs}` },
    { l: 'Press kit', href: 'mailto:press@krumm.example?subject=Press%20kit' },
    { l: 'Visit us', href: 'https://maps.google.com/?q=Gumpendorfer+Stra%C3%9Fe+81+Wien' },
  ] },
];

export function Footer() {
  const [em, setEm] = useState('');
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', hour: '2-digit', minute: '2-digit', hour12: false });
    const t = () => setTime(f.format(new Date()));
    t();
    const id = window.setInterval(t, 20000);
    return () => window.clearInterval(id);
  }, []);
  const sub = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.trim())) { setBad(true); return; }
    setBad(false);
    setDone(true);
  };
  return (
    <footer className="km-foot" data-tone="light">
      <div className="km-foot-top">
        <div className="km-foot-mail">
          <p className="km-lab">New work, new ideas</p>
          <a className="km-foot-big" href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
          <div className="km-foot-soc" role="list" aria-label="Social media">
            {SOCIALS.map((s) => (
              <a key={s.n} role="listitem" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.n} title={s.n}>{s.g}</a>
            ))}
          </div>
        </div>
        <div className="km-foot-news">
          <p className="km-lab">Studio letter</p>
          <p className="km-foot-newst">One email a month: new films, type experiments and what we are reading. No spam, ever.</p>
          {done ? (
            <p className="km-foot-thanks" role="status"><b>Thank you.</b> The next letter goes to {em.trim()}.</p>
          ) : (
            <form onSubmit={sub} noValidate className={bad ? 'is-bad' : ''}>
              <label className="km-sr" htmlFor="km-news">Email address</label>
              <input id="km-news" type="email" value={em} onChange={(e) => { setEm(e.target.value); setBad(false); }} placeholder="you@studio.com" autoComplete="email" aria-invalid={bad} />
              <button type="submit" className="km-lab">Subscribe</button>
              {bad && <em className="km-err">Please enter a valid email address.</em>}
            </form>
          )}
        </div>
      </div>

      <div className="km-foot-cols">
        {COLS.map((c) => (
          <nav key={c.h} aria-label={c.h}>
            <p className="km-lab">{c.h}</p>
            <ul>{c.links.map((l) => <li key={l.l}><a href={l.href}>{l.l}</a></li>)}</ul>
          </nav>
        ))}
        <div><p className="km-lab">Studio</p><address>{STUDIO.street}<br />{STUDIO.city}<br /><a href={`tel:${STUDIO.phoneHref}`}>{STUDIO.phone}</a></address></div>
        <div><p className="km-lab">Hours</p><p>Mon–Fri, 9:30–18:30<br />Vienna now: {time}<br />Friday crit, 16:00</p></div>
      </div>

      <div className="km-foot-bar km-lab">
        <span>© 2026 Krumm Studio GmbH</span>
        <nav aria-label="Legal"><a href="#" onClick={(e) => e.preventDefault()}>Imprint</a><a href="#" onClick={(e) => e.preventDefault()}>Privacy</a><a href="#" onClick={(e) => e.preventDefault()}>Terms</a><a href="#" onClick={(e) => e.preventDefault()}>Cookies</a></nav>
        <span className="km-foot-mid">Bent on motion since {STUDIO.est}</span>
      </div>
    </footer>
  );
}
```

### `src/krumm.css`

```css
/* Krumm: motion and identity studio, Vienna. Warm white paper, near-black ink, one signal red.
   One family (Archivo) at three widths: 62 for the bent display type, 100 for text, 112 for the corner labels. */
.km {
  --paper: var(--km-color-paper, #f5f4f0);
  --ink: var(--km-color-ink, #0e0e0e);
  --red: var(--km-color-red, #e5322a);
  --grey: var(--km-color-grey, #8c8a84);
  --line: var(--km-color-line, #d9d6cf);
  --ph: var(--km-color-ph, #cdcbc5);
  --face: var(--km-font-face, var(--km-face), 'Helvetica Neue', Arial, sans-serif);
  --gut: var(--km-space-gut, clamp(16px, 1.67vw, 28px));
  --hh: var(--km-space-hh, 62px);
  --expo: var(--km-motion-easing-expo, cubic-bezier(.16, 1, .3, 1));
  --ease: var(--km-motion-easing-ease, cubic-bezier(.45, 0, .15, 1));
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--face);
  font-size: 15px;
  line-height: 1.45;
  font-variation-settings: 'wdth' 100;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}
:where(.km) *, :where(.km) *::before, :where(.km) *::after { box-sizing: border-box; }
:where(.km) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: inherit; letter-spacing: inherit; }
:where(.km) button:disabled { cursor: default; }
:where(.km) a { color: inherit; text-decoration: none; }
:where(.km) ul, :where(.km) ol, :where(.km) dl { list-style: none; margin: 0; padding: 0; }
:where(.km) h1, :where(.km) h2, :where(.km) h3, :where(.km) p, :where(.km) dd, :where(.km) figure, :where(.km) fieldset { margin: 0; font-weight: inherit; }
:where(.km) fieldset { border: 0; padding: 0; min-width: 0; }
:where(.km) legend { padding: 0; }
:where(.km) em, :where(.km) i { font-style: normal; }
:where(.km) img { display: block; }
:where(.km) :focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }
.km [id] { scroll-margin-top: 0; }
html:has(.km) { scroll-behavior: smooth; }
.km ::selection { background: var(--red); color: var(--paper); }

.km-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.km-lab { font-size: 11px; line-height: 1.3; font-weight: 600; letter-spacing: .045em; text-transform: uppercase; font-variation-settings: 'wdth' 112; }
.km-grey { color: var(--grey); }
.km-h2 { font-size: clamp(64px, 9.4vw, 170px); line-height: .8; font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; letter-spacing: -.004em; }
.km-arrow { display: inline-block; flex: none; vertical-align: -2px; }

/* photo + missing-image grey */
.km-photo { position: relative; display: block; overflow: hidden; background: var(--ph); }
.km-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.06); opacity: 0; transition: opacity .7s var(--ease); user-select: none; }
.km-photo img.is-in { opacity: 1; }

/* ───────── header: the four corner labels of the poster ───────── */
.km-head { position: fixed; inset: 0 0 auto; z-index: 60; height: var(--hh); display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; gap: 24px; padding: 16px var(--gut) 0; color: var(--red); transition: background-color .35s var(--ease), color .35s var(--ease); }
.km-head.is-light { background: var(--paper); }
.km-head-brand { display: flex; flex-direction: column; justify-self: start; position: relative; z-index: 2; }
.km-head-brand b { font-weight: 800; }
.km-head-nav { display: flex; gap: 26px; padding-top: 0; }
.km-head-nav a { position: relative; padding-bottom: 3px; }
.km-head-nav a::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: 100% 50%; transition: transform .45s var(--expo); }
.km-head-nav a:hover::after { transform: scaleX(1); transform-origin: 0 50%; }
.km-head-time { justify-self: end; display: flex; flex-direction: column; text-align: right; font-variant-numeric: tabular-nums; }
.km-head-menu { display: none; }
.km-menu { display: none; }

/* ───────── bent type ───────── */
.km-warp { position: absolute; overflow: hidden; color: var(--red); font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; line-height: .8; letter-spacing: -.004em; opacity: 0; transition: opacity .5s var(--ease); pointer-events: none; user-select: none; }
.km-warp.is-ready { opacity: 1; }
.km-wm { position: absolute; top: 0; left: 0; display: block; white-space: pre; visibility: hidden; }
.km-wl { position: absolute; top: 0; left: 0; display: block; font-size: 200%; white-space: pre; transform-origin: 50% 50%; will-change: transform; backface-visibility: hidden; }

/* ───────── hero ───────── */
.km-hero { position: relative; height: 230vh; }
.km-hero-stick { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }
.km-hero-type { inset: 56px 0 46px; font-size: min(16vw, 25.5vh); }
.km-hero-photo { position: absolute; left: 50%; top: 50%; z-index: 2; width: min(30vw, 50vh); aspect-ratio: 4 / 3; transform: translate(-50%, -50%) scale(calc(1 + var(--t, 0) * .22)); }
.km-hero-photo .km-photo { width: 100%; height: 100%; animation: km-open 1.5s var(--expo) .55s both; }
.km-hero-foot { position: absolute; left: var(--gut); right: var(--gut); bottom: 14px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; color: var(--red); animation: km-fade .8s var(--ease) 1.2s both; }
.km-hero-foot a { display: inline-flex; gap: 8px; align-items: center; }
.km-hero-foot a .km-arrow { transition: transform .4s var(--expo); }
.km-hero-foot a:hover .km-arrow { transform: rotate(90deg) translateX(3px) !important; }
.km-hero-foot p:last-child { text-align: right; }
@keyframes km-open { from { clip-path: inset(50% 50% 50% 50%); } to { clip-path: inset(0 0 0 0); } }
@keyframes km-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes km-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

/* ───────── statement ───────── */
.km-intro { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); padding: 128px var(--gut) 150px; border-top: 1px solid var(--line); }
.km-intro-side { grid-column: 1 / 4; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding-top: 10px; }
.km-facts { display: grid; gap: 0; border-top: 1px solid var(--ink); }
.km-facts div { display: grid; grid-template-columns: 90px 1fr; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); align-items: baseline; }
.km-facts dt { color: var(--grey); }
.km-facts dd { font-size: 14px; }
.km-intro-text { grid-column: 4 / 13; font-size: clamp(32px, 4.15vw, 70px); line-height: 1.02; font-weight: 500; letter-spacing: -.03em; text-wrap: pretty; }
.km-intro-text span { opacity: clamp(.13, calc(var(--p, 1) * var(--n) * 1.2 - var(--i)), 1); }
.km-intro-text .is-acc { color: var(--red); }

/* ───────── work drum ───────── */
.km-work { position: relative; height: calc(100vh + (var(--n) - 1) * 62vh); }
.km-work-stick { position: sticky; top: 0; height: 100vh; height: 100svh; display: grid; grid-template-rows: auto 1fr auto; padding: calc(var(--hh) + 2px) var(--gut) 22px; overflow: hidden; }
.km-work-top { display: flex; justify-content: space-between; align-items: center; gap: 20px; border-top: 1px solid var(--ink); padding-top: 10px; }
.km-work-top .km-grey { margin-left: 10px; }
.km-filter { display: flex; flex-wrap: wrap; gap: 4px; }
.km-filter button { padding: 7px 10px 6px; border: 1px solid var(--ink); transition: background-color .25s, color .25s, border-color .25s; }
.km-filter button sup { font-size: 8px; margin-left: 3px; vertical-align: 4px; }
.km-filter button:hover { background: var(--ink); color: var(--paper); }
.km-filter button[aria-pressed='true'] { background: var(--red); border-color: var(--red); color: var(--paper); }
.km-work-win { display: none; }

.km-drum { position: relative; margin: 0 calc(var(--gut) * -1); perspective: 4200px; overflow: hidden; font-size: min(12vw, 19.5vh); }
.km-row { position: absolute; left: 0; right: 0; top: 50%; height: .8em; margin-top: -.4em; display: grid; grid-template-columns: minmax(0, 1fr) var(--gap, 0px) minmax(0, 1fr); align-items: stretch; font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; line-height: .8; letter-spacing: -.004em; color: var(--ink); transform-origin: 50% 50%; backface-visibility: hidden; will-change: transform; animation: km-fade .6s var(--ease) both; }
.km-row-a, .km-row-b { display: block; white-space: nowrap; transition: color .3s var(--ease); }
.km-row-a { justify-self: end; padding-right: .05em; }
.km-row-b { justify-self: start; padding-left: .05em; }
.km-row-img { position: relative; display: block; overflow: hidden; margin: .035em 0 .06em; }
.km-row-img .km-photo { position: absolute; inset: 0; }
.km-row.is-on { color: var(--red); }
.km-row:not(.is-on):hover { color: var(--red); }

.km-work-meta { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); align-items: end; padding-top: 12px; border-top: 1px solid var(--line); }
.km-work-info { grid-column: 1 / 6; display: flex; flex-direction: column; gap: 8px; animation: km-up .55s var(--expo) both; }
.km-work-info .km-grey { margin-left: 8px; }
.km-work-text { font-size: 17px; line-height: 1.3; max-width: 46ch; letter-spacing: -.01em; }
.km-work-ctl { grid-column: 7 / 13; display: flex; justify-content: flex-end; align-items: center; gap: 10px; }
.km-work-tags { margin-right: auto; color: var(--red); }
.km-work-count { font-weight: 900; font-variation-settings: 'wdth' 62; font-size: 44px; line-height: .8; color: var(--grey); font-variant-numeric: tabular-nums; margin-right: 12px; }
.km-work-count b { color: var(--ink); font-weight: 900; }
.km-sq { width: 46px; height: 46px; display: grid; place-items: center; border: 1px solid var(--ink); transition: background-color .25s, color .25s, opacity .25s; }
.km-sq:hover:not(:disabled) { background: var(--red); border-color: var(--red); color: var(--paper); }
.km-sq:disabled { opacity: .25; }

/* ───────── services ───────── */
.km-svc { padding: calc(var(--hh) + 58px) var(--gut) 130px; border-top: 1px solid var(--line); }
.km-svc-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); align-items: end; padding-bottom: 36px; }
.km-svc-head .km-lab { grid-column: 1 / 3; align-self: start; }
.km-svc-head .km-h2 { grid-column: 3 / 10; color: var(--red); }
.km-svc-intro { grid-column: 10 / 13; font-size: 16px; line-height: 1.35; }
.km-svc-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); }
.km-svc-drum { grid-column: 1 / 7; position: sticky; top: var(--hh); align-self: start; display: flex; flex-direction: column; gap: 18px; padding: 34px 0 0; }
/* type accordion: the active discipline stands at full height, the rest are squashed to a sliver of themselves */
.km-svc-words { font-size: min(9.4vw, 15vh); display: flex; flex-direction: column; gap: .045em; }
.km-svc-words > span { display: block; height: .17em; overflow: visible; transition: height .9s var(--expo); }
.km-svc-words > span > span { display: block; height: .8em; line-height: .8; font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; letter-spacing: -.004em; white-space: nowrap; color: var(--ink); transform-origin: 0 0; transform: scaleY(.2125); transition: transform .9s var(--expo), color .5s var(--ease); }
.km-svc-words > span.is-on { height: .8em; }
.km-svc-words > span.is-on > span { transform: none; color: var(--red); }
.km-svc-num { padding-top: 6px; border-top: 1px solid var(--ink); }
.km-svc-list { grid-column: 7 / 13; }
.km-svc-list > li { border-bottom: 1px solid var(--line); }
.km-svc-list > li:first-child { border-top: 1px solid var(--ink); }
.km-svc-list > li > button { display: grid; grid-template-columns: 56px 1fr 28px; align-items: center; width: 100%; padding: 24px 0 22px; }
.km-svc-list > li > button b { font-size: clamp(24px, 2.3vw, 38px); font-weight: 600; letter-spacing: -.025em; line-height: 1.05; transition: transform .45s var(--expo), color .3s; }
.km-svc-list > li > button:hover b { transform: translateX(8px); }
.km-svc-list > li.is-open > button b, .km-svc-list > li > button:hover b { color: var(--red); }
.km-svc-list i, .km-rows i { position: relative; width: 16px; height: 16px; justify-self: end; }
.km-svc-list i::before, .km-svc-list i::after, .km-rows i::before, .km-rows i::after { content: ''; position: absolute; left: 0; top: 50%; width: 100%; height: 1.5px; margin-top: -.75px; background: currentColor; transition: transform .45s var(--expo); }
.km-svc-list i::after, .km-rows i::after { transform: rotate(90deg); }
.is-open > button i::after { transform: rotate(0deg); }
.km-svc-panel, .km-rows-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .6s var(--expo); }
.is-open > .km-svc-panel, .is-open > .km-rows-panel { grid-template-rows: 1fr; }
.km-svc-panel > div, .km-rows-panel > div { overflow: hidden; min-height: 0; }
.km-svc-panel > div { padding-left: 56px; }
.km-svc-line { font-size: 18px; line-height: 1.35; max-width: 40ch; padding-bottom: 18px; }
.km-svc-items { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--ink); }
.km-svc-items li { padding: 9px 0; border-bottom: 1px solid var(--line); font-size: 14px; }
.km-svc-items li:nth-child(odd) { padding-right: 12px; }
.km-svc-meta { display: flex; justify-content: space-between; padding: 14px 0 26px; color: var(--red); }

/* ───────── numbers + clients ───────── */
.km-num { padding: 120px var(--gut) 130px; border-top: 1px solid var(--line); }
.km-num-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); align-items: start; }
.km-num-head .km-lab { grid-column: 1 / 4; }
.km-num-intro { grid-column: 4 / 11; font-size: clamp(22px, 2.15vw, 34px); line-height: 1.15; letter-spacing: -.02em; font-weight: 500; text-wrap: pretty; }
.km-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 56px; border-top: 1px solid var(--ink); }
.km-stats li { display: flex; flex-direction: column; justify-content: space-between; gap: 40px; min-height: clamp(220px, 21vw, 330px); padding: 16px 18px 18px 0; border-right: 1px solid var(--line); }
.km-stats li + li { padding-left: 18px; }
.km-stats li:last-child { border-right: 0; }
.km-stats b { font-weight: 900; font-variation-settings: 'wdth' 62; font-size: clamp(110px, 13.5vw, 240px); line-height: .78; letter-spacing: -.01em; color: var(--red); font-variant-numeric: tabular-nums; }
.km-stats span { font-size: 15px; max-width: 22ch; }
.km-clients-head { display: flex; justify-content: space-between; margin-top: 80px; padding-bottom: 10px; }
.km-clients { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-top: 1px solid var(--ink); border-left: 1px solid var(--line); }
.km-clients li { display: flex; flex-direction: column; justify-content: space-between; gap: 30px; min-height: 132px; padding: 14px 14px 13px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); transition: background-color .3s var(--ease), color .3s var(--ease); }
.km-clients b { font-weight: 800; font-variation-settings: 'wdth' 62; text-transform: uppercase; font-size: clamp(24px, 2.2vw, 36px); line-height: .9; letter-spacing: -.004em; }
.km-clients .km-lab { color: var(--grey); transition: color .3s; }
.km-clients li:hover { color: var(--red); }
.km-clients li:hover .km-lab { color: var(--red); }

/* ───────── studio (red, like services) ───────── */
.km-studio { padding: calc(var(--hh) + 58px) var(--gut) 130px; border-top: 1px solid var(--line); }
.km-studio-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); align-items: end; padding-bottom: 40px; }
.km-studio-head .km-lab { grid-column: 1 / 3; align-self: start; }
.km-studio-head .km-h2 { grid-column: 3 / 13; color: var(--red); }
.km-studio-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); padding-top: 24px; border-top: 1px solid var(--ink); }
.km-studio-fig { grid-column: 1 / 8; display: flex; flex-direction: column; gap: 10px; }
.km-studio-cap { display: flex; justify-content: space-between; gap: 16px; color: var(--red); }
.km-studio-photo { aspect-ratio: 3 / 2; }
.km-studio-photo img { inset: -7% 0; height: 114%; transform: translateY(calc(var(--y, 0) * -6%)); }
.km-studio-copy { grid-column: 8 / 13; display: flex; flex-direction: column; gap: 28px; padding-top: 25px; }
.km-studio-lead { font-size: clamp(19px, 1.6vw, 25px); line-height: 1.3; letter-spacing: -.015em; text-wrap: pretty; }
.km-team { border-top: 1px solid var(--ink); }
.km-team li { display: grid; grid-template-columns: 1fr 1.2fr auto; gap: 14px; align-items: baseline; padding: 11px 0; border-bottom: 1px solid var(--line); transition: color .25s; }
.km-team b { font-weight: 600; transition: color .25s; }
.km-team span { color: var(--grey); font-size: 14px; }
.km-team em { color: var(--red); font-variant-numeric: tabular-nums; }
.km-team li:hover b { color: var(--red); }
.km-team-more { color: var(--grey); font-size: 14px; margin-top: -14px; }
.km-hire { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 18px 18px; margin-top: auto; background: var(--ink); color: var(--paper); font-size: 17px; font-weight: 600; letter-spacing: -.01em; transition: background-color .3s, color .3s; }
.km-hire > span { display: flex; flex-direction: column; gap: 4px; }
.km-hire > span .km-lab { color: var(--red); transition: color .3s; }
.km-hire:hover { background: var(--red); color: var(--paper); }
.km-hire:hover > span .km-lab { color: var(--paper); }
.km-hire .km-arrow { transition: transform .4s var(--expo); }
.km-hire:hover .km-arrow { transform: rotate(-45deg) translate(3px, 0) !important; }

/* ───────── index ───────── */
.km-index { padding: calc(var(--hh) + 58px) var(--gut) 120px; border-top: 1px solid var(--line); }
.km-index-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); align-items: end; }
.km-index-h { grid-column: 1 / 9; font-size: clamp(120px, 23vw, 420px); line-height: .76; color: var(--red); margin-bottom: -.02em; }
.km-index-ctl { grid-column: 9 / 13; display: flex; flex-direction: column; align-items: flex-end; gap: 12px; padding-bottom: 6px; }
.km-sort { display: flex; gap: 4px; }
.km-sort button { display: inline-flex; align-items: center; gap: 6px; padding: 8px 11px 7px; border: 1px solid var(--ink); transition: background-color .25s, color .25s; }
.km-sort button:hover { background: var(--ink); color: var(--paper); }
.km-sort button[aria-pressed='true'] { background: var(--red); border-color: var(--red); color: var(--paper); }
.km-sort .km-arrow { width: 11px; height: 11px; }
.km-rows { margin-top: 28px; border-top: 1px solid var(--ink); }
.km-rows > li { border-bottom: 1px solid var(--line); }
.km-rows-head, .km-rows > li > button { display: grid; grid-template-columns: 64px 2.1fr 1.6fr 1.2fr 1fr 70px 18px; gap: 16px; align-items: baseline; width: 100%; }
.km-rows-head { padding: 10px 0; color: var(--grey); }
.km-rows > li > button { padding: 15px 0 14px; transition: color .25s, padding .45s var(--expo); }
.km-rows > li > button b { font-size: clamp(20px, 1.9vw, 30px); font-weight: 600; letter-spacing: -.025em; line-height: 1.1; }
.km-rows > li > button > span:not(.km-lab) { font-size: 15px; }
.km-rows-year { font-variant-numeric: tabular-nums; }
.km-rows > li > button i { align-self: center; }
.km-rows > li > button:hover, .km-rows > li.is-open > button { color: var(--red); }
.km-rows > li > button:hover { padding-left: 10px; }
.km-rows-panel > div { display: grid; grid-template-columns: 64px 2.1fr 1.6fr 1.2fr 1fr 70px 18px; gap: 16px; }
.km-rows-panel p:first-child { grid-column: 2 / 4; font-size: 17px; line-height: 1.35; padding-bottom: 20px; }
.km-rows-panel p:last-child { grid-column: 4 / 7; padding-bottom: 20px; padding-top: 4px; }

/* ───────── contact ───────── */
.km-contact { padding: 30px 0 130px; border-top: 1px solid var(--line); }
.km-contact-band { position: relative; height: min(29vw, 60vh); }
.km-contact-type { inset: 0; font-size: min(13.5vw, 24vh); }
.km-contact-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gut); padding: 60px var(--gut) 0; }
.km-contact-side { grid-column: 1 / 5; display: flex; flex-direction: column; gap: 20px; }
.km-contact-h { font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; font-size: clamp(56px, 5.6vw, 96px); line-height: .82; color: var(--red); }
.km-contact-intro { font-size: 17px; line-height: 1.35; max-width: 36ch; }
.km-contact-dl { border-top: 1px solid var(--ink); margin-top: 8px; }
.km-contact-dl div { display: grid; grid-template-columns: 96px 1fr; gap: 12px; padding: 11px 0; border-bottom: 1px solid var(--line); align-items: baseline; }
.km-contact-dl dt { color: var(--grey); }
.km-contact-dl a { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .45s var(--expo), color .25s; }
.km-contact-dl a:hover { color: var(--red); background-size: 100% 1px; }

.km-form { grid-column: 6 / 13; display: grid; grid-template-columns: 1fr 1fr; gap: 30px var(--gut); align-content: start; }
.km-wide { grid-column: 1 / -1; }
.km-field { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.km-field > .km-lab, .km-field legend { display: flex; justify-content: space-between; color: var(--ink); margin-bottom: 0; }
.km-field legend { margin-bottom: 10px; width: 100%; }
.km-field input, .km-field select, .km-field textarea { width: 100%; font: inherit; font-size: 20px; letter-spacing: -.015em; color: var(--ink); background: transparent; border: 0; border-bottom: 1px solid var(--ink); border-radius: 0; padding: 8px 0 10px; outline: none; transition: border-color .25s; }
.km-field select { appearance: none; cursor: pointer; background: linear-gradient(45deg, transparent 50%, currentColor 50%) right 6px center / 7px 7px no-repeat, linear-gradient(-45deg, transparent 50%, currentColor 50%) right 0 center / 7px 7px no-repeat; background-size: 6px 6px, 6px 6px; background-position: calc(100% - 7px) 55%, calc(100% - 1px) 55%; }
.km-field textarea { resize: vertical; min-height: 120px; line-height: 1.35; }
.km-field textarea::placeholder { color: #aaa8a1; }
.km-field input:focus, .km-field select:focus, .km-field textarea:focus { border-bottom-color: var(--red); }
.km-field.is-bad input, .km-field.is-bad textarea { border-bottom-color: var(--red); }
.km-err { color: var(--red); font-size: 13px; }
.km-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.km-chips button { padding: 11px 15px 10px; border: 1px solid var(--ink); font-size: 14px; font-weight: 500; transition: background-color .25s, color .25s, border-color .25s; }
.km-chips button:hover { background: var(--ink); color: var(--paper); }
.km-chips button[aria-pressed='true'], .km-chips button[aria-checked='true'] { background: var(--red); border-color: var(--red); color: var(--paper); }
.is-bad .km-chips button { border-color: var(--red); }
.km-submit { display: flex; justify-content: space-between; align-items: center; padding: 22px 24px 20px; margin-top: 6px; background: var(--ink); color: var(--paper); font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; font-size: clamp(34px, 3.3vw, 54px); line-height: .8; transition: background-color .3s var(--ease); }
.km-submit .km-arrow { width: 26px; height: 26px; transition: transform .45s var(--expo); }
.km-submit:hover:not(:disabled) { background: var(--red); }
.km-submit:hover:not(:disabled) .km-arrow { transform: rotate(-45deg) translateX(4px) !important; }
.km-submit:disabled { background: var(--grey); }

.km-done { grid-column: 6 / 13; display: flex; flex-direction: column; gap: 16px; align-items: flex-start; padding: 22px 0 0; border-top: 1px solid var(--ink); animation: km-up .6s var(--expo) both; }
.km-done > .km-lab { color: var(--red); }
.km-done-h { color: var(--red); font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; font-size: clamp(64px, 7vw, 120px); line-height: .8; }
.km-done-t { font-size: 19px; line-height: 1.35; color: var(--ink); max-width: 40ch; }
.km-done-dl { width: 100%; border-top: 1px solid var(--ink); margin-top: 8px; }
.km-done-dl div { display: grid; grid-template-columns: 120px 1fr; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); }
.km-done-dl dt { color: var(--grey); }
.km-ghost { padding: 13px 16px 12px; border: 1px solid var(--ink); color: var(--ink); transition: background-color .25s, color .25s; }
.km-ghost:hover { background: var(--red); border-color: var(--red); color: var(--paper); }

/* ───────── phones ───────── */
@media (max-width: 760px) {
  .km { --hh: 54px; font-size: 15px; }
  .km-head { grid-template-columns: 1fr auto; padding-top: 14px; }
  .km-head-nav, .km-head-time { display: none; }
  .km-head-menu { display: block; position: relative; z-index: 2; padding: 4px 0 4px 16px; }
  .km-head.is-open { color: var(--red); background: transparent; }
  .km-menu { display: flex; position: fixed; inset: 0; z-index: 1; flex-direction: column; justify-content: flex-end; gap: 48px; padding: 110px var(--gut) 28px; background: var(--paper); color: var(--ink); transform: translateY(-100%); transition: transform .7s var(--expo); visibility: hidden; }
  .km-head.is-open .km-menu { transform: none; visibility: visible; }
  .km-menu nav { display: flex; flex-direction: column; border-top: 1px solid var(--ink); }
  .km-menu nav a { display: flex; align-items: baseline; gap: 14px; padding: 8px 0 6px; border-bottom: 1px solid var(--line); font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; font-size: 17vw; line-height: .8; color: var(--red); }
  .km-menu nav a small { color: var(--ink); width: 22px; }

  .km-hero { height: 190vh; }
  .km-hero-type { inset: 54px 0 56px; font-size: min(23vw, 12.5vh); }
  .km-wide-only { display: none; }
  .km-hero-photo { width: 58vw; }
  .km-hero-foot { grid-template-columns: 1fr 1fr; row-gap: 6px; font-size: 10px; }
  .km-hero-foot a { display: none; }

  .km-intro { grid-template-columns: 1fr; padding: 80px var(--gut) 90px; gap: 36px; }
  .km-intro-side, .km-intro-text { grid-column: 1 / -1; }
  .km-intro-side { order: 2; }
  .km-intro-text { font-size: 9.2vw; line-height: 1.04; }

  .km-work { height: calc(100svh + (var(--n) - 1) * 58svh); }
  .km-work-stick { grid-template-rows: auto auto 1fr auto; gap: 12px; padding-bottom: 16px; }
  .km-work-top { flex-direction: column; align-items: stretch; gap: 10px; }
  .km-filter button { padding: 7px 8px 6px; font-size: 10px; }
  .km-work-win { display: block; position: relative; overflow: hidden; aspect-ratio: 16 / 10; max-height: 30svh; width: 100%; background: var(--ph); }
  .km-work-strip { position: absolute; left: 0; right: 0; top: 0; height: calc(var(--n) * 100%); display: flex; flex-direction: column; will-change: transform; }
  .km-work-strip .km-photo { flex: 1 1 0; }
  .km-drum { font-size: 14.5vw; }
  .km-row { grid-template-columns: minmax(0, 1fr) .2em minmax(0, 1fr); }
  .km-row-img > * { display: none; }
  .km-row-img { background: transparent; }
  .km-work-meta { grid-template-columns: 1fr; gap: 12px; padding-top: 10px; }
  .km-work-info, .km-work-ctl { grid-column: 1 / -1; }
  .km-work-text { font-size: 15px; }
  .km-work-count { font-size: 34px; }
  .km-sq { width: 42px; height: 42px; }

  .km-svc { padding: calc(var(--hh) + 40px) var(--gut) 90px; }
  .km-svc-head { grid-template-columns: 1fr; gap: 18px; padding-bottom: 24px; }
  .km-svc-head .km-lab, .km-svc-head .km-h2, .km-svc-intro { grid-column: 1 / -1; }
  .km-h2 { font-size: 19vw; }
  .km-svc-grid { grid-template-columns: 1fr; gap: 0; }
  .km-svc-drum { grid-column: 1 / -1; top: var(--hh); z-index: 3; padding: 16px 0 12px; gap: 10px; background: var(--paper); border-bottom: 1px solid var(--ink); }
  .km-svc-words { font-size: 15vw; }
  .km-svc-num { border-top: 0; padding-top: 0; }
  .km-svc-list { grid-column: 1 / -1; }
  .km-svc-list > li > button { grid-template-columns: 40px 1fr 24px; padding: 20px 0 18px; }
  .km-svc-panel > div { padding-left: 0; }
  .km-svc-items { grid-template-columns: 1fr; }
  .km-svc-meta { flex-direction: column; gap: 4px; }

  .km-num { padding: 80px var(--gut) 90px; }
  .km-num-head { grid-template-columns: 1fr; gap: 18px; }
  .km-num-head .km-lab, .km-num-intro { grid-column: 1 / -1; }
  .km-num-intro { font-size: 22px; }
  .km-stats { grid-template-columns: 1fr 1fr; margin-top: 36px; }
  .km-stats li { min-height: 190px; padding: 14px 12px 16px 0; border-bottom: 1px solid var(--line); }
  .km-stats li + li { padding-left: 0; }
  .km-stats li:nth-child(even) { padding-left: 12px; border-right: 0; }
  .km-stats b { font-size: 30vw; }
  .km-stats span { font-size: 13px; }
  .km-clients-head { margin-top: 56px; }
  .km-clients { grid-template-columns: 1fr 1fr; }
  .km-clients li { min-height: 104px; }
  .km-clients b { font-size: 26px; }

  .km-studio { padding: calc(var(--hh) + 40px) var(--gut) 90px; }
  .km-studio-head { grid-template-columns: 1fr; gap: 18px; padding-bottom: 28px; }
  .km-studio-head .km-lab, .km-studio-head .km-h2 { grid-column: 1 / -1; }
  .km-studio-grid { grid-template-columns: 1fr; gap: 40px; }
  .km-studio-fig, .km-studio-copy { grid-column: 1 / -1; }
  .km-studio-cap { font-size: 9.5px; }
  .km-studio-copy { padding-top: 0; }
  .km-team li { grid-template-columns: 1fr auto; row-gap: 2px; }
  .km-team span { grid-column: 1; grid-row: 2; }
  .km-team em { grid-row: 1 / 3; grid-column: 2; align-self: center; }

  .km-index { padding: calc(var(--hh) + 40px) var(--gut) 90px; }
  .km-index-head { grid-template-columns: 1fr; gap: 20px; }
  .km-index-h, .km-index-ctl { grid-column: 1 / -1; }
  .km-index-h { font-size: 40vw; }
  .km-index-ctl { align-items: flex-start; }
  .km-rows-head { display: none !important; }
  .km-rows > li > button { grid-template-columns: 34px 1fr auto 16px; gap: 10px; row-gap: 2px; }
  .km-rows > li > button > .km-rows-client { grid-column: 2; grid-row: 2; font-size: 13px !important; color: var(--grey); }
  .km-rows > li > button > span:nth-child(4), .km-rows-city { display: none; }
  .km-rows-year { grid-column: 3; grid-row: 1; }
  .km-rows > li > button i { grid-column: 4; grid-row: 1; }
  .km-rows > li > button:hover { padding-left: 0; }
  .km-rows-panel > div { display: block; padding-left: 44px; }
  .km-rows-panel p:first-child { font-size: 15px; padding-bottom: 10px; }

  .km-contact { padding: 20px 0 90px; }
  .km-contact-band { height: 92vw; }
  .km-contact-type { font-size: 24vw; }
  .km-contact-grid { grid-template-columns: 1fr; gap: 48px; padding-top: 36px; }
  .km-contact-side, .km-form, .km-done { grid-column: 1 / -1; }
  .km-form { grid-template-columns: 1fr; gap: 26px; }
  .km-submit { font-size: 34px; }
  .km-done { padding: 20px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .km-badge-ring { animation: none !important; }
  .km-rv { opacity: 1 !important; transform: none !important; }
  .km *, .km *::before, .km *::after { animation-duration: .01ms !important; animation-delay: 0ms !important; transition-duration: .01ms !important; }
  .km-intro-text span { opacity: 1; }
  html:has(.km) { scroll-behavior: auto; }
}

/* ═════════ playful layer ═════════ */
.km { --boing: var(--km-motion-easing-boing, cubic-bezier(.34, 1.56, .64, 1)); --ink2: var(--km-color-ink2, #1b1b1a); }

/* progress + back to top */
.km-prog { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 80; pointer-events: none; }
.km-prog i { display: block; height: 100%; background: var(--red); transform-origin: 0 50%; transform: scaleX(0); }
.km-top { position: fixed; right: 22px; bottom: 22px; z-index: 70; width: 56px; height: 56px; padding: 0; border: 0; border-radius: 50%; background: var(--paper); cursor: pointer; opacity: 0; transform: translateY(18px) scale(.8); pointer-events: none; transition: opacity .3s, transform .6s var(--boing); box-shadow: 0 8px 22px -12px rgba(14, 14, 14, .45); }
.km-top.is-on { opacity: 1; transform: none; pointer-events: auto; }
.km-top svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.km-top span { position: absolute; inset: 7px; border-radius: 50%; background: var(--ink); color: var(--paper); display: grid; place-items: center; transition: background-color .25s, transform .4s var(--boing); }
.km-top:hover span { background: var(--red); transform: scale(1.1) rotate(-8deg); }

/* stickers + badge */
.km-intro, .km-svc-head, .km-num-head, .km-studio-head, .km-index-head, .km-contact-side, .km-hook { position: relative; }
.km-stk { position: absolute; z-index: 3; padding: 8px 12px 7px; border-radius: 999px; white-space: nowrap; pointer-events: none; will-change: transform; }
.km-stk.is-red { background: var(--red); color: var(--paper); }
.km-stk.is-ink { background: var(--ink); color: var(--paper); }
.km-stk.is-paper { background: var(--paper); color: var(--ink); }
.km-pos-in { top: 74px; right: 8%; }
.km-pos-sv { top: 8px; right: 6%; }
.km-pos-st { top: 6px; right: 6%; }
.km-pos-ix { top: 14px; left: 26%; }
.km-pos-ct { top: 6px; right: 0; }
.km-pos-hk1 { top: 56px; right: 9%; }
.km-pos-hk2 { top: 54px; left: 8%; }
.km-pos-hk3 { top: 56px; right: 9%; }

.km-badge { position: absolute; z-index: 2; width: clamp(104px, 9vw, 150px); height: auto; aspect-ratio: 1; }
.km-pos-bd { top: -6px; right: 4%; }
.km-badge-bg { fill: var(--ink); }
.km-badge-ring { transform-origin: 60px 60px; transform: rotate(var(--turn, 0deg)); animation: km-spin 24s linear infinite; }
.km-badge-t { font-family: var(--face); font-size: 11.5px; font-weight: 700; font-variation-settings: 'wdth' 112; letter-spacing: .05em; fill: var(--paper); text-transform: uppercase; }
.km-badge-ar { stroke: var(--red); stroke-linecap: square; }
@keyframes km-spin { to { transform: rotate(calc(var(--turn, 0deg) + 360deg)); } }

/* rolling type + hook bands */
.km-hook { padding: 130px var(--gut) 100px; border-top: 1px solid var(--line); overflow: hidden; }
.km-hook-ink { background: var(--ink); color: var(--paper); border-top-color: var(--ink); }
.km-hook-red { background: var(--red); color: var(--paper); border-top-color: var(--red); }
.km-roll { font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; font-size: clamp(88px, 15vw, 270px); line-height: .84; letter-spacing: -.004em; text-align: center; padding: .04em 0 .06em; }
.km-hook-paper .km-roll { color: var(--red); }
.km-rw { display: inline-block; white-space: nowrap; margin: 0 .11em; }
.km-rl { display: inline-block; transform-origin: 50% 70%; will-change: transform; }
.km-hook-band { position: relative; height: min(24vw, 52vh); margin: 0 calc(var(--gut) * -1); }
.km-hook-type { inset: 0; font-size: min(15vw, 26vh); }
.km-hook-foot { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 40px; align-items: center; max-width: 1100px; margin: 54px auto 0; }
.km-hook-foot p { font-size: clamp(18px, 1.7vw, 26px); line-height: 1.2; letter-spacing: -.015em; max-width: 30ch; font-weight: 500; }
.km-cta { display: inline-flex; justify-content: center; align-items: center; gap: 12px; padding: 20px 28px 19px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 17px; font-weight: 700; letter-spacing: -.01em; white-space: nowrap; transition: background-color .25s, color .25s, transform .5s var(--boing); }
.km-cta:hover { background: var(--red); transform: scale(1.06) rotate(-2deg); }
.km-cta.is-paper { background: var(--paper); color: var(--ink); }
.km-cta.is-paper:hover { background: var(--red); color: var(--paper); }
.km-hook-red .km-cta.is-paper:hover { background: var(--ink); }
.km-cta .km-arrow { transition: transform .5s var(--boing); }
.km-cta:hover .km-arrow { transform: rotate(-45deg) translate(3px, 0) !important; }

/* bouncy reveals */
.km-rv { opacity: 0; transform: translateY(46px) rotate(1.6deg) scale(.96); transform-origin: 0 100%; }
.km-rv.is-in { opacity: 1; transform: none; transition: opacity .5s var(--ease) var(--rd, 0ms), transform .9s var(--boing) var(--rd, 0ms); }

/* bouncier hovers */
.km-filter button, .km-sort button, .km-chips button, .km-sq, .km-ghost { transition: background-color .25s, color .25s, border-color .25s, opacity .25s, transform .45s var(--boing); }
.km-filter button:hover, .km-sort button:hover, .km-chips button:hover { transform: translateY(-3px) rotate(-1.5deg); }
.km-filter button:active, .km-sort button:active, .km-chips button:active, .km-sq:active { transform: scale(.94); }
.km-sq:hover:not(:disabled) { transform: scale(1.1) rotate(-4deg); }
.km-submit { transition: background-color .25s, transform .5s var(--boing); }
.km-submit:hover:not(:disabled) { transform: scale(1.012) rotate(-.4deg); }
.km-hire { transition: background-color .3s, color .3s, transform .55s var(--boing); }
.km-hire:hover { transform: rotate(-1deg) translateY(-3px); }
.km-stats li { transition: transform .6s var(--boing), background-color .3s; transform-origin: 30% 80%; }
.km-stats li:nth-child(odd):hover { transform: rotate(-1.6deg) translateY(-6px); }
.km-stats li:nth-child(even):hover { transform: rotate(1.6deg) translateY(-6px); }
.km-clients li { transition: transform .5s var(--boing); }
.km-clients li:hover { transform: translateX(8px) rotate(-.6deg); }
.km-team li { transition: color .25s, transform .5s var(--boing); }
.km-team li:hover { transform: translateX(6px); }
.km-studio-fig { transition: transform .8s var(--boing); }
.km-studio-fig:hover { transform: rotate(-.7deg); }
.km-done { animation: km-pop .8s var(--boing) both; }
@keyframes km-pop { from { opacity: 0; transform: scale(.94) rotate(-1deg); } }

/* ═════════ footer ═════════ */
.km-foot { background: var(--paper); border-top: 1px solid var(--ink); padding: 84px var(--gut) 22px; }
.km-foot-top { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: calc(var(--gut) * 3); padding-bottom: 64px; border-bottom: 1px solid var(--line); }
.km-foot-top .km-lab, .km-foot-cols .km-lab { color: var(--red); }
.km-foot-big { display: block; margin: 16px 0 30px; font-weight: 900; font-variation-settings: 'wdth' 62; text-transform: uppercase; font-size: clamp(40px, 5vw, 92px); line-height: .86; white-space: nowrap; letter-spacing: -.004em; overflow-wrap: anywhere; background: linear-gradient(currentColor, currentColor) 0 100% / 0 .06em no-repeat; transition: color .25s, background-size .6s var(--expo); }
.km-foot-big:hover { color: var(--red); background-size: 100% .06em; }
.km-foot-soc { display: flex; gap: 10px; flex-wrap: wrap; }
.km-foot-soc a { width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--ink); display: grid; place-items: center; transition: background-color .25s, color .25s, border-color .25s, transform .5s var(--boing); }
.km-foot-soc a:hover { background: var(--red); border-color: var(--red); color: var(--paper); transform: translateY(-5px) rotate(-8deg) scale(1.08); }
.km-foot-newst { margin: 12px 0 20px; font-size: 16px; line-height: 1.4; max-width: 38ch; }
.km-foot-news form { position: relative; display: flex; flex-wrap: wrap; gap: 8px; }
.km-foot-news input { flex: 1 1 200px; min-width: 0; height: 52px; padding: 0 22px; border-radius: 999px; border: 1px solid var(--ink); background: transparent; font: inherit; font-size: 15px; color: var(--ink); }
.km-foot-news input:focus-visible { outline-offset: 2px; }
.km-foot-news form.is-bad input { border-color: var(--red); }
.km-foot-news form button { height: 52px; padding: 0 24px; border-radius: 999px; background: var(--ink); color: var(--paper); transition: background-color .25s, transform .5s var(--boing); }
.km-foot-news form button:hover { background: var(--red); transform: scale(1.06) rotate(-2deg); }
.km-foot-news .km-err { flex: 0 0 100%; color: var(--red); font-size: 13px; }
.km-foot-thanks { padding: 16px 20px; border-radius: 26px; background: var(--red); color: var(--paper); font-size: 16px; line-height: 1.35; animation: km-pop .8s var(--boing) both; }
.km-foot-cols { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--gut); padding: 44px 0 56px; }
.km-foot-cols .km-lab { margin-bottom: 12px; }
.km-foot-cols li + li { margin-top: 4px; }
.km-foot-cols a, .km-foot-cols address, .km-foot-cols p:not(.km-lab) { font-size: 15px; line-height: 1.5; font-style: normal; font-variant-numeric: tabular-nums; }
.km-foot-cols a { transition: color .25s; }
.km-foot-cols a:hover, .km-foot-bar a:hover { color: var(--red); }
.km-foot-bar { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-top: 16px; border-top: 1px solid var(--line); color: var(--grey); }
.km-foot-bar nav { display: flex; gap: 22px; }
.km-foot-bar a { transition: color .25s; }

@media (max-width: 760px) {
  .km-hook { padding: 80px var(--gut) 64px; }
  .km-hook-band { height: 62vw; }
  .km-roll { font-size: 21vw; }
  .km-hook-foot { grid-template-columns: 1fr; gap: 22px; margin-top: 36px; }
  .km-cta { justify-self: stretch; }
  .km-pos-in { top: 28px; right: var(--gut); }
  .km-pos-sv { top: -12px; right: 0; }
  .km-pos-bd { position: relative; width: 96px; justify-self: end; margin: -8px 0 0; }
  .km-pos-st { top: -14px; right: 0; }
  .km-pos-ix { top: 6px; right: 0; left: auto; }
  .km-pos-ct { top: -8px; right: 0; }
  .km-pos-hk1, .km-pos-hk2, .km-pos-hk3 { top: 22px; right: var(--gut); left: auto; }
  .km-foot { padding: 56px var(--gut) 20px; }
  .km-foot-top { grid-template-columns: 1fr; gap: 36px; }
  .km-foot-big { font-size: 8.4vw; }
  .km-foot-cols { grid-template-columns: 1fr 1fr; row-gap: 28px; }
  .km-foot-bar { flex-direction: column; align-items: flex-start; }
  .km-foot-bar nav { flex-wrap: wrap; gap: 6px 18px; }
  .km-foot-mid { display: none; }
  .km-top { right: 14px; bottom: 14px; width: 50px; height: 50px; }
}
```

### `src/krumm.tsx`

```tsx
'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from 'react';
import { BUDGETS, CLIENTS, HERO_ROWS, IMG, INDEX, NAV, NEEDS, SERVICES, STATEMENT, STATS, STUDIO, TAGS, TEAM, WHEN, WORK, type Entry, type Tag } from './data';
import { Badge, Footer, Playful, RollType, ScrollUI, Sticker } from './extras';

/* ───────── helpers ───────── */
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const expo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(n).padStart(2, '0');
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const MOBILE = '(max-width: 760px)';

function useMedia(q: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const set = () => setM(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, [q]);
  return m;
}
const useReduced = () => useMedia('(prefers-reduced-motion: reduce)');

/** Runs fn now and on every scroll / resize, at most once per frame. Returns the cleanup. */
function scrollLoop(fn: () => void) {
  let raf = 0;
  const on = () => {
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; fn(); });
  };
  fn();
  window.addEventListener('scroll', on, { passive: true });
  window.addEventListener('resize', on);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', on);
    window.removeEventListener('resize', on);
  };
}

function useViennaTime() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return t || '--:--:--';
}

/** Black-and-white photo on a neutral grey block, so a missing file never shows as a broken image. */
function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [state, setState] = useState<'wait' | 'in' | 'gone'>('wait');
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth ? 'in' : 'gone');
  }, []);
  return (
    <span className={`km-photo ${className ?? ''}`}>
      {state !== 'gone' && (
        <img ref={ref} src={`${IMG}/${src}`} alt={alt} draggable={false} className={state === 'in' ? 'is-in' : ''} onLoad={() => setState('in')} onError={() => setState('gone')} />
      )}
    </span>
  );
}

function Arrow({ dir = 'r' }: { dir?: 'r' | 'l' | 'u' | 'd' | 'ne' }) {
  const rot = { r: 0, d: 90, l: 180, u: 270, ne: -45 }[dir];
  return (
    <svg className="km-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

/* ───────── bent type ─────────
   Every letter sits on the inside of a vertical cylinder and the camera sits on its axis,
   so letters near the screen edges come closer and grow, the ones in the middle shrink:
   the barrel-warp of the poster, but live text. Scroll spins the cylinder (rows in opposite directions). */
type WarpProps = {
  rows: string[];
  sep?: string;
  /** cylinder radius (= perspective) as a share of the box width, at progress 0 and 1 */
  depth: [number, number];
  /** how far the rows travel over the whole progress, in box widths */
  spin: number;
  track: RefObject<HTMLElement | null>;
  /** pin: progress through a tall pinned section; pass: progress while the band crosses the viewport */
  mode: 'pin' | 'pass';
  intro?: boolean;
  className?: string;
};
const REPS = 5;
const GROW = 0.035;

function WarpType({ rows, sep = '  ', depth, spin, track, mode, intro, className }: WarpProps) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const [ready, setReady] = useState(false);
  const units = rows.map((r) => `${r}${sep}`);
  const sig = units.join('|');
  const [d0, d1] = depth;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const letters = [...el.querySelectorAll<HTMLElement>('.km-wl')];
    const meas = [...el.querySelectorAll<HTMLElement>('.km-wm')];
    const n = letters.length;
    const base = new Float64Array(n);
    const row = new Int16Array(n);
    const hidden = new Uint8Array(n);
    let L: number[] = [];
    let W = 1, fs = 1;
    let t = 0, k = intro && !reduced ? 0 : 1, start = 0, raf = 0, alive = true, laid = false;

    const layout = () => {
      W = el.clientWidth;
      const H = el.clientHeight;
      fs = parseFloat(getComputedStyle(el).fontSize) || 100;
      const per = meas.map((m) => {
        const kids = [...m.children] as HTMLElement[];
        return { pos: kids.map((c) => [c.offsetLeft, c.offsetWidth] as const), U: m.offsetWidth || 1 };
      });
      L = per.map((p) => p.U * REPS);
      const lh = meas[0]?.offsetHeight || fs * 0.8;
      const rc = rows.length;
      letters.forEach((l, j) => {
        const r = Number(l.dataset.r), rep = Number(l.dataset.k), i = Number(l.dataset.i);
        const [x, w] = per[r].pos[i];
        row[j] = r;
        base[j] = rep * per[r].U + x + w / 2 - per[r].U * (0.5 + 0.27 * r);
        // letters are drawn at 2x and scaled down, so Chrome rasterizes them sharp even where the bend magnifies them
        l.style.left = `${(W / 2 - l.offsetWidth / 2).toFixed(1)}px`;
        l.style.top = `${(H / 2 + (r - (rc - 1) / 2) * lh - l.offsetHeight / 2).toFixed(1)}px`;
      });
      laid = true;
    };

    const progress = () => {
      const tr = track.current;
      if (!tr) return 0;
      const r = tr.getBoundingClientRect();
      const vh = window.innerHeight;
      if (mode === 'pin') {
        const span = r.height - vh;
        return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
      }
      return clamp((vh - r.top) / (vh + r.height), 0, 1);
    };

    const draw = () => {
      if (!laid) return;
      const b = el.getBoundingClientRect();
      if (b.bottom < -40 || b.top > window.innerHeight + 40) return;
      const e = expo(k);
      const target = W * lerp(d0, d1, reduced ? 0 : t);
      const P = lerp(W * 5, target, e);
      const sp = (reduced ? 0 : t * spin * W) + (1 - e) * W * 0.45;
      el.style.perspective = `${P.toFixed(1)}px`;
      const lim = W / 2 + fs * 1.8;
      for (let j = 0; j < n; j++) {
        const r = row[j];
        const Lr = L[r];
        let a = base[j] + (r % 2 ? -sp : sp);
        a = ((a % Lr) + Lr) % Lr;
        if (a > Lr / 2) a -= Lr;
        // screen x: flat spacing plus a little growth toward the edges
        const q = a / P;
        const X = a * (1 + GROW * q * q);
        const l = letters[j];
        if (Math.abs(X) > lim) {
          if (!hidden[j]) { l.style.visibility = 'hidden'; hidden[j] = 1; }
          continue;
        }
        if (hidden[j]) { l.style.visibility = ''; hidden[j] = 0; }
        const th = Math.atan(X / P);
        const c = Math.cos(th);
        // the cylinder stretches a letter by 1/cos² sideways and 1/cos upward; pre-squeeze x so mostly the height bulges
        const sx = (1 + 3 * GROW * q * q) * c * c * 0.5;
        l.style.transform = `translateZ(${P.toFixed(1)}px) rotateY(${(-th).toFixed(4)}rad) translateZ(${(-P).toFixed(1)}px) scale(${sx.toFixed(4)}, 0.5)`;
      }
    };

    const tick = (now: number) => {
      if (!alive) return;
      if (!start) start = now;
      k = clamp((now - start) / 1900, 0, 1);
      t = progress();
      draw();
      raf = k < 1 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; t = progress(); draw(); });
    };

    const go = () => {
      if (!alive) return;
      layout();
      t = progress();
      setReady(true);
      if (k < 1) raf = requestAnimationFrame(tick);
      else draw();
    };
    if (document.fonts?.status === 'loaded') go();
    else document.fonts.ready.then(go);

    const ro = new ResizeObserver(() => { if (laid) { layout(); draw(); } });
    ro.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
    // rows are captured through `sig`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig, d0, d1, spin, mode, intro, reduced, track]);

  const ch = (c: string) => (c === ' ' ? ' ' : c);
  return (
    <div ref={box} className={`km-warp ${ready ? 'is-ready' : ''} ${className ?? ''}`} aria-hidden>
      {units.map((u, r) => (
        <span key={`m-${r}-${u}`} className="km-wm">
          {[...u].map((c, i) => <span key={i}>{ch(c)}</span>)}
        </span>
      ))}
      {units.map((u, r) =>
        Array.from({ length: REPS }, (_, rep) =>
          [...u].map((c, i) => (c === ' ' ? null : (
            <span key={`${u}-${r}-${rep}-${i}`} className="km-wl" data-r={r} data-k={rep} data-i={i}>{c}</span>
          ))),
        ),
      )}
    </div>
  );
}

/* ───────── header ───────── */
type Tone = 'hero' | 'light';
function Header() {
  const [tone, setTone] = useState<Tone>('hero');
  const [open, setOpen] = useState(false);
  const time = useViennaTime();
  useEffect(() => scrollLoop(() => {
    let t: Tone = 'light';
    document.querySelectorAll<HTMLElement>('.km [data-tone]').forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top <= 28 && r.bottom > 28) t = s.dataset.tone as Tone;
    });
    setTone(t);
  }), []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open]);
  return (
    <header className={`km-head is-${tone} ${open ? 'is-open' : ''}`}>
      <a href="#top" className="km-head-brand km-lab" onClick={() => setOpen(false)}>
        <b>Krumm Studio</b>
        <span>Motion &amp; identity</span>
      </a>
      <nav className="km-head-nav km-lab" aria-label="Sections">
        {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.l}</a>)}
      </nav>
      <p className="km-head-time km-lab">
        <span>Vienna {time}</span>
        <span>{STUDIO.coords}</span>
      </p>
      <button type="button" className="km-head-menu km-lab" aria-expanded={open} aria-controls="km-menu" onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <div id="km-menu" className="km-menu" aria-hidden={!open}>
        <nav aria-label="Menu">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <small className="km-lab">{pad(i + 1)}</small>{n.l}
            </a>
          ))}
        </nav>
        <p className="km-lab">{STUDIO.email}<br />{STUDIO.phone}<br />Vienna {time}</p>
      </div>
    </header>
  );
}

/* ───────── hero ───────── */
function Hero() {
  const sec = useRef<HTMLElement>(null);
  const fig = useRef<HTMLElement>(null);
  const tall = useMedia(MOBILE);
  useEffect(() => scrollLoop(() => {
    const s = sec.current, f = fig.current;
    if (!s || !f) return;
    const r = s.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    f.style.setProperty('--t', (span > 0 ? clamp(-r.top / span, 0, 1) : 0).toFixed(4));
  }), []);
  return (
    <section ref={sec} id="top" className="km-hero" data-tone="hero">
      <div className="km-hero-stick">
        <h1 className="km-sr">Krumm, a motion and identity studio in Vienna. Bent on motion.</h1>
        <WarpType
          rows={tall ? HERO_ROWS.tall : HERO_ROWS.wide}
          depth={tall ? [0.42, 0.33] : [0.28, 0.22]}
          spin={tall ? 1.5 : 0.85}
          track={sec}
          mode="pin"
          intro
          className="km-hero-type"
        />
        <figure ref={fig} className="km-hero-photo">
          <Photo src="hero.jpg" alt="Lea Hofbauer, founder of Krumm, sitting in the studio and laughing" />
        </figure>
        <div className="km-hero-foot km-lab">
          <p><span className="km-wide-only">Pictured: </span>Lea Hofbauer, founder<br /><span className="km-wide-only">In the studio, </span>October 2026</p>
          <a href="#work">Scroll to bend <Arrow dir="d" /></a>
          <p><span className="km-wide-only">{STUDIO.street}<br /></span>{STUDIO.city}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── statement ───────── */
function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = useMemo(() => STATEMENT.split(' ').map((w) => ({ t: w.replace(/\*/g, ''), acc: w.includes('*') })), []);
  useEffect(() => scrollLoop(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    el.style.setProperty('--p', clamp((vh * 0.9 - r.top) / (r.height + vh * 0.35), 0, 1).toFixed(4));
  }), []);
  return (
    <section className="km-intro" data-tone="light" aria-label="About the studio">
      <Sticker r={-6} className="km-pos-in">{`Since ${STUDIO.est}`}</Sticker>
      <div className="km-intro-side">
        <p className="km-lab">(01) Studio</p>
        <dl className="km-facts">
          <div><dt className="km-lab">Founded</dt><dd>{STUDIO.est}, Vienna</dd></div>
          <div><dt className="km-lab">People</dt><dd>{STUDIO.people}, nine languages</dd></div>
          <div><dt className="km-lab">Working</dt><dd>Europe, mostly by train</dd></div>
        </dl>
      </div>
      <p ref={ref} className="km-intro-text" style={vars({ '--n': words.length })}>
        {words.map((w, i) => (
          <span key={i} className={w.acc ? 'is-acc' : ''} style={vars({ '--i': i })}>{w.t}{' '}</span>
        ))}
      </p>
    </section>
  );
}

/* ───────── work drum ───────── */
function Work() {
  const [tag, setTag] = useState<Tag | 'All'>('All');
  const list = useMemo(() => WORK.filter((w) => tag === 'All' || w.tags.includes(tag)), [tag]);
  const n = list.length;
  const sec = useRef<HTMLElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(0);
  const reduced = useReduced();
  const cur = list[Math.min(act, n - 1)];

  useEffect(() => {
    const rows = [...(drum.current?.querySelectorAll<HTMLElement>('.km-row') ?? [])];
    return scrollLoop(() => {
      const s = sec.current, d = drum.current;
      if (!s || !d) return;
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -40 || r.top > vh + 40) return;
      const span = r.height - vh;
      const t = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
      const p = t * (n - 1);
      const W = d.clientWidth;
      const wide = !window.matchMedia(MOBILE).matches;
      const rowH = rows[0]?.offsetHeight || 100;
      const step = wide ? 0.42 : 0.46;
      const R = rowH / step;
      const gMin = wide ? W * 0.03 : 0, gMax = wide ? W * 0.25 : 0;
      const a = clamp(Math.round(p), 0, n - 1);
      const loop = n >= 5;
      rows.forEach((el, i) => {
        let dl = i - p;
        if (loop) dl = ((((dl + n / 2) % n) + n) % n) - n / 2;
        const phi = dl * step;
        const fade = loop ? clamp((n / 2 - Math.abs(dl)) / 1.1, 0, 1) : 1;
        if (Math.abs(phi) > 1.5 || fade <= 0) { el.style.visibility = 'hidden'; return; }
        el.style.visibility = '';
        el.style.transform = `translateZ(${(-R).toFixed(1)}px) rotateX(${(-phi).toFixed(4)}rad) translateZ(${R.toFixed(1)}px)`;
        const o = smooth(clamp(1 - Math.abs(dl), 0, 1));
        el.style.setProperty('--gap', `${(gMin + (gMax - gMin) * o).toFixed(1)}px`);
        el.style.opacity = (clamp(1.12 - Math.abs(phi) * 0.5, 0.25, 1) * fade).toFixed(3);
        el.classList.toggle('is-on', i === a);
      });
      if (strip.current) strip.current.style.transform = `translateY(${((-p * 100) / n).toFixed(3)}%)`;
      setAct(a);
    });
  }, [n, tag]);

  const pos = (i: number) => {
    const s = sec.current;
    if (!s) return 0;
    const top = s.getBoundingClientRect().top + window.scrollY;
    return top + (n > 1 ? (i / (n - 1)) * (s.offsetHeight - window.innerHeight) : 0);
  };
  const goTo = (i: number) => window.scrollTo({ top: pos(clamp(i, 0, n - 1)) + 1, behavior: reduced ? 'auto' : 'smooth' });
  const pick = (t: Tag | 'All') => {
    if (t === tag) return;
    window.scrollTo({ top: pos(0) + 1, behavior: 'instant' });
    setAct(0);
    setTag(t);
  };

  return (
    <section ref={sec} id="work" className="km-work" data-tone="light" style={vars({ '--n': n })}>
      <div className="km-work-stick">
        <div className="km-work-top">
          <p className="km-lab">(02) Selected work <span className="km-grey">{pad(n)} of {pad(WORK.length)}</span></p>
          <div className="km-filter" role="group" aria-label="Filter work by discipline">
            {(['All', ...TAGS] as const).map((t) => (
              <button key={t} type="button" className="km-lab" aria-pressed={tag === t} onClick={() => pick(t)}>
                {t}<sup>{t === 'All' ? WORK.length : WORK.filter((w) => w.tags.includes(t)).length}</sup>
              </button>
            ))}
          </div>
        </div>

        <div className="km-work-win" aria-hidden>
          <div ref={strip} className="km-work-strip">
            {list.map((w) => <Photo key={`${tag}-${w.id}`} src={w.img} alt="" />)}
          </div>
        </div>

        <div ref={drum} className="km-drum">
          {list.map((w, i) => (
            <button key={`${tag}-${w.id}`} type="button" className="km-row" style={vars({ '--d': i })} onClick={() => goTo(i)} aria-label={`${w.a} ${w.b}: ${w.client}, ${w.year}`}>
              <span className="km-row-a">{w.a}</span>
              <span className="km-row-img"><Photo src={w.img} alt={w.alt} /></span>
              <span className="km-row-b">{w.b}</span>
            </button>
          ))}
        </div>

        <div className="km-work-meta">
          <div className="km-work-info" key={`${tag}-${cur.id}`} aria-live="polite">
            <p className="km-lab"><b>{cur.client}</b> <span className="km-grey">{cur.year}</span></p>
            <p className="km-work-text">{cur.text}</p>
          </div>
          <div className="km-work-ctl">
            <p className="km-lab km-work-tags">{cur.tags.join(' / ')}</p>
            <p className="km-work-count"><b>{pad(Math.min(act, n - 1) + 1)}</b>/{pad(n)}</p>
            <button type="button" className="km-sq" aria-label="Previous project" disabled={act <= 0} onClick={() => goTo(act - 1)}><Arrow dir="u" /></button>
            <button type="button" className="km-sq" aria-label="Next project" disabled={act >= n - 1} onClick={() => goTo(act + 1)}><Arrow dir="d" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── services ───────── */
function Services() {
  const [act, setAct] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="services" className="km-svc" data-tone="light">
      <div className="km-svc-head">
        <p className="km-lab">(03) Services</p>
        <h2 className="km-h2">What we bend</h2>
        <Sticker r={5} tone="ink" className="km-pos-sv">Mixed, never matched</Sticker>
        <p className="km-svc-intro">Six disciplines under one roof, usually mixed. Most projects start as an identity and end up moving.</p>
      </div>
      <div className="km-svc-grid">
        <div className="km-svc-drum" aria-hidden>
          <div className="km-svc-words">
            {SERVICES.map((s, i) => (
              <span key={s.key} className={i === act ? 'is-on' : ''}><span>{s.key}</span></span>
            ))}
          </div>
          <p className="km-lab km-svc-num">{pad(act + 1)} / {pad(SERVICES.length)}</p>
        </div>
        <ul className="km-svc-list" onPointerLeave={() => setAct((a) => (open ?? a))}>
          {SERVICES.map((s, i) => (
            <li key={s.key} className={open === i ? 'is-open' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setAct(i); }}>
              <button type="button" aria-expanded={open === i} aria-controls={`km-svc-${i}`} onFocus={() => setAct(i)} onClick={() => { setOpen((o) => (o === i ? null : i)); setAct(i); }}>
                <span className="km-lab">{pad(i + 1)}</span>
                <b>{s.name}</b>
                <i aria-hidden />
              </button>
              <div id={`km-svc-${i}`} className="km-svc-panel" role="region" aria-label={s.name}>
                <div>
                  <p className="km-svc-line">{s.line}</p>
                  <ul className="km-svc-items">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="km-lab km-svc-meta"><span>Typical timeline {s.time}</span><span>{s.from}</span></p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── numbers + clients ───────── */
function Count({ n }: { n: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.textContent = '0';
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = clamp((now - t0) / 1500, 0, 1);
        el.textContent = String(Math.round(n * expo(k)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = String(n); };
  }, [n]);
  return <b ref={ref}>{n}</b>;
}

function Numbers() {
  return (
    <section className="km-num" data-tone="light" aria-label="Numbers and clients">
      <div className="km-num-head">
        <p className="km-lab">(04) In numbers</p>
        <Badge text="BENT ON MOTION · SINCE 2013 · VIENNA ·" className="km-pos-bd" />
        <p className="km-num-intro">Independent since {STUDIO.est}. No holding company, no outsourcing: everything is designed, animated and drawn in one room in Mariahilf.</p>
      </div>
      <ul className="km-stats">
        {STATS.map((s) => (
          <li key={s.l}>
            <Count n={s.n} />
            <span>{s.l}</span>
          </li>
        ))}
      </ul>
      <div className="km-clients-head">
        <p className="km-lab">Clients, a selection</p>
        <p className="km-lab km-grey">{CLIENTS.length} of 96</p>
      </div>
      <ul className="km-clients">
        {CLIENTS.map((c) => (
          <li key={c.name}><b>{c.name}</b><span className="km-lab">{c.s}</span></li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── studio ───────── */
function Studio() {
  const fig = useRef<HTMLElement>(null);
  useEffect(() => scrollLoop(() => {
    const f = fig.current;
    if (!f) return;
    const r = f.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    f.style.setProperty('--y', clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1).toFixed(4));
  }), []);
  return (
    <section id="studio" className="km-studio" data-tone="light">
      <div className="km-studio-head">
        <p className="km-lab">(05) The studio</p>
        <h2 className="km-h2">Fourteen people<br />in one long room</h2>
        <Sticker r={-5} className="km-pos-st">Friday crit, 16:00</Sticker>
      </div>
      <div className="km-studio-grid">
        <figure ref={fig} className="km-studio-fig">
          <p className="km-lab km-studio-cap"><span>{STUDIO.street}, 2nd floor</span><span>Friday crit, 16:00</span></p>
          <Photo src="studio.jpg" alt="The Krumm team around a long table covered in printouts, tall windows behind" className="km-studio-photo" />
          <p className="km-lab km-studio-cap"><span>Former piano factory, Mariahilf</span><span>Photo: Tomás Ferreira</span></p>
        </figure>
        <div className="km-studio-copy">
          <p className="km-studio-lead">We work in one room on the second floor of an old piano factory. Designers sit next to animators, the type desk is at the back, and every Friday at four the whole studio crits the week on the big screen.</p>
          <ul className="km-team" aria-label="Team">
            {TEAM.map((t) => (
              <li key={t.name}><b>{t.name}</b><span>{t.role}</span><em className="km-lab">Since {t.since}</em></li>
            ))}
          </ul>
          <p className="km-team-more">And eight designers, animators and producers.</p>
          <a className="km-hire" href={`mailto:${STUDIO.jobs}?subject=Senior%20motion%20designer`}>
            <span><span className="km-lab">Hiring</span>Senior motion designer, full-time, Vienna</span>
            <Arrow dir="ne" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── index ───────── */
type SortKey = 'year' | 'project' | 'disc';
const SORTS: { k: SortKey; l: string }[] = [{ k: 'year', l: 'Year' }, { k: 'project', l: 'Name' }, { k: 'disc', l: 'Discipline' }];

function Index() {
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: 'year', dir: -1 });
  const [open, setOpen] = useState<number | null>(null);
  const rows = useMemo(() => [...INDEX].sort((a: Entry, b: Entry) => {
    const x = a[sort.k], y = b[sort.k];
    const c = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
    return c * sort.dir || a.no - b.no;
  }), [sort]);
  const by = (k: SortKey) => setSort((s) => (s.k === k ? { k, dir: s.dir === 1 ? -1 : 1 } : { k, dir: k === 'year' ? -1 : 1 }));
  return (
    <section id="index" className="km-index" data-tone="light">
      <div className="km-index-head">
        <h2 className="km-h2 km-index-h">Index</h2>
        <Sticker r={4} tone="ink" className="km-pos-ix">96 and counting</Sticker>
        <div className="km-index-ctl">
          <p className="km-lab">(06) Every project, 2019–2026</p>
          <div className="km-sort" role="group" aria-label="Sort projects">
            {SORTS.map((s) => (
              <button key={s.k} type="button" className="km-lab" aria-pressed={sort.k === s.k} onClick={() => by(s.k)}>
                {s.l}
                {sort.k === s.k && <Arrow dir={sort.dir === 1 ? 'u' : 'd'} />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <ul className="km-rows">
        <li className="km-rows-head km-lab" aria-hidden>
          <span>No.</span><span>Project</span><span>Client</span><span>Discipline</span><span>City</span><span>Year</span><span />
        </li>
        {rows.map((e) => (
          <li key={e.no} className={open === e.no ? 'is-open' : ''}>
            <button type="button" aria-expanded={open === e.no} aria-controls={`km-ix-${e.no}`} onClick={() => setOpen((o) => (o === e.no ? null : e.no))}>
              <span className="km-lab">{pad(e.no)}</span>
              <b>{e.project}</b>
              <span className="km-rows-client">{e.client}</span>
              <span>{e.disc}</span>
              <span className="km-rows-city">{e.city}</span>
              <span className="km-rows-year">{e.year}</span>
              <i aria-hidden />
            </button>
            <div id={`km-ix-${e.no}`} className="km-rows-panel" role="region" aria-label={e.project}>
              <div>
                <p>{e.text}</p>
                <p className="km-lab"><span className="km-grey">Credits</span> {e.credits}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── contact ───────── */
type Brief = { name: string; email: string; company: string; needs: string[]; budget: string; when: string; msg: string };
const EMPTY: Brief = { name: '', email: '', company: '', needs: [], budget: BUDGETS[1], when: WHEN[1], msg: '' };

function Contact() {
  const band = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef(0);
  const tall = useMedia(MOBILE);
  const [f, setF] = useState<Brief>(EMPTY);
  const [err, setErr] = useState<Partial<Record<keyof Brief, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const set = <K extends keyof Brief>(k: K, v: Brief[K]) => {
    setF((o) => ({ ...o, [k]: v }));
    if (err[k]) setErr((e) => ({ ...e, [k]: undefined }));
  };
  const toggle = (x: string) => set('needs', f.needs.includes(x) ? f.needs.filter((y) => y !== x) : [...f.needs, x]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Partial<Record<keyof Brief, string>> = {};
    if (!f.name.trim()) x.name = 'Tell us who you are.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) x.email = 'We need an email address we can answer.';
    if (!f.needs.length) x.needs = 'Pick at least one discipline.';
    if (f.msg.trim().length < 20) x.msg = 'A couple of sentences, please (20 characters or more).';
    setErr(x);
    const first = (Object.keys(x) as (keyof Brief)[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-f="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    timer.current = window.setTimeout(() => setState('done'), 1100);
  };
  const reset = () => { setF(EMPTY); setErr({}); setState('idle'); };

  return (
    <section id="contact" className="km-contact" data-tone="light">
      <div ref={band} className="km-contact-band">
        <p className="km-sr">Let’s bend something.</p>
        <WarpType rows={tall ? ['Let’s bend', 'something'] : ['Let’s bend something']} depth={tall ? [0.34, 0.26] : [0.3, 0.22]} spin={tall ? 1.4 : 0.9} track={band} mode="pass" className="km-contact-type" />
      </div>
      <div className="km-contact-grid">
        <div className="km-contact-side">
          <p className="km-lab">(07) Contact</p>
          <h2 className="km-contact-h">Start a project</h2>
          <Sticker r={-4} tone="ink" className="km-pos-ct">Reply in 2 days</Sticker>
          <p className="km-contact-intro">Tell us what you are making. We answer every brief within two working days, usually with questions and a rough timeline.</p>
          <dl className="km-contact-dl">
            <div><dt className="km-lab">New work</dt><dd><a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a></dd></div>
            <div><dt className="km-lab">Phone</dt><dd><a href={`tel:${STUDIO.phoneHref}`}>{STUDIO.phone}</a></dd></div>
            <div><dt className="km-lab">Studio</dt><dd>{STUDIO.street}<br />{STUDIO.city}</dd></div>
            <div><dt className="km-lab">Jobs</dt><dd><a href={`mailto:${STUDIO.jobs}`}>{STUDIO.jobs}</a></dd></div>
          </dl>
        </div>

        {state === 'done' ? (
          <div className="km-done" role="status">
            <p className="km-lab">Brief received</p>
            <p className="km-done-h">Thanks, {f.name.trim().split(' ')[0]}.</p>
            <p className="km-done-t">Lea or Jonas will reply to <b>{f.email.trim()}</b> within two working days.</p>
            <dl className="km-done-dl">
              <div><dt className="km-lab">Disciplines</dt><dd>{f.needs.join(', ')}</dd></div>
              <div><dt className="km-lab">Budget</dt><dd>{f.budget}</dd></div>
              <div><dt className="km-lab">Timing</dt><dd>{f.when}</dd></div>
              {f.company.trim() && <div><dt className="km-lab">Company</dt><dd>{f.company.trim()}</dd></div>}
            </dl>
            <button type="button" className="km-ghost km-lab" onClick={reset}>Send another brief</button>
          </div>
        ) : (
          <form ref={form} className="km-form" onSubmit={submit} noValidate>
            <label className={`km-field ${err.name ? 'is-bad' : ''}`}>
              <span className="km-lab">Name *</span>
              <input data-f="name" value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" aria-invalid={!!err.name} />
              {err.name && <em className="km-err">{err.name}</em>}
            </label>
            <label className={`km-field ${err.email ? 'is-bad' : ''}`}>
              <span className="km-lab">Email *</span>
              <input data-f="email" type="email" value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" aria-invalid={!!err.email} />
              {err.email && <em className="km-err">{err.email}</em>}
            </label>
            <label className="km-field">
              <span className="km-lab">Company</span>
              <input value={f.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" />
            </label>
            <label className="km-field">
              <span className="km-lab">Timing</span>
              <select value={f.when} onChange={(e) => set('when', e.target.value)}>
                {WHEN.map((w) => <option key={w}>{w}</option>)}
              </select>
            </label>
            <fieldset className={`km-field km-wide ${err.needs ? 'is-bad' : ''}`}>
              <legend className="km-lab">What do you need? *</legend>
              <div className="km-chips">
                {NEEDS.map((x, i) => (
                  <button key={x} type="button" data-f={i === 0 ? 'needs' : undefined} aria-pressed={f.needs.includes(x)} onClick={() => toggle(x)}>{x}</button>
                ))}
              </div>
              {err.needs && <em className="km-err">{err.needs}</em>}
            </fieldset>
            <fieldset className="km-field km-wide">
              <legend className="km-lab">Budget</legend>
              <div className="km-chips" role="radiogroup" aria-label="Budget">
                {BUDGETS.map((b) => (
                  <button key={b} type="button" role="radio" aria-checked={f.budget === b} onClick={() => set('budget', b)}>{b}</button>
                ))}
              </div>
            </fieldset>
            <label className={`km-field km-wide ${err.msg ? 'is-bad' : ''}`}>
              <span className="km-lab">About the project * <span className="km-grey">{f.msg.trim().length} / 20+</span></span>
              <textarea data-f="msg" rows={4} value={f.msg} onChange={(e) => set('msg', e.target.value)} aria-invalid={!!err.msg} placeholder="What it is, who it is for, and when it needs to be out." />
              {err.msg && <em className="km-err">{err.msg}</em>}
            </label>
            <button type="submit" className="km-submit km-wide" disabled={state === 'sending'}>
              <span>{state === 'sending' ? 'Sending…' : 'Send the brief'}</span>
              <Arrow dir="ne" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ───────── hooks: short statement + CTA between sections ───────── */
function HookRoll() {
  return (
    <section className="km-hook km-hook-paper" data-tone="light" aria-label="Call to action">
      <Sticker r={-7} tone="ink" className="km-pos-hk1">Fresh frames</Sticker>
      <RollType text="Stills are just slow films." />
      <div className="km-hook-foot">
        <p>Send us a logo that sits still. We send back one that doesn’t.</p>
        <a className="km-cta" href="#contact">Get it moving <Arrow dir="ne" /></a>
      </div>
    </section>
  );
}

function HookWarp() {
  const band = useRef<HTMLDivElement>(null);
  const tall = useMedia(MOBILE);
  return (
    <section className="km-hook km-hook-ink" data-tone="light" aria-label="Call to action">
      <Sticker r={6} tone="red" className="km-pos-hk2">Six weeks, usually</Sticker>
      <div ref={band} className="km-hook-band">
        <p className="km-sr">Make it move.</p>
        <WarpType rows={tall ? ['Make it', 'move'] : ['Make it move']} depth={tall ? [0.34, 0.26] : [0.3, 0.22]} spin={tall ? 1.3 : 0.9} track={band} mode="pass" className="km-hook-type" />
      </div>
      <div className="km-hook-foot">
        <p>Identity, titles, social packs, one team. Tell us what is standing still.</p>
        <a className="km-cta is-paper" href="#contact">Start a project <Arrow dir="ne" /></a>
      </div>
    </section>
  );
}

function HookJoin() {
  return (
    <section className="km-hook km-hook-red" data-tone="light" aria-label="Join the studio">
      <Sticker r={-5} tone="paper" className="km-pos-hk3">Type desk, at the back</Sticker>
      <RollType text="Pull up a chair." />
      <div className="km-hook-foot">
        <p>Fourteen people, one long room, a crit every Friday at four. We are hiring a senior motion designer.</p>
        <a className="km-cta is-paper" href={`mailto:${STUDIO.jobs}?subject=Senior%20motion%20designer`}>See the role <Arrow dir="ne" /></a>
      </div>
    </section>
  );
}

export function Krumm() {
  return (
    <div className="km">
      <ScrollUI />
      <Playful />
      <Header />
      <main>
        <Hero />
        <Statement />
        <HookRoll />
        <Work />
        <Services />
        <HookWarp />
        <Numbers />
        <Studio />
        <HookJoin />
        <Index />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
```

### `src/tokens.ts`

```ts
import raw from '@pastetaste/krumm/tokens.json';
import { compile } from '@pastetaste/dtcg';

/**
 * Krumm's design tokens, compiled from tokens.json at build time. Edit tokens.json to re-brand.
 * The page applies `cssVars` as an inline style on its root element; .km in the CSS reads them
 * with the original value as fallback, so nothing changes if a token is deleted.
 */
const compiled = compile(raw as Record<string, unknown>, 'km');

/** CSS custom properties (--km-color-…, --km-font-…), applied on the page root. */
export const cssVars = compiled.cssVars;
```


---

# Part 2 · Calm variant (Möbius specimen), only when asked

Use this only when the person asks for a calmer, simpler or lighter version of Krumm. It is the original reworked for Möbius rules (4-pt grid, less motion); section 11 lists what it drops.


## Krumm taste — a printed poster that moves when you scroll (v1.0)

The page is warm white paper, near-black ink and one signal red, with hairline rules and no cards. The name of the business is set in giant, very narrow, very heavy letters that wrap around an invisible cylinder and turn as you scroll. Everything else is quiet text so the type can be loud. Photos are black and white.

**Fits:** motion and identity studios, design and film studios, event series, sports clubs, festivals, music and art schools, radio and record labels  ·  **Also works for:** a running club with a season calendar, a theatre company, a print workshop  ·  **Not for:** restaurants and hotels (no warmth), health, law or finance (too loud), anything with very long names, shops with big product grids

## 0. How this taste works with web-design
- Keeps from web-design: 0 (ask first), 1 (five decisions), 3 (anatomy), 3b base (nav, footer, basics, shape rules), 6 (imagery), 7b (grid + 4-pt spacing), 8 (motion rules + reduced motion), 9 (copy), 10 (never ship), 11 (check + ui-check).
- Replaces: 2 (direction = kinetic), 4 (type = this taste's fonts), 5 (colour = this taste's palette). Armin, 11 Dec 2026: a picked taste brings its own fonts and colours; without a picked taste everything stays Möbius.
- Fonts load only from this taste's `fonts/fonts.css` copied into the site. Never Google Fonts or any CDN.
- The whole site is square (web-design 3b poster rule): `--r-box`, `--r-inner` and `--r-control` are all 0. No pills, no circles, no rounded corners anywhere.
- Heavy condensed caps are allowed here, and only in the display moments listed in section 3. Everywhere else the Möbius rule of sentence case and normal weights holds.

## 1. The idea and the signature moment
**Idea:** the site moves the way the business moves, so the type is the only animated thing and the rest holds still.

**Signature moment, the bent hero.** The hero is a tall section (230vh on desktop, 190vh on phone) with a pinned 100vh stage inside it. On the stage the business name is set in two (phone: four) rows of giant red letters. Every letter sits on the inside of a vertical cylinder, seen from its axis. Letters near the screen edges come closer, grow taller and lean over; letters in the middle shrink and stand straight. Scrolling spins the cylinder, the first row one way, the second row the other way. On load the type starts almost flat and far away (a huge perspective) and settles into its bend over 1.2 s. A 4:3 black-and-white portrait opens in the centre from a 0 % square with a clip-path (1.5 s, starts 0.55 s after load) and grows 22 % as you scroll. A one-line corner label sits at each bottom edge. When the pinned section ends, the type has turned about one box width and the next section scrolls in. Build details are in section 8, move 1.

## 2. Page anatomy (in this order)
| # | Section | What it does | Taste detail |
|---|---|---|---|
| 1 | Header | fixed bar: wordmark, 3-5 links, local time, one CTA | 11 px wide caps in red on the hero, paper background with ink-red text after it; the CTA is a square button |
| 2 | Hero | the business name as bent type + one portrait or object photo | pinned 230vh, two rows (phone four), portrait in the middle, three corner labels at the bottom |
| 3 | Statement | what we do in one big paragraph + three facts | left column: label, hairline list of facts; right: 70 px medium text whose words light up one by one as it scrolls |
| 4 | Roll band (optional) | one short claim, one line of pitch, one button | headline in condensed black whose letters wave as the band crosses the screen; paper ground |
| 5 | Work drum | projects as huge names on a rolling drum, filters, count | pinned, 100vh + 62vh per project; the active row opens with its photo in the gap; filters and prev/next are square buttons |
| 6 | Services | 4-6 services as an accordion + a word drum | left: sticky stack of squashed words, the open one at full height; right: hairline list, panel with line, items, time, price |
| 7 | Bent band | one command line bent by the same cylinder, one button | ink ground, runs while the band crosses the screen; the second use of the signature |
| 8 | Numbers + clients | four huge counted numbers, a client grid | numbers in red condensed black, count up once; client names in plain 600 text, hairline cells |
| 9 | Studio | team photo, lead paragraph, people list, hiring link | photo caption in red; list rows are name, role, year; ink block for the open role |
| 10 | Index | every project in a sortable table with open rows | giant "Index" in red, sort by year, name or type; phone: two-line rows |
| 11 | Contact + footer | huge bent or plain contact line, brief form, footer | underline-only inputs, chips for needs and budget, one black submit; footer in four columns |

## 3. Type
One family, Archivo (variable, bundled), in three widths. Set the width with `font-stretch` (the bundled face declares 62%–125%); `font-variation-settings: "wdth" 62` does the same and is the fallback. Never set both to different values, the variation setting wins.

| Role | Weight | Width | Case | Where |
|---|---|---|---|---|
| Display | 900 | 62 | UPPERCASE | hero rows, section titles, work drum rows, services word drum, big numbers, roll and bent bands, "Index", the contact line, full-screen phone menu links |
| Text | 400, 500, 600 | 100 | sentence case | everything else: statement (500), lists and titles (600), body (400) |
| Label | 600 | 112 | UPPERCASE | corner labels, nav, table heads, captions, section numbers |

Display sizes (line-height 0.8, letter-spacing −0.004em, `text-wrap` not used):
- Hero: `font-size: min(16vw, 25.5vh)` desktop, `min(23vw, 12.5vh)` phone.
- Section title: `clamp(64px, 9.4vw, 170px)`, phone 19vw. Work drum row: `min(12vw, 19.5vh)`, phone 14.5vw.
- Stat number: `clamp(112px, 13.5vw, 240px)`, phone 30vw. Roll band: `clamp(88px, 15vw, 270px)`, phone 21vw. "Index": `clamp(120px, 23vw, 420px)`, phone 40vw.
- Display caps are limited to these moments. Buttons, client names, the submit button, footer links and form text are never condensed caps.

Text sizes: body 16 px / 1.5 (template 15 px raised to the Möbius minimum); statement `clamp(32px, 4.15vw, 70px)` / 1.04, −0.03em; lead paragraphs `clamp(20px, 1.6vw, 24px)` / 1.3, −0.015em; list titles `clamp(24px, 2.3vw, 36px)` / 1.08, −0.025em; labels 11 px / 1.3, +0.045em. Numerals tabular everywhere. Section numbers are written "(03) Services" as a plain label in the left grid column, never a boxed tag above a title.

```css
:root{
  --t-font-display:"Archivo","Helvetica Neue",Arial,sans-serif;   /* 900, wdth 62, caps */
  --t-font-text:"Archivo","Helvetica Neue",Arial,sans-serif;      /* 400-600, wdth 100 */
  --t-font-mono:"Archivo","Helvetica Neue",Arial,sans-serif;      /* no mono face: labels use wdth 112, 600, caps */
}
.display{font-family:var(--t-font-display);font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.8;letter-spacing:-.004em}
.label{font-family:var(--t-font-mono);font-weight:600;font-stretch:112%;font-size:11px;line-height:1.3;letter-spacing:.045em;text-transform:uppercase}
body{font-family:var(--t-font-text);font-stretch:100%;font-weight:400}
```

## 4. Colour
```css
:root{
  --t-bg:#f5f4f0;          /* paper */
  --t-surface:#f5f4f0;     /* same as paper on purpose: no cards, only hairlines */
  --t-panel:#0e0e0e;       /* inverted band, hire block, submit */
  --t-ink:#0e0e0e;
  --t-muted:#6b6963;       /* secondary text, 5.0:1 on paper */
  --t-line:#d9d6cf;        /* hairlines; the strong rule is --t-ink */
  --t-ph:#cdcbc5;          /* empty photo block */
  --t-accent:#e5322a;      /* display type only (large text, 3.96:1 on paper) */
  --t-accent-text:#c4231c; /* small red text and red fills, 5.3:1 on paper */
  --t-on-accent:#f5f4f0;   /* text on a red fill, 5.3:1 */
}
@media (prefers-color-scheme: dark){
  :root{
    --t-bg:#0e0e0e; --t-surface:#0e0e0e; --t-panel:#f5f4f0;
    --t-ink:#f5f4f0; --t-muted:#a09e97; --t-line:#2e2d2b; --t-ph:#1b1b1a;
    --t-accent:#e5322a;       /* display only, 4.45:1 on black */
    --t-accent-text:#ff5a50;  /* small text and fills, 6.3:1 on black */
    --t-on-accent:#0e0e0e;
  }
}
```
- Red is the display colour: hero, section titles, the "Index", the stat numbers, the active drum row, the corner labels, the open item in a list. Ink carries inactive drum rows, body and the strong rules. Aim for about 15 % red on any screen.
- Red fills (selected filter, chip, hover of a button, red band) use `--t-accent-text` with `--t-on-accent`, never `--t-accent` with small text.
- Never colour: body text, hairlines, form borders (they stay ink; only the focus underline and the error underline turn red, plus an error sentence), photos.
- The page has no gradient, no shadow, no blur, no glow. Dark ground is the inversion: ink and paper swap, red stays.

## 5. Shape and spacing
- Square family only: `--r-box:0; --r-inner:0; --r-control:0`. Controls use `--h-control:48px`, filter and sort chips `--h-chip:36px` on desktop and 44 px on phone (tap target). Buttons, chips, inputs, the submit and the back-to-top are all square. Borders are 1 px ink for controls, 1 px `--t-line` for dividers, a 1 px ink rule opens each list.
- Gutter `--t-gut: clamp(16px, 1.67vw, 28px)`. 12-column grid with that gap, no visible guides. Section padding 128 px top and bottom on desktop, 64–96 px on phone; sections that carry a title add header height (64 px) to the top padding because the sticky header must not cover them. Header height `--t-hh:64px` (phone 56 px).
- Inside sections use the web-design scale (4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128). Hairline list rows pad 12 px top and bottom, big list rows 24 px.
- Photos have no radius and no border. Hero portrait 4:3, width `min(30vw, 50vh)` (phone 58vw).

## 6. Motion
- Tokens: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` for entrances and the drum; `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` for colour and state changes. Durations 160 ms (hover, colour), 320 ms (header tone, small panels), 700 ms (accordion, word drum, image fade-in), 1200 ms (hero intro, number count).
- **The orchestrated moment is the hero.** The two bent bands and the roll band reuse the same idea, which is the signature and not a second effect. The statement light-up, the drum, the accordion and the counters are state changes tied to scroll, not entrances.
- Scroll-driven, all transform only: hero cylinder, work drum rotation, bent band, roll band waves, statement word opacity, hero portrait scale, studio photo drift (desktop only).
- Still: header (except tone swap), lists, forms, footer, all photos once loaded (opacity 0 to 1 over 700 ms, no movement).
- Hover: colour swap to red with a 1 px underline that draws left to right (320 ms) on links and nav; buttons swap fill to red. No scale, no rotate, no lift.
- Reduced motion: hero stays at its starting bend (no intro, no spin), bent bands the same, roll band letters stand straight, statement fully visible, counters show the final number, drum still follows the scroll because it is the navigation (rows rotate but nothing else animates), all transitions 0.01 ms, smooth scroll off.
- Phone: no parallax (the studio photo does not drift). The hero cylinder is kept because it is the signature; it is cheaper there (four short rows, deeper bend, same letter culling).

## 7. Imagery
- Real photographs only, always shown black and white: `filter: grayscale(1) contrast(1.06)` on every photo, so colour originals work. A missing photo shows the grey `--t-ph` block, never a broken icon.
- Subject: people at work and bodies in motion, shot honestly: a dancer mid-leap, hands on a mixing desk, a runner at dawn, a crowd under strobes, a designer in front of proofs. Hard daylight or practical light, strong blacks, visible grain from the camera (not added in CSS), no stock smiles, no gradients, no illustration.
- Slots: hero portrait 4:3 (2000×1500); each project 3:2 (2000×1334); studio team photo 3:2; the work-drum row image sits in the gap between two halves of the project name and is as tall as the letters. Photos are cropped to the slot, never stretched.
- Example prompt: "Black and white documentary photograph of a woman in her forties laughing, sitting at a long worktable in a bright studio, proofs of huge letters pinned on the wall behind her, natural window light from the left, 35 mm, slightly grainy, strong blacks, no retouching, 4:3."

## 8. Signature moves (how to build them)
1. **Bent type (hero, bent band).** What you see: the business name wraps round a cylinder and turns with the scroll.
   - Build the box: `position:absolute`, display style. Per row, one hidden measuring span; per letter, a separate span, 5 repeats of the row. Letters are drawn at 200 % font size and scaled by 0.5 so they stay sharp when magnified.
   - A row unit is the row text plus two spaces. Measure every letter's centre in it; each row is shifted by 0.27 of a unit per row index.
   - Each frame: `a = base + sp` (row 1: `base − sp`), wrapped into ±half the row length. `P` is the perspective radius. `q = a/P`, `X = a·(1 + 0.035·q²)`, `θ = atan(X/P)`, `c = cos θ`.
   - Letter transform: `translateZ(P) rotateY(−θ) translateZ(−P) scale((1 + 0.105·q²)·c²·0.5, 0.5)`. Set `perspective: P` on the box. Hide letters beyond `W/2 + 1.8 × font-size`.
   - `P` runs from 5× box width at load to `W · lerp(0.28, 0.22, t)` (phone `0.42 → 0.33`), `t` = pinned scroll progress, eased expo-out over 1.2 s. `sp = t · 0.85 · W` (phone `1.5 · W`) plus a start offset `(1 − ease)·0.45·W`.
   - Wait for `document.fonts.ready` before measuring; re-measure on resize. In the bent band, `t` is how far the band has crossed the viewport instead of the pin.
   - Rows: hero `["NAME OF BUSINESS", "THE ONE-LINE PROMISE"]`; phone: the same words on four lines. Keep the real text in a visually hidden `h1`, mark the warp box `aria-hidden`.
   - Reduced motion: lay out once at the starting bend, no loop. 390 px: four rows, `min(23vw, 12.5vh)`.
2. **Work drum.** What you see: project names as giant rows on a vertical drum, the one in front splits open to show its photo.
   - Section height `100vh + (n − 1) · 62vh` (phone 58svh) with a sticky 100svh stage. Progress `p = t · (n − 1)`.
   - Each row is a full-width grid `[name-a | gap | name-b]` (for example "HALLE" and "NORD"), `position:absolute`, centred. Row `i` gets `translateZ(−R) rotateX(−φ) translateZ(R)` with `φ = (i − p) · 0.42` rad, `R = rowHeight / 0.42`, on a parent with `perspective: 4200px`.
   - Opacity `clamp(1.12 − |φ|·0.5, .25, 1)`; hide rows with `|φ| > 1.5`. With 5 or more projects the list loops (offset wrapped to ±n/2, fade near the seam).
   - The gap grows from 3 % of width to 25 % for the front row and holds its photo; the front row is red. Under it: title, year, tags, one 17 px sentence, a count "03 / 06" in display type, square prev/next buttons, filter chips that jump back to the start.
   - Rows are real buttons that scroll to their position. Phone: gap 0.2em, no image in the gap; a 16:10 photo window above the drum slides a vertical strip of all photos in step.
3. **Roll band.** What you see: a huge claim whose letters wave like a flag while the band crosses the screen. Build: split into words (no break inside a word) and letters; progress `p` = band travel across the viewport (0 to 1). For letter `j` of `n`: `x = j/(n−1)·2 − 1`, phase `= p·2.4π + j·0.42`, `s = sin(phase)`; `transform: translateY(s·0.09em) rotate(−5°·s + x·(p−0.5)·12°) scale(1 − 0.06x², 1 + 0.32x²)`. Centre-aligned, 15vw. Real text in `aria-label`. Reduced motion: letters at `p = 0.5`, still. 390 px: 21vw, wraps by word.
4. **Statement light-up.** The paragraph is split into word spans. Progress `p` = how far the paragraph has passed 90 % of the viewport height. Word `i` of `n` has opacity `clamp(0.13, p·n·1.2 − i, 1)`; words marked as important are red (`--t-accent-text` if they are small, `--t-accent` at the 70 px size). Reduced motion: all words opacity 1.
5. **Squashed-word accordion (services).** A sticky left column lists the service names in display type, each squashed to 21 % of its height (`transform: scaleY(.2125)`, origin top, row height 0.17em) except the open one, which animates to full height and red over 700 ms ease-out. The right column is a hairline accordion (`grid-template-rows: 0fr → 1fr`, 700 ms); opening or hovering an item sets the left word. Phone: the word stack sticks under the header as a bar, the list scrolls below it, panel items in one column.

## 9. Fitting it to another business
- **Running club or event series (for example "Laufwerk", a city run series).** The hero is the series name on row one and the date or season on row two ("LAUFWERK / SAISON 2027"), the portrait is a runner at dawn. The work drum becomes the calendar of races: each row is a race name split in two ("RING" / "LAUF"), the opened row shows route photo, distance, date and a "Register" button; filters are 5 km, 10 km, half, trail. Services become "Run with us" tiers (weekly crew, race team, kids). Numbers: runners, races, years, finishers. The index is the archive of past editions, sortable by year or distance. The bent band says "Start line, 07:00."
- **Music school (for example "Tonwerk").** Hero rows "TONWERK" / "MUSIC SCHOOL", portrait of a teacher with an instrument, black and white. The drum is the list of instruments or courses (PIANO, VIOLIN, DRUMS, VOICE), each opening to a teacher photo, age range and lesson length. The accordion lists programmes (first lessons, ensemble, exam preparation) with price per month. The studio section is the teacher list with instrument and years; the index is the concerts archive. The roll band says "Everyone starts as a beginner." Contact is a trial-lesson form with chips for instrument and age.
- **Independent radio or label.** The wordmark compresses and stretches in the hero; the drum is the show list with host photos; numbers are listeners, shows, years. The footer carries the stream link.

## 10. Never with this taste
- No green, no second accent colour, no gradients, no sparkle icons, no grain or noise overlays.
- No pill or round shapes: no rounded buttons, round badges, round social icons or round back-to-top.
- No pill "eyebrow" labels or rotated sticker tags above or beside headings. A plain 11 px label in the grid is the only kind.
- No fade-up or bounce on every block. Only the display type moves, plus the quiet state changes in section 6.
- No condensed black caps outside the display list in section 3 (no button labels, client names, form text or footer text in it).
- No more than two bent bands plus the hero, and never two bent displays visible at once.
- No second typeface, no serif, no dot-matrix, no italics. No colour photos, no photo with text on it.
- No long business names in the hero: more than about 18 characters per row make the cylinder unreadable; shorten or split into rows.

## 11. Changes from the PasteTaste original (what we reworked)
- Tokens renamed from `--km-*` to `--t-*`; the template's `--paper/--ink/--red/--grey/--line/--ph` map to `--t-bg/--t-ink/--t-accent/--t-muted/--t-line/--t-ph`.
- **Contrast fixed.** Red `#e5322a` on paper is 3.96:1 and the template used it for 11 px labels, nav and small fills. Kept only for display type; added `--t-accent-text #c4231c` (5.3:1) for small text and fills. Grey `#8c8a84` (3.1:1) became `#6b6963` (5.0:1); the textarea placeholder `#aaa8a1` uses the muted colour.
- **Dark set designed** (the template is light only): ink and paper swap, `#ff5a50` for small red, line `#2e2d2b` and placeholder `#1b1b1a` derived from the template's `ink2`. The template's own ink band stays ink in light mode and turns paper in dark mode.
- **Removed pills and circles** (template used them for stickers, the CTA, newsletter field and button, social icons, back-to-top, the rotating badge). All square now. Stickers and the rotating text badge were dropped altogether (they were decoration, and pill-like tags). The back-to-top button is square.
- **Removed the bouncy layer**: the `boing` overshoot curve, `km-rv` reveals (46 px up, rotated, scaled, on every big heading), and the rotate/lift hovers on buttons, chips, stats, clients, team and photos. Hover is now a colour swap and an underline. Scroll-velocity sticker wobble removed with the stickers.
- Easing: the template's `ease` `(0.45, 0, 0.15, 1)` became the Möbius in-out `(0.65, 0, 0.35, 1)`; expo-out `(0.16, 1, 0.3, 1)` was already the Möbius one. Durations snapped to 160 / 320 / 700 / 1200 ms (the intro was 1.9 s, counters 1.5 s).
- **Caps limited to display**: in the template client names, the submit button, the footer email link, menu links and the stat captions also used condensed caps (800–900). Now only the display list in section 3; the phone menu keeps display caps because it is a poster moment.
- 4-point rounding: header 62 → 64 px (phone 54 → 56), control 46 → 48 px, section padding 150 → 128 px, 58 px title offset → 64 px, 11/9/7 px paddings → 12/8/8 px, body 15 → 16 px, progress line 3 → 4 px. Fluid display sizes (vw/vh) are left as in the template because they are scaled by the viewport.
- Focus ring is ink with 2 px offset (template: red). Selection colour uses the accent fill pair.
- Removed `lucide-react` (only arrows and social glyphs): arrows are an inline SVG path, social links are plain text links. Removed `next/font/google`: fonts come from `fonts/fonts.css`. The template's reduced-motion section said the type goes flat; the code actually keeps a static bend, which is what is described here. The brief calls the rotation "around the X axis"; the code rotates round the Y axis of the cylinder.
- Not carried over:
  - scroll-progress line is kept but optional;
  - live "Vienna" clock is optional and must use the real city of the business;
  - newsletter field dropped (no backend in a static site, add only if the client has a list);
  - the "Join" red band is optional.
- A nav CTA button was added to the header (web-design base) because the template had none. Stats, clients, team, prices, addresses and the founder portrait in the template are made up and must never be reused.

## 12. Check before you show it
- Bend: at 1440 and 390 the hero letters in the middle read clearly and the ones at the edges are cut cleanly, not overlapping the header. The `h1` text exists for screen readers. Resize the window: letters re-measure, no jump.
- The hero text is the real business name and fits two rows (four on phone) at about 12 characters per row. If it does not, shorten it.
- Zoom the page to 200 %: display type still fits, small text is 4.5:1 (check every red label on paper and on the dark set).
- No horizontal scroll at 390 px; the display type uses `overflow:hidden` only inside its box, not on the page.
- Count display moments: hero, drum, titles, numbers, bands. Nothing else uses width 62 or weight 900. Count red: it is display and the open item, not body.
- Reduced motion on: nothing spins, nothing is hidden, drum still navigates by scroll. Turn the OS setting on and check each bend box.
- Keyboard: drum rows, filters, accordion buttons and sort buttons are focusable with an ink ring; prev/next work; Escape closes the phone menu and focus returns to the menu button.
- Performance: scrolling at 60 fps in the hero on a mid-range phone (only transforms; off-screen letters hidden). If it drops, reduce repeats from 5 to 3 and keep it.
- Run ui-check at 1440 and 390 with the phone menu open and the accordion open.
