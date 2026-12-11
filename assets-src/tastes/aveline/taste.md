---
name: taste-aveline
description: Aveline website taste. Default: rebuild the full original Aveline page 1:1 (same layout, sections, motion), only the brand, text and photos change. Calm specimen variant at the end, only on request.
taste: aveline
direction: atmosphere
source: PasteTaste template aveline v1.0.0 (pastetaste.com/p/aveline), adapted for Möbius 2026-12-11
fonts: DM Sans (100–1000, variable; used at 400, 500, 600)
---

# Aveline taste

## Part 1 · The full original (default)

Armin, 11 Dec 2026: when someone picks or names Aveline, build **the original Aveline page, the same**: same sections in the same order, same layout, same components, same motion (pinned scenes, floating pieces, reveals, hovers, timings, easings), same sizes and colours. Change only what belongs to the business: name, logo, text, prices, contacts, photos. Do not simplify, do not "improve", do not swap it for the calm variant.

How:
1. Read the original brief (below) and every source file (below). They are the real live page, complete.
2. **React / Next site:** port the files as they are (keep the scoped root class and the CSS file), change only data and text.
   **Plain HTML site:** translate component by component into HTML + CSS + JS with the same structure, numbers, durations, easings and scroll distances. Keep every animation.
3. **Libraries:** the original uses `gsap` (with ScrollTrigger) and `lucide-react` where listed in its imports. Install them from npm into the site's build when the site has one, never from a CDN. Without a build, reproduce the same scroll scenes in your own JS with the same numbers; use inline SVG for icons.
4. **Fonts:** the original loads them via `next/font/google`. Use the same families from this taste's `fonts/` folder in the Tastes app instead (see Fonts below); never Google Fonts or a CDN.
5. **Demo photos:** 25 files, the same ones the live demo uses, are in the Tastes app at `/app-assets/by-id/<Tastes app id>/tastes/aveline/original/images/<file>` (on disk in the app's `static/tastes/aveline/original/images/`). Copy them into the site and keep the file names the code uses; replace them with the business's own photos when they give them (same aspect ratio, crop, never stretch). Source files are also there under `tastes/aveline/original/`.
6. Ignore any step in the brief that installs from the PasteTaste registry, runs `npx`, or downloads from pastetaste.com: everything is here. Keep the brief's interview (section 0) short: ask only what the person has not told you yet, in their language.
7. Check at 1440 and 390 that it looks and moves like the original before you show it.

Fonts: `/app-assets/by-id/<Tastes app id>/tastes/aveline/fonts/fonts.css` plus the `.woff2` files next to it. Find the Tastes app id with `mapi /api/apps`.

### Original brief (PasteTaste, without the registry install section)

### Vedra · Claude Code brief

You are installing **Vedra**, a pastetaste template that is a live page of the pastetaste site (`/p/aveline`), in the user's Next.js project. It is the real current page, not a simplified copy: what you install is what the visitor sees on the demo. Follow this brief exactly. Everything named here exists in the registry and the MCP server; do not invent files, props or tools.

#### 0. First, interview the user (before you change anything)

Install first (section I), download the demo photos (section H) and make sure `/aveline` renders. Then STOP and ask the questions below in ONE short message, in the user's own language. Every question has a safe default: "skip" means keep the demo content for that item. Do not edit anything until you have the answers; then summarise them in at most six lines and ask "ok?".

1. **Brand.** Business name, a one-line description, the site's language (the demo is English) and who the visitors are. The demo brand "Vedra" is written `vedra.tsx` 1×, `data.ts` 5×, `app/aveline/page.tsx` 5×; replace every one, including the page title and description in `app/aveline/page.tsx` and the screen-reader headline and alt texts. Other demo facts that are made up and must be replaced or confirmed: "Cesta svobode 14, 4260 Bled, Slovenia" (1×), "+386 4 555 01 20" (1×), "stay@vedra.example" (1×).
2. **Logo.** The page has no logo file: the brand is the text wordmark Vedra with a small dot in the navigation and the footer (`BRAND.name` in `data.ts`). Do you have a logo? Give me an SVG or PNG path (or paste the SVG). I will save it as `public/logo.svg` and use it in the navigation and the footer. Without a logo I keep the wordmark and change the name.
3. **Images.** The page uses 25 photographs (table in section H). Do you have photos for them? Give me a folder or file paths and tell me what goes where (or let me match them by content). I resize and convert them to WebP (max 2000 px wide), save them under `public/images/aveline/`, and keep the file names the code uses (or update the names in the data file) and the aspect ratio of the slot (crop, never stretch). For images the user does not have I keep the demo photo or, if they prefer, write a ready-to-paste prompt for an image generator that fits section B.
4. **Text.** Paste your own copy, or describe the business in 3–5 sentences and I will rewrite it. All visible text lives in `components/pastetaste/aveline/data.ts`: `BRAND` (name, tag, email, phone, address); `BREAKFAST_PP`; `FAQ` (6 entries: q, a); `FEATURED` (3 strings); `FOOT` (cols); `IMG` (text, 10 chars); `NAV` (4 entries: label, href); `PARTNERS` (6 strings); `PHOTOS` (hero, night, fjord, cabin, island, infinity, boat, hiker, hiker2, balcony); `PROPERTIES` (7 entries: id, name, place, country, rating, reviews, from, img, alt, pitch, tags, rooms); `QUOTES` (3 entries: q, body, name, where, ini); `STORY` (label, statement, body, stats); `STRIP` (5 strings); `TAX_PER_ADULT_NIGHT`; `img`, plus the headings written directly in `aveline.tsx`. I keep each text about as long as the demo so the layout holds. Which sections should I remove or reorder (section E)? Real team, clients, prices, address, email, phone and social links: give me the real ones, otherwise I keep clearly fake placeholders. The search bar, the booking dialog and the community sign-up are client-side demos: the search bar only opens the dialog with the chosen values, the booking validates a room, dates (arrival not in the past, departure after arrival), guests against the room's capacity, a name and an email and ends in a confirmation with a random VD- reference, and the email field shows a welcome message. Nothing is sent, stored or charged (the page says guests pay at the property), and availability is not checked: any dates from today on are accepted. Prices, room types, multipliers per room, ratings and FAQ answers are in `data.ts`. Ask the user where bookings should go (a booking engine or channel manager, an email, a form service, their own API route), how availability should be read, and wire it, or replace the dialog with a contact link.
5. **Look (optional).** Brand colours and fonts: I change only `components/pastetaste/aveline/tokens.json` (colours, easings, spacing) and the font import in `app/aveline/page.tsx` (`DM_Sans` as `--vd-face`).

Rules: never overwrite the user's own files without showing the change; never invent facts, prices, testimonials, logos or people; keep alt text meaningful; when done, run the build, open desktop (1440) and mobile (390) screenshots and show them.

#### A. Project Description

- **What it is:** the website of a group of seven boutique lodges, cabins and rooms from the Alps to the Adriatic. One long page: a full-screen dark photograph of a lit lodge by a lake with a headline and a search bar (where, dates, guests), a white panel that slides up over it with a scroll-filled story and three statistics, three large destination cards, a sideways carousel of all seven properties, a scrolling strip of perks, a "trusted stays" block with partner names and floating photos around a sign-up card, a book-direct band, a testimonial slider, an FAQ with a photo, and a final photograph with the footer. Every property card and button opens a dialog with property details, room types with galleries and a four-step booking.
- **Industry:** Hospitality · boutique hotels, lodges, cabins and short-stay rentals. **Audience of the site:** Small hotel groups, lodge owners and guesthouse brands that sell direct and want a dark, atmospheric landing page with their own booking steps instead of a booking-engine widget
- **Creative direction (taste):** atmosphere.
- **Signature moment:** the hero hand-over: the dark night photograph shrinks into a rounded frame while the white content panel slides up over it, and the search bar and headline lift away. Together with the booking dialog, which carries the choices from the search bar into a four-step flow (stay, dates, guests, review) with a price that follows the room type and number of nights.
- **What it contains:** 12 sections on one page: navigation, hero and search bar, story, destinations, property carousel, perks strip, trusted stays, book direct band, testimonials, FAQ, final call to action and footer, property and booking dialog.

#### B. Art Direction

- **Ground:** a near-black green night (`color.night`) behind the hero and the final section, and white (`#fff`) for the sliding panel, with a pale grey (`color.soft`) and hairline (`color.line`) on cards. Text is deep green-black (`color.ink`) and a mid grey-green (`color.mut`, `color.grey`).
- **Accent:** one forest teal (`color.acc`, darker `color.accD`) on small elements: focus rings, selected states, ratings, the booking steps and buttons.
- **Type:** one family, DM Sans (loaded as `--vd-face`), big sentence-case headlines with slightly negative tracking, a small label style above sections ("Our story", "FAQs").
- **Imagery:** moody architectural and landscape photography of lakes, cabins, treehouses and pools, mostly cool and dim; 25 files for hero, properties and room galleries. Cards are full-bleed photos with a gradient and white text.
- **Structure:** round pills and round dot icons with arrows, 34 px rounded hero frame, cards with 4:5 and 4:3 ratios, floating photos drifting around a card, an overlay dialog for details and booking.
- **Tone of voice:** quiet and direct: "Sleep where the night is dark and the lake is still", "Book direct, cancel free up to a week before."

#### C. Tech Stack

- Next.js 15+ (App Router), React 19, TypeScript. No Tailwind: the page ships its own stylesheet (`aveline.css`), scoped to the root class `.vd`, so it does not fight the rest of the project.
- npm: `lucide-react@^1.53.0`, `gsap@^3.15.0`. Registry dependency installed with the template: `dtcg` (compiles tokens.json).
- Fonts via `next/font/google` in the page file: `DM_Sans` as `--vd-face`. `next build` downloads Google fonts, so it needs network access.
- No WebGL, no environment variables, no API routes. The search bar, the booking dialog and the community sign-up are client-side demos: the search bar only opens the dialog with the chosen values, the booking validates a room, dates (arrival not in the past, departure after arrival), guests against the room's capacity, a name and an email and ends in a confirmation with a random VD- reference, and the email field shows a welcome message. Nothing is sent, stored or charged (the page says guests pay at the property), and availability is not checked: any dates from today on are accepted. Prices, room types, multipliers per room, ratings and FAQ answers are in `data.ts`. Ask the user where bookings should go (a booking engine or channel manager, an email, a form service, their own API route), how availability should be read, and wire it, or replace the dialog with a contact link.
- 4 source files, 78 KB; the root component is a client component, the page file is a server component.

#### D. Design Tokens

8 tokens, derived from the custom properties on `.vd` in the page's own CSS (`--vd-color-ink`, `--vd-color-mut`, `--vd-color-grey`, `--vd-color-acc`, `--vd-color-acc-d`, `--vd-color-soft` …). `tokens.json` (W3C DTCG) is compiled by `src/tokens.ts` and applied as an inline style on the page root; the stylesheet reads them as `--paper: var(--vd-color-paper, #f5f4f0)`, so the original value is the fallback. To re-brand, edit `tokens.json`; call `get_tokens` for the live list.

<!-- pt:tokens -->
Prefix `--vd-`. Source: `components/pastetaste/aveline/tokens.json` after install.

| Token | CSS variable | Value | Role |
|---|---|---|---|
| `color.ink` | `--vd-color-ink` | #0d1714 | --ink in vedra.css |
| `color.mut` | `--vd-color-mut` | #5d6965 | --mut in vedra.css |
| `color.grey` | `--vd-color-grey` | #a9b0ad | --grey in vedra.css |
| `color.acc` | `--vd-color-acc` | #1c6b5d | --acc in vedra.css |
| `color.accD` | `--vd-color-acc-d` | #134f44 | --acc-d in vedra.css |
| `color.soft` | `--vd-color-soft` | #f3f5f4 | --soft in vedra.css |
| `color.line` | `--vd-color-line` | #e3e8e6 | --line in vedra.css |
| `color.night` | `--vd-color-night` | #06100f | --night in vedra.css |
<!-- /pt:tokens -->

Rules when re-branding: `night` is the dark ground behind the hero photograph and the final section and must stay very dark; the sliding panel is white and `soft` and `line` are its light neutrals; `ink` stays near black. `acc` and `accD` are used on small elements only (selected states, ratings, steps, focus), so any mid-dark colour that holds white text works. The photographs are cool and dim; keep a similar mood.


#### E. Layout & Components

Order on the page, top to bottom. The sections are components inside `aveline.tsx` (only `Aveline` is exported); to remove or reorder one, edit the list returned by `Aveline` at the bottom of that file. Shared pieces (scroll progress, back-to-top, stickers, badges, footer) live in the other source files.

<!-- pt:sections -->
| # | id | File · export | Behaviour |
|---|---|---|---|
| 1 | `nav` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Fixed bar with links on the left, the Vedra wordmark in the middle and a Book a stay button on the right; it is transparent over the hero and turns white and blurred after it. A burger opens a full-screen menu on small screens. Inside the Vedra component. |
| 2 | `top` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Full-screen night photograph with an eyebrow, a headline, a subline and a search bar (property or anywhere, check in, check out, guests, Search); Search opens the booking dialog with those values. Inside the Vedra component. |
| 3 | `story` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | White panel with the label "Our story", a large statement whose second half fills from grey to black as you scroll, a Learn more link, a paragraph with guest numbers and three statistics (38k guests, 4.9 rating, 7 properties). Inside the Vedra component. |
| 4 | `stays` | `components/pastetaste/aveline/vedra.tsx` · `PropCard` | Heading "Our most amazing destinations" and three property cards (one large) with photo, rating, name and place; a card opens the property dialog. |
| 5 | `rail` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Heading "Discover your ideal stay" with previous and next buttons and a sideways scrolling rail of all seven properties (photo, rating, name, place, price from). Inside the Vedra component. |
| 6 | `strip` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Looping line of perks (free cancellation, breakfast, dogs welcome, no fees, rooms from 118 euros). Inside the Vedra component. |
| 7 | `community` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Centred heading, paragraph, a Get started pill, a row of six partner names and a cluster of drifting photographs around a card with an email field to join the community. Inside the Vedra component. |
| 8 | `hook` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Two-column band: three direct-booking perks with a Book a stay button, next to a photograph of hikers. Inside the Vedra component. |
| 9 | `testimonials` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | One large guest quote at a time with a story, name and place, and dots to switch between three guests. Inside the Vedra component. |
| 10 | `faq` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Heading with a short lead, an accordion of six questions (first one open) and a tall photograph with parallax. Inside the Vedra component. |
| 11 | `final` | `components/pastetaste/aveline/vedra.tsx` · `Vedra` | Full-width night photograph with the headline "Discover places you will never want to leave", a Book your stay button and a footer with address, phone, email, three link columns and copyright. Inside the Vedra component. |
| 12 | `booking` | `components/pastetaste/aveline/booking.tsx` · `BookingDialog` | Overlay in booking.tsx with two modes. Property mode shows the hero, details and room types, each with a photo gallery (thumbnails, arrows) and a Book this room button. Booking mode runs four steps (stay, dates, guests, review) with a running summary, a reference at the end and a close button. |
<!-- /pt:sections -->

- Copy and data: `data.ts` (see section 0, question 4). The route file is `app/aveline/page.tsx`.

#### F. Motion Specification

- **Language:** ATMOSPHERE: dark, slow and cinematic. GSAP with ScrollTrigger (loaded with a dynamic import inside `Vedra`) scrubs the hero hand-over, the parallax and the word fill; the rest is CSS.
- **Hero intro:** the copy lines rise 36 px with a 0.12 s stagger, the search bar rises after 0.55 s, and the photograph settles from a 1.12 zoom over 2.4 s.
- **Hand-over:** while the white panel climbs over the hero, the hero media is clipped to an inset rounded frame (5 % top, 7 % sides, 34 px radius) while the photograph scales to 1.16 and the copy and search bar lift and fade; scrubbed to the scroll.
- **Story:** the dim words of the statement scrub from grey to ink with a 0.1 s stagger.
- **Parallax:** images inside destination cards move 7 % each way, the floating community photographs drift at their own speed (`data-s`, `data-x`), and the FAQ photograph and the final background move 6 to 8 %.
- **Reveals:** elements marked `data-rv` fade up 34 px in batches when they reach 90 % of the viewport, once.
- **Loops and states:** the perks strip scrolls in a CSS loop; the carousel is native sideways scrolling with smooth buttons; dialogs and the menu animate with CSS.
- **Reduced motion:** `prefers-reduced-motion: reduce` makes the GSAP block only colour the story words in their final ink and return (no hand-over, parallax or reveals; `data-rv` elements are never hidden), the strip loop, the testimonial and the dialogs lose their animation, and transitions drop to about a millisecond.

#### G. Responsive Behavior

- **Desktop > 1000 px:** navigation links on the left, search bar in one row, three destination cards in a grid with one large, floating photographs around the sign-up card, FAQ photograph beside the accordion, booking dialog with a summary column.
- **Tablet and phone <= 1000 px:** the links are replaced by a burger menu, the search bar becomes a two-column block with Search full width, the story, testimonial, FAQ and footer stack in one column, destination cards go to two columns and the booking summary is hidden.
- **Small phone <= 600 px:** destination cards in one column, the dialog sits at the bottom of the screen as a sheet with rounded top corners, forms and dates single column, the back-to-top button shrinks.
- Breakpoints written in the stylesheet: `max-width:1000px`, `max-width:600px`.

#### H. Media Assets

The registry ships text only, so the 25 demo photographs (9772 KB) are not part of `install_template`. After installing, download them (the list and URLs are also in `components/pastetaste/aveline/images.json`):

```bash
for f in aframe.jpg balcony.jpg bled.jpg braies.jpg breakfast.jpg chalet.jpg dock.jpg fjord.jpg hero.jpg hiker-2.jpg house.jpg infinity.jpg island.jpg linen/hero.jpg living.jpg night.jpg pool.jpg room-1.jpg room-2.jpg room-3.jpg room-4.jpg room-5.jpg stove.jpg treehouse.jpg window.jpg; do curl -fsSL --create-dirs -o "public/images/aveline/$f" "https://pastetaste.com/p/aveline/$f"; done
```

The page degrades gracefully if a file is missing (the frame stays, the image is dropped), but the demo is only complete with them.

| File | Size | Weight | Used in |
|---|---|---|---|
| `aframe.jpg` | 2200×1466 | 770 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `balcony.jpg` | 2400×1600 | 114 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `bled.jpg` | 2200×1466 | 805 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `braies.jpg` | 2200×1466 | 446 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `breakfast.jpg` | 2200×1468 | 337 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `chalet.jpg` | 2400×1600 | 615 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `dock.jpg` | 2400×1596 | 138 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `fjord.jpg` | 2200×1466 | 292 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `hero.jpg` | 1600×2400 | 224 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `hiker-2.jpg` | 2200×1466 | 474 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `house.jpg` | 2200×1598 | 439 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `infinity.jpg` | 1470×2200 | 267 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `island.jpg` | 2200×1237 | 455 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `linen/hero.jpg` | 1586×992 | 138 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `living.jpg` | 1463×2200 | 440 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `night.jpg` | 2200×1237 | 390 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `pool.jpg` | 1466×2200 | 267 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `room-1.jpg` | 2400×1600 | 354 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `room-2.jpg` | 2200×1466 | 334 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `room-3.jpg` | 1466×2200 | 271 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `room-4.jpg` | 1600×2400 | 190 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `room-5.jpg` | 1487×2200 | 472 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `stove.jpg` | 2200×1466 | 461 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `treehouse.jpg` | 2200×1466 | 723 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `window.jpg` | 1466×2200 | 358 KB | `built by the code, name found as a string (extraImages: @likely)` |

Photographs are built from names in `data.ts` through `img('name')`: the seven property photographs, the room galleries (`room-1` to `room-5`, `living`, `window` and others) and the hero, night, fjord, infinity and hiker images in `PHOTOS`. The `linen` sub-folder in the original public folder belongs to an alternative version (`data-linen.ts`) and is not shipped. Replace the files with the user's own, keeping the names or changing them in `data.ts`.

Replace them with the user's own photographs (section 0, question 3). Do not use stock photos from other sites without telling the user.


#### J. Deliverables & Validation

Done means all of the following are true:
- `/aveline` renders with no console errors and no failed requests (all 25 photographs load).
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
import { DM_Sans } from 'next/font/google';
import { Vedra } from '@pastetaste/aveline/vedra';
import '@pastetaste/aveline/vedra.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/aveline/tokens';

const face = DM_Sans({ subsets: ['latin', 'latin-ext'], variable: '--vd-face', display: 'swap' });

export const metadata: Metadata = {
  title: 'Vedra · Lodges and rooms from the Alps to the Adriatic',
  description: 'Boutique stays site: night-lake hero with a booking bar, scroll-filled story, destination cards, property carousel, working booking flow with room galleries, testimonials, FAQ and footer.',
};

export default function AvelinePage() {
  return (
    <div className={face.variable} style={cssVars as CSSProperties}>
      <Vedra />
    </div>
  );
}
```

### `tokens.json`

```json
{
  "$description": "Vedra design tokens (W3C DTCG), derived from the custom properties on .vd in the page's CSS by scripts/page-items.mjs.",
  "$extensions": {
    "pastetaste": {
      "template": "aveline",
      "prefix": "vd",
      "version": "1.0.0",
      "source": "custom properties on .vd"
    }
  },
  "color": {
    "ink": {
      "$type": "color",
      "$value": "#0d1714",
      "$description": "--ink in vedra.css"
    },
    "mut": {
      "$type": "color",
      "$value": "#5d6965",
      "$description": "--mut in vedra.css"
    },
    "grey": {
      "$type": "color",
      "$value": "#a9b0ad",
      "$description": "--grey in vedra.css"
    },
    "acc": {
      "$type": "color",
      "$value": "#1c6b5d",
      "$description": "--acc in vedra.css"
    },
    "accD": {
      "$type": "color",
      "$value": "#134f44",
      "$description": "--acc-d in vedra.css"
    },
    "soft": {
      "$type": "color",
      "$value": "#f3f5f4",
      "$description": "--soft in vedra.css"
    },
    "line": {
      "$type": "color",
      "$value": "#e3e8e6",
      "$description": "--line in vedra.css"
    },
    "night": {
      "$type": "color",
      "$value": "#06100f",
      "$description": "--night in vedra.css"
    }
  }
}
```

### `tokens.css`

```css
/* Generated from tokens.json by scripts/page-items.mjs. Reference copy of what the page applies as an inline style. */
.vd, .aveline-tokens {
  --vd-color-ink: #0d1714;
  --vd-color-mut: #5d6965;
  --vd-color-grey: #a9b0ad;
  --vd-color-acc: #1c6b5d;
  --vd-color-acc-d: #134f44;
  --vd-color-soft: #f3f5f4;
  --vd-color-line: #e3e8e6;
  --vd-color-night: #06100f;
}
```

### `content.json`

```json
{
  "brand": {
    "name": "Vedra"
  },
  "note": "This page has no JSON content layer: the copy is TypeScript. Edit components/pastetaste/aveline/data.ts (15 exports) and the few headings written directly in the components.",
  "files": {
    "data": "components/pastetaste/aveline/data.ts",
    "components": [
      "components/pastetaste/aveline/vedra.tsx",
      "components/pastetaste/aveline/booking.tsx",
      "components/pastetaste/aveline/scrollui.tsx"
    ]
  },
  "exports": [
    "BRAND (name, tag, email, phone, address)",
    "BREAKFAST_PP",
    "FAQ (6 entries: q, a)",
    "FEATURED (3 strings)",
    "FOOT (cols)",
    "IMG (text, 10 chars)",
    "NAV (4 entries: label, href)",
    "PARTNERS (6 strings)",
    "PHOTOS (hero, night, fjord, cabin, island, infinity, boat, hiker, hiker2, balcony)",
    "PROPERTIES (7 entries: id, name, place, country, rating, reviews, from, img, alt, pitch, tags, rooms)",
    "QUOTES (3 entries: q, body, name, where, ini)",
    "STORY (label, statement, body, stats)",
    "STRIP (5 strings)",
    "TAX_PER_ADULT_NIGHT",
    "img"
  ]
}
```

### `src/aveline.tsx`

```tsx
// Anchor so the registry build can resolve @pastetaste/aveline/*; the page's real root component is imported by page.tsx.
export {};
```

### `src/booking.tsx`

```tsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Minus, Plus, Star, X } from 'lucide-react';
import { BREAKFAST_PP, PROPERTIES, TAX_PER_ADULT_NIGHT, type Property, type RoomType } from './data';

export type BookInit = {
  view: 'property' | 'room' | 'book';
  propId?: string;
  roomId?: string;
  checkin?: string;
  checkout?: string;
  adults?: number;
};

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmt = (s: string) => (s ? new Date(`${s}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '');
const nightsBetween = (a: string, b: string) => (a && b ? Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86400000) : 0);
export const nightly = (p: Property, r: RoomType) => Math.round((p.from * r.mult) / 5) * 5;
const eur = (n: number) => `€${Math.round(n).toLocaleString('en-GB')}`;

const STEPS = ['Stay', 'Dates', 'Guests', 'Review'];

export function BookingDialog({ init, onClose }: { init: BookInit | null; onClose: () => void }) {
  const [view, setView] = useState<BookInit['view']>('property');
  const [propId, setPropId] = useState('jezero');
  const [roomId, setRoomId] = useState('');
  const [step, setStep] = useState(0);
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [breakfast, setBreakfast] = useState(true);
  const [dog, setDog] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const [ref, setRef] = useState('');
  const [gi, setGi] = useState(0);
  const [today, setToday] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  const prop = PROPERTIES.find((p) => p.id === propId) || PROPERTIES[0];
  const room = prop.rooms.find((r) => r.id === roomId) || null;

  useEffect(() => {
    if (!init) return;
    prevFocus.current = document.activeElement as HTMLElement;
    const t = new Date();
    setToday(iso(t));
    const p = PROPERTIES.find((x) => x.id === init.propId) || PROPERTIES[0];
    setPropId(p.id);
    setRoomId(init.roomId && p.rooms.some((r) => r.id === init.roomId) ? init.roomId : '');
    setView(init.view);
    setStep(init.view === 'book' && init.propId && init.roomId ? 1 : 0);
    setCheckin(init.checkin || '');
    setCheckout(init.checkout || '');
    setAdults(init.adults || 2);
    setChildren(0); setBreakfast(true); setDog(false); setErr(''); setRef(''); setGi(0);
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    requestAnimationFrame(() => box.current?.focus());
    return () => {
      window.removeEventListener('keydown', k);
      document.documentElement.style.overflow = '';
      prevFocus.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [init]);

  useEffect(() => { box.current?.querySelector('.vd-dlg-scroll')?.scrollTo({ top: 0 }); }, [view, step, roomId, ref]);

  const nights = nightsBetween(checkin, checkout);
  const maxGuests = room ? room.sleeps : 2;
  const adultsOnly = prop.id === 'krosnja';
  const price = room ? nightly(prop, room) : 0;
  const roomTotal = price * nights;
  const bfTotal = breakfast ? BREAKFAST_PP * adults * nights : 0;
  const taxTotal = TAX_PER_ADULT_NIGHT * adults * nights;
  const total = roomTotal + bfTotal + taxTotal;

  const pickProp = (id: string) => { setPropId(id); setRoomId(''); setGi(0); };
  const goBook = (r?: RoomType, p?: Property) => {
    if (p) setPropId(p.id);
    setRoomId(r ? r.id : '');
    if (r) { setAdults((a) => Math.min(a, r.sleeps)); setChildren(0); }
    setView('book'); setStep(r ? 1 : 0); setErr('');
  };

  const next = () => {
    setErr('');
    if (step === 0 && !room) return setErr('Choose a room type to continue.');
    if (step === 1) {
      if (!checkin || !checkout) return setErr('Pick your arrival and departure dates.');
      if (nights < 1) return setErr('Departure must be after arrival.');
      if (checkin < today) return setErr('Arrival cannot be in the past.');
    }
    if (step === 2 && adults + children > maxGuests) return setErr(`This room sleeps ${maxGuests}.`);
    setStep((s) => s + 1);
  };
  const confirm = () => {
    if (!name.trim()) return setErr('Please add the name on the booking.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Please add a valid email for the confirmation.');
    setErr('');
    const code = Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');
    setRef(`VD-${code}`);
  };

  const gal = room ? room.gallery : [prop.img];
  const g = Math.min(gi, gal.length - 1);

  const side = useMemo(() => (
    <aside className="vd-sum" aria-label="Your stay">
      <div className="vd-sum-img" style={{ backgroundImage: `url(${room ? room.gallery[0] : prop.img})` }} />
      <b>{prop.name}</b>
      <span>{prop.place}, {prop.country}</span>
      {room && <span className="vd-sum-r">{room.name} · {eur(price)} / night</span>}
      {nights > 0 && <span>{fmt(checkin)} to {fmt(checkout)} · {nights} night{nights > 1 ? 's' : ''}</span>}
      {step >= 2 && <span>{adults} adult{adults > 1 ? 's' : ''}{children ? `, ${children} child${children > 1 ? 'ren' : ''}` : ''}</span>}
    </aside>
  ), [prop, room, price, nights, checkin, checkout, step, adults, children]);

  if (!init) return null;

  return (
    <div className="vd-dlg" role="dialog" aria-modal="true" aria-label={view === 'book' ? 'Book your stay' : prop.name} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="vd-dlg-box" ref={box} tabIndex={-1}>
        <button type="button" className="vd-dlg-x" aria-label="Close" onClick={onClose}><X size={18} /></button>

        {view === 'property' && (
          <div className="vd-dlg-scroll">
            <div className="vd-pd-hero" style={{ backgroundImage: `url(${prop.img})` }} role="img" aria-label={prop.alt}>
              <div><span className="vd-pill-w"><Star size={12} fill="currentColor" /> {prop.rating} · {prop.reviews} reviews</span></div>
            </div>
            <div className="vd-pd-body">
              <p className="vd-eyebrow">{prop.place}, {prop.country}</p>
              <h3 className="vd-dlg-h">{prop.name}</h3>
              <p className="vd-pd-pitch">{prop.pitch}</p>
              <div className="vd-tags">{prop.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <h4 className="vd-pd-h4">Choose a room</h4>
              <ul className="vd-rooms">
                {prop.rooms.map((r) => (
                  <li key={r.id} className="vd-room">
                    <button type="button" className="vd-room-img" style={{ backgroundImage: `url(${r.gallery[1]})` }} aria-label={`View ${r.name}`} onClick={() => { setRoomId(r.id); setGi(0); setView('room'); }} />
                    <div className="vd-room-t">
                      <b>{r.name}</b>
                      <span>{r.size} m² · sleeps {r.sleeps} · {r.bed}</span>
                      <p>{r.blurb}</p>
                    </div>
                    <div className="vd-room-b">
                      <strong>{eur(nightly(prop, r))}<small> / night</small></strong>
                      <button type="button" className="vd-link" onClick={() => { setRoomId(r.id); setGi(0); setView('room'); }}>View room</button>
                      <button type="button" className="vd-btn vd-btn-acc" onClick={() => goBook(r)}>Book</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {view === 'room' && room && (
          <div className="vd-dlg-scroll">
            <div className="vd-gal">
              <div className="vd-gal-main" style={{ backgroundImage: `url(${gal[g]})` }} role="img" aria-label={`${room.name} at ${prop.name}, photo ${g + 1} of ${gal.length}`}>
                <button type="button" aria-label="Previous photo" onClick={() => setGi((g + gal.length - 1) % gal.length)}><ChevronLeft size={20} /></button>
                <button type="button" aria-label="Next photo" onClick={() => setGi((g + 1) % gal.length)}><ChevronRight size={20} /></button>
              </div>
              <div className="vd-gal-th">
                {gal.map((s, i) => <button key={i} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === g} className={i === g ? 'is-on' : ''} style={{ backgroundImage: `url(${s})` }} onClick={() => setGi(i)} />)}
              </div>
            </div>
            <div className="vd-pd-body">
              <button type="button" className="vd-back" onClick={() => setView('property')}><ArrowLeft size={14} /> {prop.name}</button>
              <h3 className="vd-dlg-h">{room.name}</h3>
              <p className="vd-pd-pitch">{room.blurb}</p>
              <dl className="vd-facts">
                <div><dt>Size</dt><dd>{room.size} m²</dd></div>
                <div><dt>Sleeps</dt><dd>{room.sleeps}</dd></div>
                <div><dt>Bed</dt><dd>{room.bed}</dd></div>
              </dl>
              <ul className="vd-am">{room.amenities.map((a) => <li key={a}><Check size={14} /> {a}</li>)}</ul>
              <div className="vd-room-cta">
                <strong>{eur(nightly(prop, room))}<small> / night</small></strong>
                <button type="button" className="vd-btn vd-btn-acc" onClick={() => goBook(room)}>Book this room <ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
        )}

        {view === 'book' && !ref && (
          <div className="vd-dlg-scroll">
            <div className="vd-bk">
              <div className="vd-bk-main">
                <ol className="vd-steps" aria-label="Booking steps">
                  {STEPS.map((s, i) => <li key={s} className={i === step ? 'is-on' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}><i>{i < step ? <Check size={12} /> : i + 1}</i>{s}</li>)}
                </ol>

                {step === 0 && (
                  <div>
                    <h3 className="vd-dlg-h">Where would you like to stay?</h3>
                    <div className="vd-chips" role="radiogroup" aria-label="Property">
                      {PROPERTIES.map((p) => <button key={p.id} type="button" role="radio" aria-checked={p.id === prop.id} className={p.id === prop.id ? 'is-on' : ''} onClick={() => pickProp(p.id)}>{p.name}</button>)}
                    </div>
                    <p className="vd-muted">{prop.place}, {prop.country}. {prop.pitch}</p>
                    <div className="vd-rt" role="radiogroup" aria-label="Room type">
                      {prop.rooms.map((r) => (
                        <button key={r.id} type="button" role="radio" aria-checked={room?.id === r.id} className={`vd-rt-i ${room?.id === r.id ? 'is-on' : ''}`} onClick={() => { setRoomId(r.id); setAdults((a) => Math.min(a, r.sleeps)); }}>
                          <span className="vd-rt-img" style={{ backgroundImage: `url(${r.gallery[1]})` }} />
                          <span className="vd-rt-t"><b>{r.name}</b><small>{r.size} m² · sleeps {r.sleeps} · {r.bed}</small></span>
                          <span className="vd-rt-p">{eur(nightly(prop, r))}<small>/ night</small></span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h3 className="vd-dlg-h">When are you coming?</h3>
                    <div className="vd-dates">
                      <label>Arrival<input type="date" value={checkin} min={today} onChange={(e) => { setCheckin(e.target.value); if (checkout && e.target.value >= checkout) setCheckout(''); }} /></label>
                      <label>Departure<input type="date" value={checkout} min={checkin || today} onChange={(e) => setCheckout(e.target.value)} /></label>
                    </div>
                    <div className="vd-quick">
                      {[2, 3, 5, 7].map((n) => (
                        <button key={n} type="button" onClick={() => {
                          const a = checkin || iso(new Date(Date.now() + 14 * 86400000));
                          const d = new Date(`${a}T12:00:00`); d.setDate(d.getDate() + n);
                          setCheckin(a); setCheckout(iso(d));
                        }}>{n} nights</button>
                      ))}
                    </div>
                    {nights > 0 && <p className="vd-muted">{fmt(checkin)} to {fmt(checkout)}, {nights} night{nights > 1 ? 's' : ''}.</p>}
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="vd-dlg-h">Who is travelling?</h3>
                    <div className="vd-cnt"><div><b>Adults</b><small>Age 13 and up</small></div>
                      <div className="vd-step"><button type="button" aria-label="Fewer adults" disabled={adults <= 1} onClick={() => setAdults(adults - 1)}><Minus size={14} /></button><output aria-live="polite">{adults}</output><button type="button" aria-label="More adults" disabled={adults + children >= maxGuests} onClick={() => setAdults(adults + 1)}><Plus size={14} /></button></div></div>
                    <div className="vd-cnt"><div><b>Children</b><small>{adultsOnly ? 'This property is adults only' : 'Age 0 to 12, stay free'}</small></div>
                      <div className="vd-step"><button type="button" aria-label="Fewer children" disabled={children <= 0} onClick={() => setChildren(children - 1)}><Minus size={14} /></button><output aria-live="polite">{children}</output><button type="button" aria-label="More children" disabled={adultsOnly || adults + children >= maxGuests} onClick={() => setChildren(children + 1)}><Plus size={14} /></button></div></div>
                    <p className="vd-muted">{room?.name} sleeps up to {maxGuests}.</p>
                    <label className="vd-chk"><input type="checkbox" checked={breakfast} onChange={(e) => setBreakfast(e.target.checked)} /> Add local breakfast, {eur(BREAKFAST_PP)} per adult per night</label>
                    <label className="vd-chk"><input type="checkbox" checked={dog} onChange={(e) => setDog(e.target.checked)} /> Bringing a dog (free)</label>
                  </div>
                )}

                {step === 3 && room && (
                  <div>
                    <h3 className="vd-dlg-h">Review and confirm</h3>
                    <table className="vd-tbl"><tbody>
                      <tr><td>{room.name}, {eur(price)} × {nights} night{nights > 1 ? 's' : ''}</td><td>{eur(roomTotal)}</td></tr>
                      {breakfast && <tr><td>Breakfast, {adults} × {nights}</td><td>{eur(bfTotal)}</td></tr>}
                      <tr><td>Local tax, {adults} × {nights}</td><td>{eur(taxTotal)}</td></tr>
                      <tr className="vd-tot"><td>Total, pay at the property</td><td>{eur(total)}</td></tr>
                    </tbody></table>
                    <div className="vd-form">
                      <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" /></label>
                      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" /></label>
                      <label className="vd-wide">Note to the host (optional)<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Late arrival, allergies, an anniversary…" /></label>
                    </div>
                    <p className="vd-muted">Free cancellation until {nights > 0 ? fmt(iso(new Date(new Date(`${checkin}T12:00:00`).getTime() - 7 * 86400000))) : '7 days before arrival'}.</p>
                  </div>
                )}

                {err && <p className="vd-err" role="alert">{err}</p>}
                <div className="vd-bk-nav">
                  {step > 0 ? <button type="button" className="vd-back" onClick={() => { setErr(''); setStep(step - 1); }}><ArrowLeft size={14} /> Back</button> : <button type="button" className="vd-back" onClick={() => setView('property')}><ArrowLeft size={14} /> {prop.name}</button>}
                  {step < 3 ? <button type="button" className="vd-btn vd-btn-acc" onClick={next}>Continue <ArrowRight size={16} /></button> : <button type="button" className="vd-btn vd-btn-acc" onClick={confirm}>Confirm booking <Check size={16} /></button>}
                </div>
              </div>
              {side}
            </div>
          </div>
        )}

        {view === 'book' && ref && room && (
          <div className="vd-dlg-scroll">
            <div className="vd-done">
              <i><Check size={26} /></i>
              <h3 className="vd-dlg-h">You are booked, {name.split(' ')[0]}.</h3>
              <p>{prop.name}, {room.name}. {fmt(checkin)} to {fmt(checkout)} · {adults + children} guest{adults + children > 1 ? 's' : ''}.</p>
              <div className="vd-ref">Reference <b>{ref}</b></div>
              <p className="vd-muted">A confirmation is on its way to {email}. Total {eur(total)}, paid at the property.</p>
              <button type="button" className="vd-btn vd-btn-acc" onClick={onClose}>Back to the site</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```

### `src/data.ts`

```ts
/** Vedra: small lodges, cabins and rooms from the Alps to the Adriatic. All photos are from Unsplash (see sandbox/aveline/credits.md). */

export const IMG = '/images/aveline';
export const img = (n: string) => `${IMG}/${n}.jpg`;

export const BRAND = {
  name: 'Vedra',
  tag: 'Lodges & rooms from the Alps to the Adriatic',
  email: 'stay@vedra.example',
  phone: '+386 4 555 01 20',
  address: 'Cesta svobode 14, 4260 Bled, Slovenia',
};

export const NAV = [
  { label: 'Stays', href: '#stays' },
  { label: 'Our story', href: '#story' },
  { label: 'Journal', href: '#community' },
  { label: 'Questions', href: '#faq' },
];

export type RoomType = {
  id: string;
  name: string;
  size: number;
  sleeps: number;
  bed: string;
  mult: number;
  blurb: string;
  amenities: string[];
  gallery: string[];
};

export type Property = {
  id: string;
  name: string;
  place: string;
  country: string;
  rating: number;
  reviews: number;
  from: number;
  img: string;
  alt: string;
  pitch: string;
  tags: string[];
  rooms: RoomType[];
};

const ROOM_SETS: Record<string, { name: string; blurb: string; bed: string }[]> = {
  default: [
    { name: 'Cosy room', bed: 'Queen bed', blurb: 'Warm wood, a deep bed and a window that opens onto the view.' },
    { name: 'View suite', bed: 'King bed + sofa', blurb: 'A separate lounge, a floor-to-ceiling window and a private terrace.' },
    { name: 'Family loft', bed: 'Queen bed + 2 singles', blurb: 'A two-level loft with room to spread out, breakfast table included.' },
  ],
};

const A_COSY = ['Free Wi-Fi', 'Rain shower', 'Local breakfast basket', 'Heated floors'];
const A_SUITE = ['Private terrace', 'Wood stove', 'Free Wi-Fi', 'Rain shower', 'Coffee station', 'Late check-out'];
const A_LOFT = ['Two bedrooms', 'Kitchenette', 'Free Wi-Fi', 'Board games', 'Cot on request', 'Dog friendly'];

function rooms(prop: string, hero: string, g: [string, string, string, string, string, string]): RoomType[] {
  const base = ROOM_SETS.default;
  const dims = [
    { id: 'cosy', size: 24, sleeps: 2, mult: 1, am: A_COSY, gal: [hero, g[0], g[1]] },
    { id: 'suite', size: 38, sleeps: 3, mult: 1.45, am: A_SUITE, gal: [g[2], hero, g[3]] },
    { id: 'loft', size: 52, sleeps: 5, mult: 1.9, am: A_LOFT, gal: [g[4], g[5], hero] },
  ];
  return dims.map((d, i) => ({
    id: `${prop}-${d.id}`,
    name: base[i].name,
    size: d.size,
    sleeps: d.sleeps,
    bed: base[i].bed,
    mult: d.mult,
    blurb: base[i].blurb,
    amenities: d.am,
    gallery: d.gal,
  }));
}

export const PROPERTIES: Property[] = [
  {
    id: 'jezero', name: 'Jezero Lodge', place: 'Lake Bled', country: 'Slovenia', rating: 4.9, reviews: 412, from: 210, img: img('bled'),
    alt: 'A wooden lodge with a long jetty on a turquoise alpine lake',
    pitch: 'Twelve rooms on a turquoise lake, a jetty for the first swim and breakfast in the boathouse.',
    tags: ['Lake', 'Sauna', 'Boats'],
    rooms: rooms('jezero', img('bled'), [img('room-1'), img('breakfast'), img('room-2'), img('balcony'), img('living'), img('room-4')]),
  },
  {
    id: 'braies', name: 'Boathouse Braies', place: 'Dolomites', country: 'Italy', rating: 4.8, reviews: 268, from: 245, img: img('braies'),
    alt: 'A timber boathouse on a mirror-still Dolomites lake with limestone peaks behind',
    pitch: 'Six rooms in a timber boathouse at the water, with the peaks doubled in the lake at dawn.',
    tags: ['Lake', 'Hiking', 'Quiet'],
    rooms: rooms('braies', img('braies'), [img('room-2'), img('window'), img('room-1'), img('breakfast'), img('stove'), img('room-5')]),
  },
  {
    id: 'vrelo', name: 'Vrelo Cabin', place: 'Una valley', country: 'Bosnia & Herzegovina', rating: 4.8, reviews: 187, from: 118, img: img('house'),
    alt: 'A lit timber cabin among reeds beside a green river at dusk',
    pitch: 'Four cabins beside the emerald Una, string lights on the porch and the river for company.',
    tags: ['River', 'Kayaks', 'Dogs welcome'],
    rooms: rooms('vrelo', img('house'), [img('room-3'), img('stove'), img('room-5'), img('window'), img('living'), img('room-1')]),
  },
  {
    id: 'krosnja', name: 'Krošnja Treehouse', place: 'Fruška Gora', country: 'Serbia', rating: 4.9, reviews: 143, from: 155, img: img('treehouse'),
    alt: 'A small timber treehouse built among tall trees above a quiet forest stream',
    pitch: 'Three treehouses in the oak canopy: a rope bridge, a hot tub below and nothing to do until noon.',
    tags: ['Forest', 'Hot tub', 'Adults only'],
    rooms: rooms('krosnja', img('treehouse'), [img('room-5'), img('window'), img('room-3'), img('balcony'), img('stove'), img('room-4')]),
  },
  {
    id: 'kamen', name: 'Kamen A-frame', place: 'Durmitor', country: 'Montenegro', rating: 4.7, reviews: 96, from: 134, img: img('aframe'),
    alt: 'An A-frame cabin with a glowing glass front in an autumn forest clearing',
    pitch: 'A glass-fronted A-frame at the edge of the national park, with a fire pit and a night sky to match.',
    tags: ['Forest', 'Fire pit', 'Stargazing'],
    rooms: rooms('kamen', img('aframe'), [img('living'), img('room-5'), img('stove'), img('window'), img('room-3'), img('breakfast')]),
  },
  {
    id: 'crvena', name: 'Chalet Crvena', place: 'Bohinj', country: 'Slovenia', rating: 4.8, reviews: 224, from: 172, img: img('chalet'),
    alt: 'A dark timber chalet with red shutters under a rocky Alpine cliff',
    pitch: 'A family-run chalet with red shutters, a wood sauna and the Triglav trails starting at the gate.',
    tags: ['Mountains', 'Sauna', 'Family'],
    rooms: rooms('crvena', img('chalet'), [img('room-4'), img('stove'), img('room-1'), img('breakfast'), img('living'), img('room-2')]),
  },
  {
    id: 'marea', name: 'Marea Rooms', place: 'Hvar', country: 'Croatia', rating: 4.8, reviews: 305, from: 189, img: img('pool'),
    alt: 'Sun loungers and parasols beside an infinity pool at sunset over the sea',
    pitch: 'Nine whitewashed rooms above the harbour with an infinity pool that faces the sunset.',
    tags: ['Sea', 'Pool', 'Sunset'],
    rooms: rooms('marea', img('pool'), [img('room-2'), img('balcony'), img('room-1'), img('breakfast'), img('room-4'), img('window')]),
  },
];

export const FEATURED = ['jezero', 'vrelo', 'krosnja'];

export const STORY = {
  label: 'Our story',
  statement: [
    { t: 'From lakeside boathouses to forest treehouses, we open', dim: false },
    { t: 'a few doors, and keep them small, so every stay feels like a place you were let in on.', dim: true },
  ],
  body: 'Trusted by over <b>38,000 guests</b> since 2019, with an average <b>rating of 4.9★</b>. Seven properties, never more than twelve rooms each, always run by someone who lives nearby.',
  stats: [
    { v: '38k', l: 'Guests hosted' },
    { v: '4.9', l: 'Average rating' },
    { v: '7', l: 'Small properties' },
  ],
};

export const PARTNERS = ['Alpenpost', 'Nordkapp', 'Terraverde', 'Kolibri Air', 'Lagune & Co', 'Sentier'];

export const STRIP = ['Free cancellation up to 7 days before', 'Breakfast from the local bakery', 'Dogs welcome in most cabins', 'No booking fees, ever', 'Rooms from €118 a night'];

export const QUOTES = [
  { q: 'Exactly what we needed, smooth and stress-free!', body: 'We booked a treehouse for our anniversary in three minutes and everything after that was just as easy. Someone left a fire laid and a bottle of local wine at the door. We did not check our phones once.', name: 'Maja Kovač', where: 'Stayed at Krošnja Treehouse', ini: 'MK' },
  { q: 'The quietest sleep we have had in years.', body: 'Jezero Lodge is the rare place that looks like its photos. We swam off the jetty at seven, had breakfast in the boathouse and left with a loaf of bread from the village bakery.', name: 'Daniel Reiter', where: 'Stayed at Jezero Lodge', ini: 'DR' },
  { q: 'Our dog got a better welcome than we did.', body: 'Vrelo Cabin has a towel and a bowl waiting for the dog, kayaks in the shed and a host who texted us the best swimming spot. We are already planning a return in the autumn.', name: 'Amra Hodžić', where: 'Stayed at Vrelo Cabin', ini: 'AH' },
];

export const FAQ = [
  { q: 'How do I book a stay with Vedra?', a: 'Pick a property, choose a room type, set your dates and guests and confirm. You get a reference straight away and a confirmation email within a minute.' },
  { q: 'Can I cancel or change my reservation?', a: 'Yes. Cancel free of charge up to 7 days before arrival. Inside 7 days we keep the first night. Date changes are free whenever the room is open.' },
  { q: 'Do I pay when I book?', a: 'No. You reserve with a card and pay at the property. A first-night deposit is only taken on stays of seven nights or more.' },
  { q: 'Are taxes and fees included in the price?', a: 'Prices are per room per night and include breakfast on request. Local tourist tax (about €2.50 per adult per night) is added on the summary before you confirm.' },
  { q: 'Are dogs and children welcome?', a: 'Children are welcome everywhere except the Krošnja treehouses, which are adults only. Dogs stay free in most cabins; tick the option in the booking.' },
  { q: 'How do I get to the properties without a car?', a: 'Every property page lists the nearest station and a taxi that the host can arrange. Vrelo Cabin and Jezero Lodge both offer a pick-up from the town for €15.' },
];

export const FOOT = {
  cols: [
    { h: 'Stays', l: [['Jezero Lodge', '#stays'], ['Boathouse Braies', '#stays'], ['Krošnja Treehouse', '#stays'], ['All properties', '#stays']] },
    { h: 'Vedra', l: [['Our story', '#story'], ['Guest stories', '#community'], ['Questions', '#faq']] },
    { h: 'Legal', l: [['Privacy', '#'], ['Terms', '#'], ['Cancellation policy', '#']] },
  ],
};

export const PHOTOS = {
  hero: img('dock'),
  night: img('night'),
  fjord: img('fjord'),
  cabin: img('hero'),
  island: img('island'),
  infinity: img('infinity'),
  boat: img('boat'),
  hiker: img('hiker-2'),
  hiker2: img('hiker-1'),
  balcony: img('balcony'),
};

export const TAX_PER_ADULT_NIGHT = 2.5;
export const BREAKFAST_PP = 14;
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
      <div className="vd-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`vd-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}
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
import raw from '@pastetaste/aveline/tokens.json';
import { compile } from '@pastetaste/dtcg';

/**
 * Vedra's design tokens, compiled from tokens.json at build time. Edit tokens.json to re-brand.
 * The page applies `cssVars` as an inline style on its root element; .vd in the CSS reads them
 * with the original value as fallback, so nothing changes if a token is deleted.
 */
const compiled = compile(raw as Record<string, unknown>, 'vd');

/** CSS custom properties (--vd-color-…, --vd-font-…), applied on the page root. */
export const cssVars = compiled.cssVars;
```

### `src/vedra.css`

```css
.vd{--ink:var(--vd-color-ink, #0d1714);--mut:var(--vd-color-mut, #5d6965);--grey:var(--vd-color-grey, #a9b0ad);--acc:var(--vd-color-acc, #1c6b5d);--acc-d:var(--vd-color-acc-d, #134f44);--soft:var(--vd-color-soft, #f3f5f4);--line:var(--vd-color-line, #e3e8e6);--night:var(--vd-color-night, #06100f);
  font-family:var(--vd-face),system-ui,sans-serif;color:var(--ink);background:var(--night);overflow-x:clip;-webkit-font-smoothing:antialiased;letter-spacing:-.01em;line-height:1.5}
.vd *,.vd *::before,.vd *::after{box-sizing:border-box}
.vd img{display:block;max-width:100%}
:where(.vd) button{font:inherit;color:inherit;cursor:pointer;letter-spacing:inherit}
:where(.vd) a{color:inherit;text-decoration:none}
.vd ul,.vd ol{list-style:none;margin:0;padding:0}
.vd h1,.vd h2,.vd h3,.vd h4,.vd p{margin:0}
.vd :focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.vd-hero :focus-visible,.vd-nav:not(.is-solid) :focus-visible,.vd-final :focus-visible,.vd-hook :focus-visible,.vd-menu :focus-visible{outline-color:#fff}
.vd-skip{position:absolute;left:-999px;top:8px;z-index:100;background:#fff;color:#000;padding:8px 14px;border-radius:99px}
.vd-skip:focus{left:8px}

/* nav */
.vd-nav{position:fixed;top:0;left:0;right:0;z-index:40;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:20px clamp(16px,3vw,40px);color:#fff;transition:background .4s,color .4s,padding .4s,box-shadow .4s}
.vd-nav.is-solid{background:rgba(255,255,255,.86);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:var(--ink);padding-top:12px;padding-bottom:12px;box-shadow:0 1px 0 var(--line)}
.vd-nav-l{display:flex;gap:28px;font-size:14px}
.vd-nav-l a{opacity:.85;transition:opacity .2s}.vd-nav-l a:hover{opacity:1}
.vd-brand{font-size:23px;font-weight:700;letter-spacing:-.045em;display:inline-flex;align-items:baseline;gap:2px}
.vd-brand i{width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block;opacity:.9}
.vd-nav-r{display:flex;justify-content:flex-end;align-items:center;gap:10px}
.vd-navbtn{border:0;background:var(--acc);color:#fff;border-radius:99px;padding:10px 20px;font-size:14px;font-weight:500;transition:background .25s,transform .25s}
.vd-navbtn:hover{background:var(--acc-d);transform:translateY(-1px)}
.vd-nav:not(.is-solid) .vd-navbtn{background:rgba(255,255,255,.16);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.35)}
.vd-nav:not(.is-solid) .vd-navbtn:hover{background:rgba(255,255,255,.28)}
.vd-burger{display:none;border:0;background:transparent;width:40px;height:40px;border-radius:50%;place-items:center}
.vd-menu{position:fixed;inset:0;z-index:35;background:var(--night);color:#fff;display:flex;flex-direction:column;justify-content:center;gap:34px;padding:90px 28px 40px;opacity:0;pointer-events:none;transition:opacity .35s}
.vd-menu.is-on{opacity:1;pointer-events:auto}
.vd-menu ul{display:grid;gap:10px}.vd-menu li a{font-size:38px;font-weight:600;letter-spacing:-.04em}
.vd-menu .vd-btn{align-self:flex-start}
.vd-nav{z-index:40}

/* buttons */
.vd-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:99px;padding:14px 24px;font-size:15px;font-weight:500;transition:transform .25s,background .25s,color .25s;white-space:nowrap}
.vd-btn-w{background:#fff;color:var(--ink)}.vd-btn-w:hover{transform:translateY(-2px);background:#eef3f1}
.vd-btn-acc{background:var(--acc);color:#fff}.vd-btn-acc:hover{background:var(--acc-d);transform:translateY(-1px)}
.vd-pill{display:inline-flex;align-items:center;gap:12px;border:1px solid var(--ink);background:#fff;border-radius:99px;padding:5px 5px 5px 22px;font-size:15px;font-weight:500;transition:background .25s,color .25s}
.vd-pill:hover{background:var(--ink);color:#fff}
.vd-dot{width:30px;height:30px;border-radius:50%;background:var(--acc);color:#fff;display:inline-grid;place-items:center;flex:none;font-style:normal}
.vd-learn{display:inline-flex;align-items:center;gap:12px;border:1px solid var(--ink);border-radius:99px;padding:5px 5px 5px 20px;font-size:14px;font-weight:500;background:#fff;transition:background .25s,color .25s}
.vd-learn:hover{background:var(--ink);color:#fff}

/* hero */
.vd-hero{position:sticky;top:0;height:100vh;height:100svh;min-height:600px;z-index:0;background:var(--night);color:#fff;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:90px 24px 130px}
.vd-hero-media{position:absolute;inset:0;overflow:hidden;clip-path:inset(0% 0% 0% 0% round 0px);will-change:clip-path}
.vd-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 58%;filter:brightness(1.35) saturate(1.08)}
.vd-hero-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(3,10,10,.42) 0%,rgba(3,10,10,0) 30%,rgba(3,10,10,.18) 60%,rgba(3,10,10,.72) 100%)}
.vd-hero-copy{position:relative;max-width:900px;display:grid;gap:22px;justify-items:center}
.vd-hero-eye{font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.8}
.vd-hero h1{font-size:clamp(40px,6.4vw,92px);line-height:1;font-weight:500;letter-spacing:-.045em;text-wrap:balance}
.vd-hero-sub{max-width:520px;font-size:clamp(15px,1.3vw,18px);opacity:.82;text-wrap:balance}
.vd-bar{position:absolute;left:50%;bottom:clamp(22px,5vh,48px);transform:translateX(-50%);width:min(980px,calc(100% - 32px));display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr auto;gap:0;align-items:stretch;padding:8px;border-radius:99px;background:rgba(10,20,19,.46);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.22);text-align:left}
.vd-bar label{display:grid;gap:2px;padding:9px 22px;border-right:1px solid rgba(255,255,255,.16);min-width:0}
.vd-bar label span{font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.65}
.vd-bar select,.vd-bar input{background:transparent;border:0;color:#fff;font:inherit;font-size:15px;padding:0;width:100%;outline:0;color-scheme:dark;appearance:none;-webkit-appearance:none;text-overflow:ellipsis}
.vd-bar select option{color:#000}
.vd-bar label:focus-within{background:rgba(255,255,255,.08);border-radius:99px}
.vd-bar .vd-btn{margin-left:8px}

/* panel */
.vd-panel{position:relative;z-index:2;background:#fff;border-radius:34px 34px 0 0;margin-top:-1px;box-shadow:0 -30px 80px -30px rgba(0,0,0,.5)}
.vd-sec{padding:clamp(70px,9vw,130px) clamp(16px,3vw,40px) 0}
.vd-label{font-size:14px;color:var(--mut)}
.vd-label.vd-c{text-align:center}.vd-lw{color:rgba(255,255,255,.7)}
.vd-sec-h{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:34px}
.vd-sec h2,.vd-trust h2{font-size:clamp(32px,4vw,58px);line-height:1.04;font-weight:500;letter-spacing:-.04em}

/* story */
.vd-story{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-areas:"label r" "l r";gap:24px 40px;padding:clamp(70px,8vw,120px) clamp(16px,3vw,40px) 0;align-content:start}
.vd-story>.vd-label{grid-area:label}
.vd-story-r{grid-area:r;grid-row:1 / span 2;display:flex;flex-direction:column;gap:36px}
.vd-story-l{grid-area:l;align-self:end;display:grid;gap:28px;max-width:360px;font-size:14px;color:var(--mut)}
.vd-story-l b{color:var(--ink);font-weight:600}
.vd-fill{font-size:clamp(28px,3.6vw,52px);line-height:1.1;font-weight:500;letter-spacing:-.04em;margin:0}
.vd-fill .w{color:var(--ink)}.vd-fill .w.dim{color:var(--grey)}
.vd-stats{display:flex;gap:30px}.vd-stats li{display:grid}.vd-stats b{font-size:30px;letter-spacing:-.04em;color:var(--ink);font-weight:600;line-height:1.1}.vd-stats span{font-size:12px}

/* destinations */
.vd-dg{display:grid;grid-template-columns:1.9fr 1fr;grid-template-rows:1fr 1fr;gap:16px;height:min(78vw,640px)}
.vd-pc{position:relative;border:0;padding:0;border-radius:24px;overflow:hidden;text-align:left;color:#fff;background:#10201d;isolation:isolate}
.vd-pc.is-big{grid-row:1 / span 2}
.vd-par{position:absolute;inset:0;overflow:hidden;display:block}
.vd-par img{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.vd-pc:hover .vd-par img{transform:scale(1.04)}
.vd-pc-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.18) 0%,transparent 35%,rgba(0,0,0,.66) 100%)}
.vd-pc-rate{position:absolute;top:16px;right:16px;display:inline-flex;gap:5px;align-items:center;font-size:13px;font-weight:500;background:rgba(255,255,255,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.3);border-radius:99px;padding:6px 12px}
.vd-pc-meta{position:absolute;left:22px;right:22px;bottom:20px;display:grid;gap:4px}
.vd-pc-meta b{font-size:clamp(18px,2vw,28px);font-weight:500;letter-spacing:-.03em;line-height:1.1}
.vd-pc-meta span{display:inline-flex;align-items:center;gap:5px;font-size:13px;opacity:.85}

/* rail */
.vd-arrows{display:flex;gap:8px}
.vd-arrows button{width:46px;height:46px;border-radius:50%;border:1px solid var(--ink);background:#fff;display:grid;place-items:center;transition:background .25s,color .25s,opacity .25s}
.vd-arrows button:hover:not(:disabled){background:var(--ink);color:#fff}
.vd-arrows button:disabled{opacity:.28;cursor:default}
.vd-rail{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 0 10px;margin:0 calc(-1 * clamp(16px,3vw,40px));padding-inline:clamp(16px,3vw,40px);scroll-padding-inline:clamp(16px,3vw,40px);scrollbar-width:none}
.vd-rail::-webkit-scrollbar{display:none}
.vd-rc{flex:0 0 clamp(250px,24vw,340px);scroll-snap-align:start;border:0;background:transparent;padding:0;text-align:left;display:grid;gap:12px;align-content:start}
.vd-rc-img{position:relative;aspect-ratio:4/5;border-radius:22px;overflow:hidden;background:var(--soft);display:block}
.vd-rc-img img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.vd-rc:hover .vd-rc-img img{transform:scale(1.05)}
.vd-rc-img em{position:absolute;top:14px;left:14px;display:inline-flex;align-items:center;gap:5px;font-style:normal;font-size:12px;font-weight:500;background:rgba(255,255,255,.9);border-radius:99px;padding:5px 10px}
.vd-rc-t{display:grid;gap:2px}.vd-rc-t b{font-size:18px;font-weight:500;letter-spacing:-.03em}.vd-rc-t span{font-size:14px;color:var(--mut)}
.vd-rc-p{font-size:14px;color:var(--mut)}.vd-rc-p b{color:var(--ink);font-weight:600}

/* strip */
.vd-strip{margin-top:clamp(60px,8vw,110px);background:var(--ink);color:#fff;overflow:hidden;padding:20px 0}
.vd-strip-t{display:flex;width:max-content;animation:vdm 46s linear infinite}
.vd-strip ul{display:flex;flex:none}
.vd-strip li{display:inline-flex;align-items:center;gap:22px;padding-right:44px;font-size:clamp(15px,1.5vw,20px);letter-spacing:-.02em;white-space:nowrap}
.vd-strip li i{width:8px;height:8px;border-radius:50%;background:#59b3a2}
@keyframes vdm{to{transform:translateX(-50%)}}

/* trusted */
.vd-trust{padding:clamp(80px,10vw,140px) clamp(16px,3vw,40px) clamp(70px,8vw,110px);text-align:center;display:grid;justify-items:center;gap:20px;overflow:hidden}
.vd-trust-p{max-width:430px;font-size:14px;color:var(--mut)}
.vd-trust-cta{display:grid;gap:12px;justify-items:center;margin-top:6px}.vd-trust-cta>span{font-size:12px;color:var(--mut)}
.vd-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:18px clamp(28px,5vw,66px);margin:30px 0 10px;color:#8e9693;filter:grayscale(1)}
.vd-logos li{font-size:clamp(17px,1.7vw,23px);opacity:.85;white-space:nowrap}
.vd-logos .l0{font-weight:700;letter-spacing:.2em;font-size:clamp(13px,1.2vw,16px);text-transform:uppercase}
.vd-logos .l1{font-weight:600;letter-spacing:-.04em}
.vd-logos .l2{font-weight:400;letter-spacing:.02em;font-style:italic}
.vd-comm{position:relative;width:100vw;margin-inline:calc(50% - 50vw);display:grid;grid-template-columns:1fr 230px 360px 230px 1fr;justify-content:center;align-items:center;gap:30px;margin-top:60px;min-height:380px}
.vd-fl{display:block;will-change:transform}
.vd-ph{border-radius:22px;overflow:hidden;aspect-ratio:1/1.02;background:var(--soft)}
.vd-ph img,.vd-sl img{width:100%;height:100%;object-fit:cover}
.vd-ph-l{align-self:end}.vd-ph-r{align-self:start}
.vd-sl{border-radius:20px;overflow:hidden;height:230px;width:150px;background:var(--soft)}
.vd-sl-l{justify-self:start;margin-left:-70px}.vd-sl-r{justify-self:end;margin-right:-70px}
.vd-join{background:#0d1917;color:#fff;border-radius:20px;padding:30px 26px 24px;display:grid;gap:30px;text-align:left}
.vd-join p{font-size:18px;line-height:1.35;letter-spacing:-.02em}
.vd-join form{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.12);border-radius:99px;padding:6px 6px 6px 18px}
.vd-join input{flex:1;min-width:0;background:transparent;border:0;color:#fff;font:inherit;font-size:14px;outline:0}
.vd-join input::placeholder{color:rgba(255,255,255,.55)}
.vd-join form button{width:40px;height:40px;border-radius:50%;border:0;background:#fff;color:var(--ink);display:grid;place-items:center;flex:none;transition:transform .25s}
.vd-join form button:hover{transform:scale(1.08)}
.vd-join .vd-join-ok{font-size:17px}

/* hook band 2 */
.vd-hook{margin:0 clamp(16px,3vw,40px);border-radius:30px;background:#0b1816;color:#fff;display:grid;grid-template-columns:1.05fr 1fr;overflow:hidden}
.vd-hook-t{padding:clamp(30px,5vw,70px);display:grid;gap:22px;align-content:center;justify-items:start}
.vd-hook h2{font-size:clamp(30px,3.6vw,52px);line-height:1.05;font-weight:500;letter-spacing:-.04em}
.vd-hook ul{display:grid;gap:12px;font-size:15px;color:rgba(255,255,255,.78)}
.vd-hook li{padding-left:22px;position:relative}.vd-hook li::before{content:"";position:absolute;left:0;top:.6em;width:8px;height:8px;border-radius:50%;background:#59b3a2}
.vd-hook-i{min-height:380px}.vd-hook-i img{width:100%;height:100%;object-fit:cover}

/* testimonials */
.vd-test{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:20px 40px;grid-template-areas:"l r" ". d"}
.vd-test .vd-label{grid-area:l}
.vd-test-r{grid-area:r;display:grid;grid-template-columns:70px 1fr;gap:10px;align-items:start;min-height:330px}
.vd-qm{color:#c3cbc8;transform:rotate(180deg)}
.vd-test-c{display:grid;gap:22px;animation:vdf .6s both}
@keyframes vdf{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.vd-test-c p{font-size:15px;color:var(--mut);max-width:520px}
.vd-who{display:flex;align-items:center;gap:14px}.vd-who b{display:block;font-size:15px;font-weight:600}.vd-who small{font-size:13px;color:var(--mut)}
.vd-av{width:46px;height:46px;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center;font-size:14px;font-weight:600;flex:none}
.vd-dots{grid-area:d;display:flex;gap:8px}.vd-dots button{width:10px;height:10px;border-radius:50%;border:0;padding:0;background:#cfd6d3;transition:width .3s,background .3s}
.vd-dots button.is-on{width:30px;border-radius:99px;background:var(--acc)}

/* faq */
.vd-faq{padding-bottom:clamp(70px,9vw,130px)}
.vd-faq-h{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;margin-bottom:46px}
.vd-faq-h .vd-label{margin-bottom:16px}
.vd-faq-h>p{max-width:360px;font-size:13px;color:var(--mut)}
.vd-faq-g{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,70px);align-items:start}
.vd-acc li{border-bottom:1px solid var(--line)}
.vd-acc li:first-child{border-top:1px solid var(--line)}
.vd-acc button{display:flex;width:100%;justify-content:space-between;align-items:center;gap:16px;text-align:left;border:0;background:transparent;padding:22px 4px;font-size:16px;font-weight:500;color:#7c8682;transition:color .3s}
.vd-acc .is-on button,.vd-acc button:hover{color:var(--ink)}
.vd-acc button svg{flex:none;transition:transform .35s}.vd-acc .is-on button svg{transform:rotate(180deg)}
.vd-acc-b{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.2,.8,.2,1)}
.vd-acc .is-on .vd-acc-b{grid-template-rows:1fr}
.vd-acc-b p{overflow:hidden;font-size:14px;color:var(--mut);padding:0 4px;max-width:520px;min-height:0}
.vd-acc .is-on .vd-acc-b p{padding-bottom:24px}
.vd-faq-img{border-radius:26px;overflow:hidden;aspect-ratio:1/1.05;background:var(--soft);position:sticky;top:90px}
.vd-faq-img img{width:100%;height:116%;object-fit:cover;margin-top:-8%}

/* final + footer */
.vd-final{position:relative;color:#fff;background:var(--night);overflow:hidden;border-radius:34px 34px 0 0;margin-top:0;isolation:isolate}
.vd-final-bg{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;object-position:50% 70%;z-index:-2}
.vd-final-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(4,10,10,.78) 0%,rgba(4,10,10,.5) 40%,rgba(4,10,10,.88) 100%)}
.vd-final-c{display:grid;gap:24px;justify-items:center;text-align:center;padding:clamp(100px,14vw,200px) 24px clamp(120px,16vw,230px)}
.vd-final h2{font-size:clamp(34px,5vw,74px);line-height:1.02;font-weight:500;letter-spacing:-.045em}
.vd-final-c p{max-width:420px;font-size:15px;opacity:.78}
.vd-foot{display:grid;grid-template-columns:1.2fr 2fr;gap:30px 60px;padding:44px clamp(16px,3vw,40px) 26px;border-top:1px solid rgba(255,255,255,.14);background:rgba(4,10,10,.6);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.vd-foot-b{font-size:22px;font-weight:700;letter-spacing:-.045em;margin-bottom:12px}
.vd-foot address{font-style:normal;font-size:14px;line-height:1.8;opacity:.8}
.vd-foot address a:hover,.vd-foot li a:hover{text-decoration:underline}
.vd-foot-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.vd-foot h4{font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;margin-bottom:12px;font-weight:500}
.vd-foot li{font-size:14px;line-height:2;opacity:.85}
.vd-foot-bot{grid-column:1 / -1;font-size:12px;opacity:.5;padding-top:22px;border-top:1px solid rgba(255,255,255,.1)}

/* scroll ui */
.vd-prog{position:fixed;top:0;left:0;right:0;height:2px;z-index:60;pointer-events:none}
.vd-prog i{display:block;height:100%;background:#59b3a2;transform-origin:0 50%;transform:scaleX(0)}
.vd-top{position:fixed;right:22px;bottom:22px;z-index:50;width:56px;height:56px;border:0;padding:0;border-radius:50%;background:#fff;cursor:pointer;opacity:0;transform:translateY(14px) scale(.9);pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1);box-shadow:0 8px 24px -10px rgba(0,0,0,.4)}
.vd-top.is-on{opacity:1;transform:none;pointer-events:auto}
.vd-top svg{position:absolute;inset:0;width:100%;height:100%}
.vd-top span{position:absolute;inset:7px;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center;transition:background .25s,transform .3s}
.vd-top:hover span{background:var(--acc-d);transform:scale(1.05)}

/* dialog */
.vd-dlg{position:fixed;inset:0;z-index:80;background:rgba(4,10,10,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:grid;place-items:center;padding:20px;animation:vdfi .25s both;color:var(--ink)}
@keyframes vdfi{from{opacity:0}to{opacity:1}}
.vd-dlg-box{position:relative;width:min(1000px,100%);max-height:min(860px,calc(100vh - 40px));background:#fff;border-radius:28px;overflow:hidden;outline:0;display:flex;animation:vdup .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes vdup{from{transform:translateY(30px) scale(.98);opacity:0}to{transform:none;opacity:1}}
.vd-dlg-scroll{overflow-y:auto;width:100%;max-height:min(860px,calc(100vh - 40px))}
.vd-dlg-x{position:absolute;top:14px;right:14px;z-index:5;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:var(--ink);display:grid;place-items:center;box-shadow:0 2px 10px rgba(0,0,0,.18)}
.vd-dlg-h{font-size:clamp(24px,3vw,34px);line-height:1.1;font-weight:500;letter-spacing:-.04em;margin-bottom:12px}
.vd-eyebrow{font-size:13px;color:var(--mut);margin-bottom:8px}
.vd-pd-hero{height:300px;background-size:cover;background-position:center;position:relative}
.vd-pd-hero div{position:absolute;left:20px;bottom:18px}
.vd-pill-w{display:inline-flex;gap:6px;align-items:center;background:rgba(255,255,255,.92);border-radius:99px;padding:6px 12px;font-size:13px;font-weight:500}
.vd-pd-body{padding:28px clamp(20px,4vw,40px) 36px}
.vd-pd-pitch{color:var(--mut);max-width:560px;font-size:15px}
.vd-tags{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 8px}.vd-tags span{border:1px solid var(--line);border-radius:99px;padding:5px 12px;font-size:12px;color:var(--mut)}
.vd-pd-h4{font-size:18px;font-weight:500;margin:26px 0 12px;letter-spacing:-.02em}
.vd-room{display:grid;grid-template-columns:150px 1fr auto;gap:18px;align-items:center;padding:14px 0;border-top:1px solid var(--line)}
.vd-room-img{width:150px;height:110px;border-radius:16px;border:0;background-size:cover;background-position:center;transition:transform .3s}.vd-room-img:hover{transform:scale(1.03)}
.vd-room-t{display:grid;gap:3px}.vd-room-t b{font-size:17px;font-weight:600;letter-spacing:-.02em}.vd-room-t span{font-size:13px;color:var(--mut)}.vd-room-t p{font-size:13px;color:var(--mut);max-width:340px}
.vd-room-b{display:grid;gap:8px;justify-items:end;text-align:right}.vd-room-b strong{font-size:20px;font-weight:600;letter-spacing:-.03em}
.vd-room-b strong small,.vd-room-cta strong small,.vd-rt-p small{font-size:12px;font-weight:400;color:var(--mut)}
.vd-link{background:transparent;border:0;padding:0;font-size:13px;text-decoration:underline;text-underline-offset:3px;color:var(--mut)}
.vd-room-b .vd-btn{padding:10px 22px}
.vd-gal-main{height:min(48vh,440px);background-size:cover;background-position:center;position:relative}
.vd-gal-main button{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.92);display:grid;place-items:center;left:16px;transition:transform .25s}
.vd-gal-main button+button{left:auto;right:16px}.vd-gal-main button:hover{transform:translateY(-50%) scale(1.07)}
.vd-gal-th{display:flex;gap:8px;padding:10px 12px 0}
.vd-gal-th button{width:84px;height:60px;border-radius:12px;border:2px solid transparent;background-size:cover;background-position:center;opacity:.6;padding:0;transition:opacity .2s,border-color .2s}
.vd-gal-th button.is-on{opacity:1;border-color:var(--acc)}
.vd-back{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;font-size:14px;color:var(--mut);padding:0;margin-bottom:14px}.vd-back:hover{color:var(--ink)}
.vd-facts{display:flex;gap:34px;margin:20px 0;padding:16px 0;border-block:1px solid var(--line)}
.vd-facts div{display:grid;gap:2px}.vd-facts dt{font-size:12px;color:var(--mut)}.vd-facts dd{margin:0;font-weight:600}
.vd-am{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;font-size:14px}.vd-am li{display:flex;gap:8px;align-items:center}.vd-am svg{color:var(--acc);flex:none}
.vd-room-cta{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:28px;flex-wrap:wrap}.vd-room-cta strong{font-size:26px;font-weight:600;letter-spacing:-.04em}

/* booking */
.vd-bk{display:grid;grid-template-columns:minmax(0,1fr) 260px;min-height:min(640px,calc(100vh - 40px))}
.vd-bk-main{padding:30px clamp(20px,4vw,40px) 30px;display:flex;flex-direction:column;gap:20px}
.vd-bk-main>div:not(.vd-bk-nav){flex:1}
.vd-steps{display:flex;gap:6px;flex-wrap:wrap;padding-right:44px}
.vd-steps li{display:flex;align-items:center;gap:8px;font-size:13px;color:#8a938f;padding:6px 14px 6px 6px;border-radius:99px;border:1px solid var(--line)}
.vd-steps li i{width:22px;height:22px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:600}
.vd-steps li.is-on{color:var(--ink);border-color:var(--ink)}.vd-steps li.is-on i{background:var(--acc);color:#fff}
.vd-steps li.is-done i{background:var(--acc);color:#fff}.vd-steps li.is-done{color:var(--ink)}
.vd-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.vd-chips button{border:1px solid var(--line);background:#fff;border-radius:99px;padding:8px 16px;font-size:14px;transition:border-color .2s,background .2s}
.vd-chips button:hover{border-color:var(--ink)}.vd-chips button.is-on{background:var(--ink);color:#fff;border-color:var(--ink)}
.vd-muted{font-size:13px;color:var(--mut);margin:10px 0}
.vd-rt{display:grid;gap:10px;margin-top:14px}
.vd-rt-i{display:grid;grid-template-columns:96px 1fr auto;gap:16px;align-items:center;text-align:left;border:1px solid var(--line);background:#fff;border-radius:18px;padding:8px 18px 8px 8px;transition:border-color .2s,box-shadow .2s}
.vd-rt-i:hover{border-color:#aab4b0}.vd-rt-i.is-on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc) inset}
.vd-rt-img{height:70px;border-radius:12px;background-size:cover;background-position:center}
.vd-rt-t{display:grid}.vd-rt-t b{font-weight:600}.vd-rt-t small{font-size:12px;color:var(--mut)}
.vd-rt-p{font-weight:600;font-size:18px;text-align:right;letter-spacing:-.03em;display:grid}
.vd-dates{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.vd-dates label,.vd-form label{display:grid;gap:6px;font-size:12px;color:var(--mut)}
.vd-dates input,.vd-form input{font:inherit;font-size:16px;color:var(--ink);padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:#fff;width:100%;min-width:0}
.vd-dates input:focus,.vd-form input:focus{outline:2px solid var(--acc);outline-offset:1px;border-color:transparent}
.vd-quick{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.vd-quick button{border:1px solid var(--line);background:#fff;border-radius:99px;padding:7px 14px;font-size:13px}.vd-quick button:hover{border-color:var(--ink)}
.vd-cnt{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;border-bottom:1px solid var(--line)}
.vd-cnt b{display:block;font-weight:600}.vd-cnt small{font-size:13px;color:var(--mut)}
.vd-step{display:flex;align-items:center;gap:14px}.vd-step output{min-width:20px;text-align:center;font-weight:600;font-size:18px}
.vd-step button{width:38px;height:38px;border-radius:50%;border:1px solid var(--ink);background:#fff;display:grid;place-items:center}.vd-step button:disabled{opacity:.28;cursor:default}
.vd-chk{display:flex;gap:10px;align-items:center;font-size:14px;margin-top:14px}.vd-chk input{width:18px;height:18px;accent-color:var(--acc)}
.vd-tbl{width:100%;border-collapse:collapse;font-size:14px;margin:6px 0 18px}.vd-tbl td{padding:10px 0;border-bottom:1px solid var(--line)}.vd-tbl td+td{text-align:right}
.vd-tot td{font-weight:600;font-size:18px;border-bottom:0;padding-top:14px}
.vd-form{display:grid;grid-template-columns:1fr 1fr;gap:12px}.vd-wide{grid-column:1 / -1}
.vd-err{color:#b3261e;font-size:14px}
.vd-bk-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:auto;padding-top:10px}
.vd-bk-nav .vd-back{margin:0}
.vd-sum{background:var(--soft);padding:30px 22px;display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--mut)}
.vd-sum-img{aspect-ratio:4/3;border-radius:16px;background-size:cover;background-position:center;margin-bottom:10px}
.vd-sum b{color:var(--ink);font-size:17px;font-weight:600;letter-spacing:-.02em}.vd-sum-r{color:var(--ink)!important}
.vd-done{padding:60px 30px;display:grid;justify-items:center;text-align:center;gap:14px;width:100%}
.vd-done>i{width:64px;height:64px;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center}
.vd-done .vd-dlg-h{margin:6px 0 0}
.vd-ref{border:1px dashed #9aa5a1;border-radius:14px;padding:12px 22px;margin:8px 0}.vd-ref b{letter-spacing:.14em;margin-left:8px}

/* responsive */
@media (max-width:1000px){
  .vd-nav-l{display:none}.vd-nav{grid-template-columns:auto 1fr}.vd-burger{display:grid}
  .vd-bar{grid-template-columns:1fr 1fr;border-radius:26px;gap:2px}
  .vd-bar label{border-right:0;border-bottom:1px solid rgba(255,255,255,.14);padding:9px 16px}
  .vd-bar label:first-child{grid-column:1 / -1}
  .vd-bar .vd-btn{grid-column:1 / -1;margin:6px 0 0}
  .vd-hero{padding-bottom:300px}
  .vd-story,.vd-test{grid-template-columns:1fr;grid-template-areas:none}
  .vd-story>*,.vd-test>*,.vd-story>.vd-label,.vd-test .vd-label,.vd-test .vd-dots,.vd-test .vd-test-r,.vd-story .vd-story-r,.vd-story .vd-story-l{grid-area:auto;grid-row:auto}
  .vd-story{min-height:0}
  .vd-story-l{order:3}
  .vd-dg{grid-template-columns:1fr 1fr;grid-template-rows:auto;height:auto}
  .vd-pc{aspect-ratio:4/5}.vd-pc.is-big{grid-column:1 / -1;grid-row:auto;aspect-ratio:4/3}
  .vd-comm{grid-template-columns:30px 1fr 1fr 30px;grid-template-areas:". join join ." "l1 pl pr r1";gap:16px}
  .vd-join{grid-area:join}.vd-ph-l{grid-area:pl}.vd-ph-r{grid-area:pr;align-self:end}.vd-sl-l{grid-area:l1;margin-left:-70px}.vd-sl-r{grid-area:r1;margin-right:-70px}
  .vd-sl{height:150px}
  .vd-hook{grid-template-columns:1fr}.vd-hook-i{min-height:260px;order:-1}
  .vd-faq-h{flex-direction:column;align-items:flex-start}
  .vd-faq-g{grid-template-columns:1fr}.vd-faq-img{position:static}
  .vd-foot{grid-template-columns:1fr}
  .vd-bk{grid-template-columns:1fr}.vd-sum{display:none}
  .vd-test-r{min-height:0}
}
@media (max-width:600px){
  .vd-navbtn{padding:9px 16px}
  .vd-hero h1{font-size:clamp(34px,10.5vw,48px)}
  .vd-hero{padding-top:100px}
  .vd-dg{grid-template-columns:1fr}.vd-pc,.vd-pc.is-big{aspect-ratio:4/3.4}
  .vd-sec-h{align-items:flex-end}
  .vd-room{grid-template-columns:100px 1fr;}.vd-room-img{width:100px;height:90px}.vd-room-b{grid-column:1 / -1;grid-template-columns:auto auto auto;justify-content:space-between;align-items:center;justify-items:start;text-align:left}
  .vd-form,.vd-dates{grid-template-columns:1fr}
  .vd-rt-i{grid-template-columns:70px 1fr auto;gap:10px}.vd-rt-img{height:56px}
  .vd-gal-th button{width:64px;height:48px}
  .vd-foot-cols{grid-template-columns:1fr 1fr}
  .vd-dlg{padding:0;align-items:end}.vd-dlg-box{border-radius:24px 24px 0 0;max-height:94vh}.vd-dlg-scroll{max-height:94vh}
  .vd-top{right:14px;bottom:14px;width:50px;height:50px}
  .vd-comm{grid-template-columns:30px 1fr 1fr 30px}
  .vd-stats{gap:22px}
}
@media (prefers-reduced-motion:reduce){
  .vd-strip-t{animation:none}.vd-test-c,.vd-dlg,.vd-dlg-box{animation:none}
  .vd *{transition-duration:.01ms!important}
}
```

### `src/vedra.tsx`

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Menu, MapPin, Quote, Star, X } from 'lucide-react';
import { BRAND, FAQ, FEATURED, FOOT, NAV, PARTNERS, PHOTOS, PROPERTIES, QUOTES, STORY, STRIP, img, type Property } from './data';
import { BookingDialog, type BookInit } from './booking';
import { ScrollUI } from './scrollui';

const eur = (n: number) => `€${n.toLocaleString('en-GB')}`;

function Dot() {
  return <i className="vd-dot" aria-hidden="true"><ArrowUpRight size={13} strokeWidth={2} /></i>;
}

function PropCard({ p, onOpen, cls = '' }: { p: Property; onOpen: (p: Property) => void; cls?: string }) {
  return (
    <button type="button" className={`vd-pc ${cls}`} onClick={() => onOpen(p)} aria-label={`${p.name}, ${p.place}. Rated ${p.rating}. From ${eur(p.from)} a night`}>
      <span className="vd-par"><img src={p.img} alt={p.alt} loading="lazy" decoding="async" /></span>
      <span className="vd-pc-shade" />
      <span className="vd-pc-rate"><Star size={12} fill="currentColor" /> {p.rating}</span>
      <span className="vd-pc-meta">
        <b>{p.name}</b>
        <span><MapPin size={12} /> {p.place}, {p.country}</span>
      </span>
    </button>
  );
}

export function Vedra() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [dlg, setDlg] = useState<BookInit | null>(null);
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(0);
  const [qi, setQi] = useState(0);
  const [rs, setRs] = useState({ l: true, r: false });
  const [bar, setBar] = useState({ dest: '', in: '', out: '', adults: '2' });
  const [today, setToday] = useState('');
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const openProp = (p: Property) => setDlg({ view: 'property', propId: p.id });
  const openBook = (extra: Partial<BookInit> = {}) => { setMenu(false); setDlg({ view: 'book', ...extra }); };

  useEffect(() => { setToday(new Date().toISOString().slice(0, 10)); }, []);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.82);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { document.documentElement.style.overflow = menu ? 'hidden' : ''; return () => { document.documentElement.style.overflow = ''; }; }, [menu]);

  const railUpd = () => {
    const el = rail.current; if (!el) return;
    setRs({ l: el.scrollLeft < 6, r: el.scrollLeft > el.scrollWidth - el.clientWidth - 6 });
  };
  const railGo = (d: number) => {
    const el = rail.current; if (!el) return;
    const c = el.querySelector<HTMLElement>('.vd-rc');
    el.scrollBy({ left: d * ((c?.offsetWidth || 320) + 20), behavior: 'smooth' });
  };
  useEffect(() => { railUpd(); }, []);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (dead || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ctx = gsap.context(() => {
        if (reduce) {
          gsap.set('.vd-fill .w', { color: 'var(--ink)' });
          return;
        }
        // hero intro
        gsap.from('.vd-hero-copy > *', { y: 36, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.15 });
        gsap.from('.vd-bar', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.55 });
        gsap.fromTo('.vd-hero-img', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' });
        // hero shrinks while the white panel slides up over it
        gsap.timeline({ scrollTrigger: { trigger: '.vd-panel', start: 'top bottom', end: 'top top', scrub: true } })
          .to('.vd-hero-media', { clipPath: 'inset(5% 7% 0% 7% round 34px)', ease: 'none' }, 0)
          .to('.vd-hero-img', { scale: 1.16, ease: 'none' }, 0)
          .to('.vd-hero-copy', { yPercent: -22, opacity: 0, ease: 'none' }, 0)
          .to('.vd-bar', { yPercent: -60, opacity: 0, ease: 'none' }, 0);
        // scroll-fill statement
        gsap.to('.vd-fill .w.dim', {
          color: 'var(--ink)', ease: 'none', duration: 0.3, stagger: 0.1,
          scrollTrigger: { trigger: '.vd-fill', start: 'top 78%', end: 'bottom 52%', scrub: true },
        });
        // image parallax inside destination cards
        gsap.utils.toArray<HTMLElement>('.vd-par img').forEach((im) => {
          gsap.fromTo(im, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        // floating community cards drift at different speeds
        gsap.utils.toArray<HTMLElement>('.vd-fl').forEach((el) => {
          const s = parseFloat(el.dataset.s || '10');
          const x = parseFloat(el.dataset.x || '0');
          gsap.fromTo(el, { yPercent: -s, xPercent: -x }, { yPercent: s, xPercent: x, ease: 'none', scrollTrigger: { trigger: '.vd-comm', start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        gsap.fromTo('.vd-faq-img img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.vd-faq-img', start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.fromTo('.vd-final-bg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.vd-final', start: 'top bottom', end: 'bottom bottom', scrub: true } });
        // staggered reveals
        gsap.set('[data-rv]', { opacity: 0, y: 34 });
        ScrollTrigger.batch('[data-rv]', {
          start: 'top 90%', once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
        });
      }, root.current);
    })();
    return () => { dead = true; ctx?.revert(); };
  }, []);

  const words = (parts: typeof STORY.statement) =>
    parts.flatMap((p, pi) => p.t.split(' ').map((w, wi) => <span key={`${pi}-${wi}`} className={`w ${p.dim ? 'dim' : ''}`}>{w} </span>));

  const feat = FEATURED.map((id) => PROPERTIES.find((p) => p.id === id)!);

  return (
    <main className="vd" ref={root}>
      <a className="vd-skip" href="#stays">Skip to stays</a>

      {/* nav */}
      <nav className={`vd-nav ${solid ? 'is-solid' : ''}`} aria-label="Main">
        <ul className="vd-nav-l">
          {NAV.map((n) => <li key={n.label}><a href={n.href}>{n.label}</a></li>)}
        </ul>
        <a className="vd-brand" href="#top" aria-label={`${BRAND.name} home`}>{BRAND.name}<i /></a>
        <div className="vd-nav-r">
          <button type="button" className="vd-navbtn" onClick={() => openBook()}>Book a stay</button>
          <button type="button" className="vd-burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      <div className={`vd-menu ${menu ? 'is-on' : ''}`} aria-hidden={!menu}>
        <ul>
          {NAV.map((n) => <li key={n.label}><a href={n.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>{n.label}</a></li>)}
        </ul>
        <button type="button" className="vd-btn vd-btn-w" tabIndex={menu ? 0 : -1} onClick={() => openBook()}>Book a stay</button>
      </div>

      {/* hero */}
      <header className="vd-hero" id="top">
        <div className="vd-hero-media">
          <img className="vd-hero-img" src={PHOTOS.hero} alt="A timber lodge lit from within beside a still mountain lake at night" fetchPriority="high" />
          <div className="vd-hero-shade" />
        </div>
        <div className="vd-hero-copy">
          <p className="vd-hero-eye">Lodges, cabins and rooms</p>
          <h1>Sleep where the night is dark and the lake is still</h1>
          <p className="vd-hero-sub">Seven small properties from the Julian Alps to the Adriatic. Book direct, cancel free up to a week before.</p>
        </div>
        <form className="vd-bar" aria-label="Find a stay" onSubmit={(e) => { e.preventDefault(); openBook({ propId: bar.dest || undefined, checkin: bar.in, checkout: bar.out, adults: Number(bar.adults) }); }}>
          <label><span>Where</span>
            <select value={bar.dest} onChange={(e) => setBar({ ...bar, dest: e.target.value })}>
              <option value="">Anywhere</option>
              {PROPERTIES.map((p) => <option key={p.id} value={p.id}>{p.name}, {p.place}</option>)}
            </select>
          </label>
          <label><span>Check in</span><input type="date" min={today} value={bar.in} onChange={(e) => setBar({ ...bar, in: e.target.value, out: bar.out && bar.out <= e.target.value ? '' : bar.out })} /></label>
          <label><span>Check out</span><input type="date" min={bar.in || today} value={bar.out} onChange={(e) => setBar({ ...bar, out: e.target.value })} /></label>
          <label><span>Guests</span>
            <select value={bar.adults} onChange={(e) => setBar({ ...bar, adults: e.target.value })}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>)}
            </select>
          </label>
          <button type="submit" className="vd-btn vd-btn-w">Search <ArrowRight size={16} /></button>
        </form>
      </header>

      <div className="vd-panel">
        {/* story */}
        <section className="vd-story" id="story">
          <p className="vd-label" data-rv>{STORY.label}</p>
          <div className="vd-story-r">
            <h2 className="vd-fill">{words(STORY.statement)}</h2>
            <div className="vd-story-b" data-rv>
              <a className="vd-learn" href="#stays">Learn more <Dot /></a>
            </div>
          </div>
          <div className="vd-story-l" data-rv>
            <p dangerouslySetInnerHTML={{ __html: STORY.body }} />
            <ul className="vd-stats">{STORY.stats.map((s) => <li key={s.l}><b>{s.v}</b><span>{s.l}</span></li>)}</ul>
          </div>
        </section>

        {/* most amazing destinations */}
        <section className="vd-sec vd-dest" id="stays">
          <div className="vd-sec-h">
            <h2 data-rv>Our most amazing<br />destinations</h2>
            <a className="vd-learn" href="#rail" data-rv>See all stays <Dot /></a>
          </div>
          <div className="vd-dg">
            <PropCard p={feat[0]} onOpen={openProp} cls="is-big" />
            <PropCard p={feat[1]} onOpen={openProp} />
            <PropCard p={feat[2]} onOpen={openProp} />
          </div>
        </section>

        {/* property carousel */}
        <section className="vd-sec vd-railsec" id="rail">
          <div className="vd-sec-h">
            <h2 data-rv>Discover your<br />ideal stay</h2>
            <div className="vd-arrows" data-rv>
              <button type="button" aria-label="Previous stays" disabled={rs.l} onClick={() => railGo(-1)}><ChevronLeft size={18} /></button>
              <button type="button" aria-label="Next stays" disabled={rs.r} onClick={() => railGo(1)}><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="vd-rail" ref={rail} onScroll={railUpd} tabIndex={0} aria-label="Properties, scroll sideways">
            {PROPERTIES.map((p) => (
              <button key={p.id} type="button" className="vd-rc" onClick={() => openProp(p)}>
                <span className="vd-rc-img"><img src={p.img} alt={p.alt} loading="lazy" decoding="async" /><em><Star size={11} fill="currentColor" /> {p.rating}</em></span>
                <span className="vd-rc-t"><b>{p.name}</b><span>{p.place}, {p.country}</span></span>
                <span className="vd-rc-p">From <b>{eur(p.from)}</b> / night</span>
              </button>
            ))}
          </div>
        </section>

        {/* hook band 1: strip */}
        <div className="vd-strip" aria-label="What you get with every booking">
          <div className="vd-strip-t">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1}>
                {STRIP.map((s) => <li key={s}><i />{s}</li>)}
              </ul>
            ))}
          </div>
        </div>

        {/* trusted stays */}
        <section className="vd-trust" id="community">
          <p className="vd-label vd-c" data-rv>Explore stays</p>
          <h2 className="vd-trust-h" data-rv>Trusted stays, seamless<br />booking. Explore now!</h2>
          <p className="vd-trust-p" data-rv>Pick a lodge, a room and your dates in under a minute, with no fees and a person who answers the phone.</p>
          <div className="vd-trust-cta" data-rv>
            <button type="button" className="vd-pill" onClick={() => openBook()}>Get started <i className="vd-dot"><ArrowUpRight size={14} /></i></button>
            <span>Free cancellation up to 7 days before</span>
          </div>
          <ul className="vd-logos" data-rv aria-label="Travel partners">
            {PARTNERS.map((p, i) => <li key={p} className={`l${i % 3}`}>{p}</li>)}
          </ul>

          <div className="vd-comm">
            <span className="vd-fl vd-sl vd-sl-l" data-s="6" data-x="0"><img src={PHOTOS.fjord} alt="" loading="lazy" /></span>
            <span className="vd-fl vd-ph vd-ph-l" data-s="14" data-x="3"><img src={img('house')} alt="A lit cabin among reeds beside a river" loading="lazy" /></span>
            <div className="vd-fl vd-join" data-s="5" data-x="0">
              {joined ? (
                <p className="vd-join-ok">Welcome aboard. The first letter is on its way to {email}.</p>
              ) : (
                <>
                  <p>Join our community of travellers and hear first about new lodges and quiet-season rates.</p>
                  <form onSubmit={(e) => { e.preventDefault(); if (/^\S+@\S+\.\S+$/.test(email)) setJoined(true); }}>
                    <input type="email" placeholder={BRAND.email} aria-label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <button type="submit" aria-label="Join"><ArrowUpRight size={18} /></button>
                  </form>
                </>
              )}
            </div>
            <span className="vd-fl vd-ph vd-ph-r" data-s="18" data-x="-3"><img src={PHOTOS.cabin} alt="A glass cabin glowing on a dark lake" loading="lazy" /></span>
            <span className="vd-fl vd-sl vd-sl-r" data-s="8" data-x="0"><img src={PHOTOS.island} alt="" loading="lazy" /></span>
          </div>
        </section>

        {/* hook band 2 */}
        <section className="vd-hook">
          <div className="vd-hook-t" data-rv>
            <p className="vd-label vd-lw">Book direct</p>
            <h2>Book direct and the first breakfast is on us.</h2>
            <ul>
              <li>Free late check-out on stays of 3 nights or more</li>
              <li>Local breakfast basket at the door on your first morning</li>
              <li>Lowest price, guaranteed. Find it cheaper and we match it</li>
            </ul>
            <button type="button" className="vd-btn vd-btn-w" onClick={() => openBook()}>Book a stay <ArrowRight size={16} /></button>
          </div>
          <div className="vd-hook-i" data-rv><img src={PHOTOS.hiker} alt="Two hikers walking along a green ridge above the valley" loading="lazy" /></div>
        </section>

        {/* testimonials */}
        <section className="vd-sec vd-test">
          <p className="vd-label" data-rv>Testimonials</p>
          <div className="vd-test-r" data-rv>
            <Quote className="vd-qm" size={54} strokeWidth={1.2} aria-hidden="true" />
            <div className="vd-test-c" key={qi}>
              <h2>{QUOTES[qi].q}</h2>
              <p>{QUOTES[qi].body}</p>
              <div className="vd-who"><span className="vd-av">{QUOTES[qi].ini}</span><span><b>{QUOTES[qi].name}</b><small>{QUOTES[qi].where}</small></span></div>
            </div>
          </div>
          <div className="vd-dots" role="tablist" aria-label="Guest stories">
            {QUOTES.map((q, i) => <button key={q.name} type="button" role="tab" aria-selected={i === qi} aria-label={`Story ${i + 1}: ${q.name}`} className={i === qi ? 'is-on' : ''} onClick={() => setQi(i)} />)}
          </div>
        </section>

        {/* faq */}
        <section className="vd-sec vd-faq" id="faq">
          <div className="vd-faq-h">
            <div>
              <p className="vd-label" data-rv>FAQs</p>
              <h2 data-rv>Got questions?<br />We are here to help.</h2>
            </div>
            <p data-rv>Quick answers on booking, cancelling, payment and getting there, so you can travel with confidence.</p>
          </div>
          <div className="vd-faq-g">
            <ul className="vd-acc" data-rv>
              {FAQ.map((f, i) => (
                <li key={f.q} className={open === i ? 'is-on' : ''}>
                  <h3><button type="button" aria-expanded={open === i} aria-controls={`vd-a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}<ChevronDown size={18} /></button></h3>
                  <div id={`vd-a${i}`} role="region" className="vd-acc-b"><p>{f.a}</p></div>
                </li>
              ))}
            </ul>
            <div className="vd-faq-img" data-rv><img src={PHOTOS.infinity} alt="A woman in an infinity pool looking at a pink sunset over the sea" loading="lazy" /></div>
          </div>
        </section>

        {/* final + footer */}
        <section className="vd-final">
          <img className="vd-final-bg" src={PHOTOS.night} alt="" loading="lazy" />
          <div className="vd-final-shade" />
          <div className="vd-final-c">
            <h2 data-rv>Discover places you will<br />never want to leave</h2>
            <p data-rv>Seven small properties, one booking page. Your next quiet week starts with a date.</p>
            <button type="button" className="vd-btn vd-btn-w" data-rv onClick={() => openBook()}>Book your stay <ArrowRight size={16} /></button>
          </div>
          <footer className="vd-foot">
            <div className="vd-foot-c">
              <p className="vd-foot-b">{BRAND.name}</p>
              <address>
                {BRAND.address}<br />
                <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a><br />
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </address>
            </div>
            <div className="vd-foot-cols">
              {FOOT.cols.map((c) => (
                <div key={c.h}>
                  <h4>{c.h}</h4>
                  <ul>{c.l.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
                </div>
              ))}
            </div>
            <p className="vd-foot-bot">© 2026 {BRAND.name} Stays d.o.o. All rights reserved. Photography via Unsplash.</p>
          </footer>
        </section>
      </div>

      <ScrollUI />
      <BookingDialog init={dlg} onClose={() => setDlg(null)} />
    </main>
  );
}
```


---

# Part 2 · Calm variant (Möbius specimen), only when asked

Use this only when the person asks for a calmer, simpler or lighter version of Aveline. It is the original reworked for Möbius rules (4-pt grid, less motion); section 11 lists what it drops.


## Aveline taste — a night photograph that gives way to a quiet white page (v1.0)

The site opens on one full-screen photograph taken at night: a lit building beside still water. Over it sit a headline and a search bar. When the visitor scrolls, the photograph shrinks into a rounded frame and a white panel slides up over it. From there the page is calm, white, spacious and deep green-black, with big photos and short words. It ends on another night photograph.

**Fits:** boutique lodges, cabins, small hotels, guesthouses, short-stay rentals  ·  **Also works for:** a chef's table or tasting restaurant, a spa or sauna house, a night-time event venue or ferry/boat tours  ·  **Not for:** shops with many products, data or SaaS products, anything bright and loud, brands without dark, moody photography

## 0. How this taste works with web-design
- Keeps from web-design: 0 (ask first), 1 (five decisions), 3 (anatomy), 3b base (nav, footer, basics, shape rules), 6 (imagery), 7b (grid + 4-pt spacing), 8 (motion rules + reduced motion), 9 (copy), 10 (never ship), 11 (check + ui-check).
- Replaces: 2 (direction = atmosphere), 4 (type = this taste's fonts), 5 (colour = this taste's palette). Armin, 11 Dec 2026: a picked taste brings its own fonts and colours; without a picked taste everything stays Möbius.
- Fonts load only from this taste's `fonts/fonts.css` copied into the site. Never Google Fonts or any CDN.
- Tokens from web-design 3b stay (`--space-*`, `--dur-*`, `--ease-*`, `--h-control*`). This taste adds `--t-*` tokens for font, colour and its own radii. Do not put Möbius purple (`--m-accent`) on this site; the accent is `--t-accent`.

## 1. The idea and the signature moment
**Idea:** the page is a night you walk out of. It starts in the dark with one photograph and one question (where, when), then the day, white and plain, slides over it.

**Signature moment, the hero hand-over:** the hero is `position: sticky; top: 0; height: 100svh` and the white panel follows in normal flow with a 32 px top radius and a soft upward shadow. While the panel's top edge travels from the bottom of the screen to the top, the hero media shrinks with `clip-path: inset(0 0 0 0 round 0)` → `inset(5% 7% 0 7% round 32px)`, the image scales 1 → 1.16, the headline moves up 22% and fades out, the search bar moves up 60% and fades out. Everything is tied to scroll progress (scrubbed), nothing is timed. This is the one orchestrated moment; the rest of the page is quiet.

## 2. Page anatomy (in this order)
| # | Section | What it does | Taste detail |
|---|---|---|---|
| 1 | Nav | Links left, wordmark centre, one CTA right | Transparent white over the hero; after 82% of the first screen it turns white at 86% opacity with a 14 px blur, ink text, a 1 px `--t-line` under it. Phone: wordmark left, CTA, burger; full-screen night sheet with 38 px links |
| 2 | Hero + search bar | Night photo, plain overline, headline, one-line sub, search form | Headline max 900 px wide, sentence case, centred. Search bar is one glass pill at the bottom (where, from, to, guests, Search). It carries its values into the booking flow |
| 3 | Story | Label, large statement that fills from grey to ink as you read, short paragraph, three numbers | 5/7 columns. Second half of the statement starts grey and each word turns ink with scroll. Stats: 30 px figures, 12 px captions |
| 4 | Featured places | Heading + "See all" link, three photo cards, one large | Grid 1.9fr / 1fr, two rows, 16 px gap, height min(78vw, 640px). Full-bleed photo, bottom scrim, name + place in white. Photo drifts 7% inside its card |
| 5 | Rail | Heading, two round arrow buttons, a sideways row of all places | Cards 4:5, snap scroll, width clamp(250px, 24vw, 340px); name, place, "From €X / night" under the photo |
| 6 | Perks strip | One line of five short promises, looping | Ink band, 20 px padding, teal-light dot between items. Stops on reduced motion |
| 7 | Community | Centred heading, one paragraph, one CTA, partner names, floating photos around a sign-up card | Partner names as plain text only, never fake logos. Photos drift at different speeds on desktop only |
| 8 | Direct-booking band | Dark rounded block: three perks, one button, one photo | 30 px radius, text left, photo right; photo first on the phone |
| 9 | One guest quote | Large quote, short story, name and place, switch dots | One at a time, 12 px rise on change |
| 10 | FAQ | Heading + lead, accordion of six, tall photo | First answer open. Photo sticks at top 90 px on desktop, 1:1.05 |
| 11 | Final call + footer | Night photo, one big line, one button, footer on glass | Photo drifts ±8%. Footer: wordmark, address, phone, email, three link columns, small print |
| 12 | Dialog (optional) | Place details with room galleries, then a four-step booking | Only when the business really takes bookings. See section 8 |

## 3. Type
One family: **DM Sans**, variable, from the bundled `fonts/fonts.css`. It does everything: display, text, labels, numbers. There is no mono in this taste; small labels are DM Sans.
- Display (h1, h2): weight 500, sentence case, line-height 1.0–1.05, letter-spacing −0.045em (h1) / −0.04em (h2). h1 `clamp(40px, 6.4vw, 92px)`; h2 `clamp(32px, 4vw, 58px)`; hero on 390 px: `clamp(34px, 10.5vw, 48px)`.
- Story statement: `clamp(28px, 3.6vw, 52px)`, weight 500, line-height 1.1, tracking −0.04em.
- Card names: `clamp(18px, 2vw, 28px)`, weight 500, tracking −0.03em. Stats: 30 px, weight 600.
- Body: 14–16 px, line-height 1.5, tracking −0.01em, colour `--t-muted`, max 520 px wide. Never below 14 px except 12 px captions.
- Section label (above a heading, plain text, no box, no pill): 14 px, weight 400, `--t-muted`. Hero overline: 12 px, uppercase, tracking 0.14em, 80% white. Footer column heads: 12 px uppercase, tracking 0.1em.
- Wordmark: 24 px, weight 600, tracking −0.045em, with a 6 px dot after it. Numbers: normal figures, `font-variant-numeric: tabular-nums` in the booking table.
- Weights used: 400, 500, 600. `text-wrap: balance` on h1, h2 and hero sub.
```css
:root{
  --t-font-display:"DM Sans",system-ui,sans-serif;
  --t-font-text:"DM Sans",system-ui,sans-serif;
  --t-font-mono:"DM Sans",system-ui,sans-serif; /* no mono in this taste */
}
body{font-family:var(--t-font-text);letter-spacing:-.01em;line-height:1.5;-webkit-font-smoothing:antialiased}
```

## 4. Colour
The page is two grounds: **night** (hero, final section, menu sheet, dark band) and **day** (the white panel). Text is a deep green-black, never pure black. The accent is a deep green and it is real here (Armin, 11 Dec 2026: a picked taste keeps its colours).
```css
:root{
  --t-night:#06100f;      /* hero, final, menu sheet */
  --t-bg:#ffffff;         /* the sliding panel */
  --t-surface:#f3f5f4;    /* photo placeholders, summary, step bubbles */
  --t-surface-night:#0b1816; /* dark band, sign-up card (template uses #0b1816 / #0d1917) */
  --t-ink:#0d1714;
  --t-muted:#5d6965;      /* 5.7:1 on white */
  --t-dim:#7c8682;        /* large text only: statement not yet read, 3.8:1 */
  --t-grey:#a9b0ad;       /* never text on white; rules, placeholders, disabled */
  --t-line:#e3e8e6;
  --t-accent:#1c6b5d;     /* 6.3:1 on white; white on it 6.3:1 */
  --t-accent-d:#134f44;   /* hover */
  --t-accent-light:#59b3a2; /* the only accent on night grounds, 7.6:1 on --t-night */
  --t-on-night:#ffffff;
}
@media (prefers-color-scheme: dark){
  :root{ --t-bg:#06100f; --t-surface:#0b1816; --t-surface-night:#0d1917;
    --t-ink:#f3f5f4; --t-muted:#a9b0ad; --t-dim:#5d6965; --t-line:rgba(255,255,255,.14);
    --t-accent:#59b3a2; --t-accent-d:#7cc7b8; }
}
```
**Dark set (designed, not in the template):** the panel becomes night, the rule is the same: green-black grounds, off-white ink. In dark the statement fill goes from `--t-dim` (#5d6965) to `--t-ink`. Filled accent surfaces in dark use `--t-accent` with `--t-night` as label (7.6:1).

**Alternative accent (switchable):** a person who dislikes green can switch to the template's own ink. Set `--t-accent:#0d1714; --t-accent-d:#06100f;` (light) and in dark `--t-accent:#f3f5f4; --t-accent-d:#a9b0ad;`, with `--t-accent-light:#a9b0ad` for the dots on night. Same structure, no new hue: black buttons, black selected states, grey-green dots. Everything stays readable because accent is only ever used as a fill with white/night label or as a 2 px ring.

**Where the accent goes (small, always on a job):** the CTA fill in the solid nav, the 30 px round arrow dots in "Learn more" and "Get started", the active quote dot (30 px wide), the selected step and room, the focus ring on white (2 px, 3 px offset; white ring on night), the avatar, the check circle after booking, the scroll progress line (`--t-accent-light`, 2 px at the top).
**Never coloured:** headlines, body text, the hero, big buttons on night (those are white with ink label), whole sections. On night grounds the accent appears only as small dots (8 px) in the strip and the direct-booking list.

## 5. Shape and spacing
Round family, never mixed with square. Maps onto web-design tokens:
- `--r-box:24px` for photo cards, rail photos, FAQ photo, dialog photos (template used 20–26; rounded to 24). `--t-r-panel:32px` for the sliding white panel, the hero frame and the final section top (template 34). Dark band 32 px, dialog 24 px (phone: 24 px top only). `--r-inner:12px` for thumbnails and step bubbles. `--r-control:999px` for every button, input, select, chip and the search bar. Round buttons (arrows, back-to-top, quote dots) are circles: 48 px (template 46), dots 8 px.
- Controls: `--h-control:48px` for nav button, form fields, chips; `--h-control-lg:56px` for hero Search and the final CTA. The nav CTA and the hero CTA are the same component, only the ground changes (glass on night, accent when solid).
- Gutter: `clamp(16px, 3vw, 40px)` on both sides, full width (no max-width container; text blocks cap themselves).
- Text blocks cap themselves: paragraphs 360–520 px, hero headline 900 px, sub-line 520 px, quote body 520 px.
- Stacking: hero 0, panel 2, nav 40, menu sheet 35 (under the nav so the burger stays), progress line 60, dialog 80.
- Section padding: top `clamp(64px, 9vw, 128px)`, story `clamp(72px, 8vw, 120px)`, final `clamp(96px, 14vw, 192px)` top and `clamp(128px, 16vw, 224px)` bottom. All multiples of 8 (template values off-grid were rounded).
- Gaps: 16 between cards, 20 → 24 between rail cards, 40 between story columns, 8 inside button groups.
- Story grid: 5fr label/text column and 7fr statement column, gap 24 × 40; under 1000 px one column and the text block moves below the statement.
- Community row: five columns (1fr, 232px, 360px, 232px, 1fr) with 32 px gaps; two thin 152 × 232 photos sit half off the screen edge; on the phone it is a two-by-two block under the sign-up card.
- FAQ: two equal columns with 24–72 px gap; one column under 1000 px, photo above the list is not used, it goes below.
- Hero: `padding: 96px 24px 128px` (the search bar sits over the bottom 128 px). Phone: bar becomes 2 columns, where-field full width, Search full width, rounded 24 px not pill; hero bottom padding 296 px.
- Search bar on night: `rgba(10,20,19,.46)` fill, 18 px blur, 1 px `rgba(255,255,255,.22)` border; fields divided by 1 px `rgba(255,255,255,.16)`; 11 px uppercase field labels at 65% white (kept at 12 px for contrast, see 11).

## 6. Motion
- Easings: `--ease-out: cubic-bezier(0.16,1,0.3,1)` for reveals and hovers; scrubbed motion is linear (`ease: none`) because scroll is the clock. Photo hover: `scale(1.04)` over 800 ms ease-out.
- Orchestrated moment: hero hand-over (section 1), scrubbed over the distance of one screen. Photo intro on load: image scale 1.12 → 1 over 2400 ms ease-out, no opacity change. The headline never starts at opacity 0: its lines rise 24 px inside an overflow mask over 1100 ms, 120 ms apart. Sub-line and search bar fade in (opacity + 24 px) at 500 ms and 700 ms; they are small elements, not the largest on screen.
- Statement fill: each word turns from `--t-dim` to `--t-ink`, scrubbed, from the statement's top at 78% of the viewport to its bottom at 52%, words 0.1 apart in progress.
- Parallax (desktop ≥ 768 px only): card photos ±7%, FAQ photo ±6%, final photo ±8%, community photos ±5–18% at different speeds. All scrubbed, all inside overflow-hidden frames, transform only.
- Reveals: only section headings and the first block of a section rise 16–24 px and fade in, once, 700 ms, 80 ms stagger. Cards, list rows, FAQ rows, footer and photos do not animate in. This replaces the template's fade-up on every element.
- UI: nav colour switch 400 ms; accordion rows open with `grid-template-rows: 0fr → 1fr` over 400 ms; quote change 12 px rise over 600 ms; dialog scrim fade 250 ms, box rise 30 px over 450 ms. Strip loops at 46 s linear.
- Reduced motion: no hand-over (hero stays a normal block above the panel, panel not overlapping), statement in final ink, no parallax, strip stopped on its first frame, no reveals (everything visible), dialogs appear without animation, transitions 1 ms.
- Hover: buttons lift 1–2 px and darken (`--t-accent-d`); white buttons on night go to #eef3f1; outline buttons ("Learn more") fill with ink; arrows dim to 28% when disabled; nothing relies on hover alone.
- Focus: 2 px ring, 3 px offset, `--t-accent` on white and white on night (hero, nav while transparent, final, direct-booking band, menu sheet).
- Phone (< 768 px): hand-over kept (it is the identity) but shortened to the first 60% of a screen; no parallax; no drifting photos.

## 7. Imagery
- Real photographs only. Moody and architectural: lit cabins, boathouses, treehouses, lake and mountain at dusk or night, pools and balconies at pink sunset, hikers on a ridge. Cool and dim, deep green-black shadows, one warm light source (a window, a fire, a lamp). People small or turned away, never posed at the camera.
- Aspect ratios: hero 16:9 desktop and 4:5 phone (the subject sits in the middle, the water or ground in the lower third under the search bar; the template shows it at `object-position: 50% 58%` with `brightness(1.35)` to lift the night); featured big card 1.9:1.3; small cards 1:1; rail 4:5; direct-booking band 1:1.2; FAQ 1:1.05; final photo 21:9 or 16:9, `object-position: 50% 70%`; dialog gallery 3:2.
- Overlays: hero scrim top 42% → 0 at 30% → 18% → 72% at the bottom; card scrim 18% → transparent at 35% → 66%; final scrim 78% → 50% → 88%. All plain linear gradients, no grain.
- Rating chips on photos show a number only ("4.9"), on a 16% white glass pill with a 1 px 30% white border, top right of the card.
- Floating community photos: two 152 × 232 slim ones and two squares of about 232 px; keep them real, cropped to the subject, and tell the client they can be swapped.
- Example prompt: "Photograph, 16:9, a small timber lodge with warm lit windows beside a perfectly still mountain lake at blue hour, stars starting to show, mist low on the water, dark pine forest behind, cool teal-black shadows, one warm window light reflected in the water, no people, no text, wide, calm, high detail."
- No photo? Show a labelled slot in the right ratio (`IMAGE 01 · lodge by lake at night, 16:9`) and write the prompt.

## 8. Signature moves (how to build them)
1. **Hero hand-over.** Visitor sees the night photo shrink into a frame as the white panel slides over. Build: `<header class="hero">` sticky at top 0, 100svh, min-height 600 px, overflow hidden; `<div class="panel">` after it with `position:relative; z-index:2; border-radius:32px 32px 0 0; margin-top:-1px; box-shadow:0 -32px 80px -32px rgba(0,0,0,.5)`. In JS read `(innerHeight - panel.getBoundingClientRect().top) / innerHeight`, clamp 0–1 as `p` in a `requestAnimationFrame` scroll handler (passive), set `--p` on the hero. CSS: `clip-path: inset(calc(5% * var(--p)) calc(7% * var(--p)) 0 calc(7% * var(--p)) round calc(32px * var(--p)))`, image `scale(calc(1 + .16 * var(--p)))`, copy `translateY(calc(-22% * var(--p)))` and `opacity: calc(1 - var(--p))`, bar `translateY(calc(-60% * var(--p)))` and the same opacity. Reduced motion: do not set `--p`, make the hero `position: relative`. 390 px: same, `--p` reaches 1 at 60% of the scroll distance.
2. **Statement that fills.** Visitor reads a large sentence while grey words turn ink. Build: split the second half into `<span class="w">` per word (keep the whole sentence in one `h2`, add `aria-label` with the plain sentence); compute scroll progress `q` of the h2 between 78% and 52% of the viewport; word `i` of `n` gets `--t-ink` when `q*n > i`, with a 0.3-word overlap, via a CSS `color-mix` using a per-word `--k` between 0 and 1. Reduced motion: all words ink. 390 px: same, single column.
3. **Photo drifting inside its frame.** Cards feel deep. Build: frame `overflow:hidden; border-radius:24px`; image `height:116%; top:-8%; position:absolute`; JS sets `translateY` from −7% to +7% by the frame's position in the viewport, only when `matchMedia('(min-width:768px)')` and not reduced motion. 390 px: static.
4. **Search bar that starts the booking.** One glass pill, four fields and a button. Submit opens the dialog with the chosen place, dates and guests already filled. Build: a real `<form>`, native `<select>` and `<input type="date">` with `color-scheme: dark`, `min` set to today, check-out min = check-in; use `<dialog>` with `showModal()` for the dialog (scrim `rgba(4,10,10,.62)` with 6 px blur, Escape closes, focus returns to the button). Four steps: stay, dates, guests, review, shown as 22 px numbered bubbles; a 260 px summary column on desktop that is hidden on the phone; end with a dashed reference box. Never fake payment: end with "request sent" unless a real backend exists. 390 px: dialog becomes a bottom sheet, 94vh, 24 px top corners.
5. **Perks strip and rail.** A looping ink band (two identical lists, `animation: marquee 46s linear infinite` to `translateX(-50%)`, second list `aria-hidden`), then a snap-scroll rail with two disabled-aware arrow buttons (disabled at 28% opacity at the ends). Reduced motion: strip stops and shows the first list only. 390 px: rail is swipeable, arrows hidden under 600 px.

## 9. Fitting it to another business
- **Sauna and spa house by a river:** the hero is a steaming wooden sauna at dusk; the search bar becomes "date, time slot, guests"; the story statement is about heat and quiet; featured cards are the three rooms; the dialog books a slot.
- **Tasting-menu restaurant:** hero is the lit pass at night; no search bar, one "Reserve a table" button and a date field; story numbers become seats, courses and years; the rail shows the seasonal menus; the booking dialog is two steps (date, guests).
- **Night boat tours:** hero is a boat on dark water with lanterns; search is "route, date, guests"; the strip lists what is included; direct-booking band becomes "Book on the pier" perks; testimonials stay.

## 10. Never with this taste
- No accent colour on the hero, on big buttons over night, or as a background. White buttons with ink label on night.
- No white or bright hero photo: the signature needs a dark, calm first screen.
- No stars, sparkles or rating-star icons as decoration; ratings are plain numbers.
- No grain, glow or gradient on top of the photo beyond the plain linear scrims in section 7.
- No pill "eyebrow" above headings: labels are plain text, no box, no border.
- No fade-up on cards, rows or photos; reveals are for headings and first blocks only.
- No fake partner logos, invented guest numbers or invented reviews. Placeholders are marked.
- Never mix square corners with this round family; never make the panel radius smaller than 24 px.
- Never shorten the dark first screen to less than one full screen (`100svh`).
- Never use the strip or the direct-booking band in the accent colour; they are ink and night.
- Never put the search bar inside the white panel; it belongs to the night screen.
- Never add a second signature moment (no pinned scenes, no horizontal scroll-jacking).

## 11. Changes from the PasteTaste original (what we reworked)
- Renamed `--vd-*` tokens to `--t-*`; added `--t-dim`, `--t-surface-night`, `--t-accent-light` (these were hard-coded in the template CSS: #7c8682, #0b1816, #59b3a2).
- Accent: green #1c6b5d kept as the real accent (Armin, 11 Dec). Added one switchable alternative accent from the template's own ink palette (#0d1714 / #06100f, dark mode #f3f5f4 / #a9b0ad). No new hue was invented.
- Contrast: the statement's unread words used #a9b0ad on white (2.2:1, fails even for large text); now `--t-dim` #7c8682 (3.8:1) for large text only. Closed FAQ questions used #7c8682 at 16 px (3.8:1, fails body); now `--t-muted`. Search bar field labels were 11 px at 65% white; now 12 px at 72% white. `--t-accent` on night is only used as `--t-accent-light`, because #1c6b5d on #06100f is about 3:1.
- Fade-up: the template hid every `[data-rv]` element (opacity 0, 34 px) and revealed it with a batch; now only headings and the first block of a section reveal, at 16–24 px. The hero headline is no longer faded in from zero (it rises inside a mask); only the small sub-line and bar fade.
- Stars and quote marks: the template put filled star icons on photo cards, in the rail and a star in "4.9★", and a big quote-mark icon in testimonials. Replaced with plain numbers ("4.9", "312 reviews") and a typographic opening quote in `--t-grey`.
- Eyebrows: the template has no pill eyebrow, but the hero overline and "Explore stays" labels are small tracked text above headings. Kept as plain text overlines (no box); the "Explore stays" label above the trust heading is dropped.
- Spacing: radii 20/22/26/28/30/34 rounded to 24/32; round buttons 46 → 48; paddings and clamps rounded to the 4-pt grid (70 → 64, 130 → 128, 200 → 192, 230 → 224, 14 px button padding → 48 px height).
- Weights: wordmark and footer brand used 700; now 600 (house weights 400/500/600). The perks-strip dot and partner names were un-bundled values; kept.
- Dependencies: GSAP + ScrollTrigger and lucide-react removed. Scrubbed effects are plain scroll handlers writing CSS custom properties (rAF, passive); icons are four inline SVGs (arrow right, arrow up-right, chevron, close).
- Added: a designed dark set (the template is light panel only), reduced motion for the hand-over (template only coloured the words), phone rules (no parallax under 768 px, shorter hand-over, rail arrows hidden under 600 px).
- Dropped: the round "back to top" button with a progress ring (kept the 2 px progress line); `dangerouslySetInnerHTML` on the story paragraph (use plain markup).
- Nav layout (links left, wordmark centre, CTA right) is the template's and is kept as a taste detail; the wordmark still links home. Template mono: there is none, the Möbius native mono is replaced by DM Sans labels.
- Demo content is invented (38k guests, 4.9 rating, seven properties, partners, guest quotes, prices, address). It must be replaced with the client's real facts or marked as placeholder.

## 12. Check before you show it
- The first screen at 1440 and 390 is one dark photograph with headline, sub and the search bar visible without scrolling; the bar does not cover the lit subject.
- Scroll the hand-over slowly: frame, image, text and bar all move together with no jump; the panel's rounded corners are visible while it rises; at the end no sliver of hero shows beside the panel.
- Reduced motion on: no overlap, statement already ink, strip still, every reveal visible.
- Accent count: on one screen the accent appears only in small things (dots, active state, focus ring, solid-nav CTA). If it fills more than a button or a bubble, remove it.
- Contrast: body text 4.5:1 on white and on night; the unread statement words only at large size; focus ring visible on both grounds.
- Search form: dates cannot go into the past; check-out cannot be before check-in; Search opens the dialog with values filled; Escape closes and focus returns.
- Phone: no sideways scroll, tap targets at least 44 px, burger sheet works, rail swipes, dialog is a bottom sheet.
- Photos: each has real alt text, the hero is not lazy-loaded, nothing looks like stock filler. No sparkle icons, no pill labels, no grain.
- Check no demo number or name (Vedra, 38k, 4.9) is left on the page unless it is the client's.
- The dark first screen and the white panel are the only two big grounds; if a third big ground appears (e.g. a green section), remove it.
- Panel top corners are visibly round at rest and the page has no horizontal scroll at 390 px (the full-width community row must be clipped).
