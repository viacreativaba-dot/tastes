---
name: taste-kuro
description: Kuro website taste. Default: rebuild the full original Kuro page 1:1 (same layout, sections, motion), only the brand, text and photos change. Calm specimen variant at the end, only on request.
taste: kuro
direction: specimen
source: PasteTaste template kuro v1.0.0 (pastetaste.com/p/kuro), adapted for Möbius 2026-12-11
fonts: Readex Pro (200, 300, 400, 500), Geist Mono (300, 400)
---

# Kuro taste

## Part 1 · The full original (default)

Armin, 11 Dec 2026: when someone picks or names Kuro, build **the original Kuro page, the same**: same sections in the same order, same layout, same components, same motion (pinned scenes, floating pieces, reveals, hovers, timings, easings), same sizes and colours. Change only what belongs to the business: name, logo, text, prices, contacts, photos. Do not simplify, do not "improve", do not swap it for the calm variant.

How:
1. Read the original brief (below) and every source file (below). They are the real live page, complete.
2. **React / Next site:** port the files as they are (keep the scoped root class and the CSS file), change only data and text.
   **Plain HTML site:** translate component by component into HTML + CSS + JS with the same structure, numbers, durations, easings and scroll distances. Keep every animation.
3. **Libraries:** the original uses `gsap` (with ScrollTrigger) and `lucide-react` where listed in its imports. Install them from npm into the site's build when the site has one, never from a CDN. Without a build, reproduce the same scroll scenes in your own JS with the same numbers; use inline SVG for icons.
4. **Fonts:** the original loads them via `next/font/google`. Use the same families from this taste's `fonts/` folder in the Tastes app instead (see Fonts below); never Google Fonts or a CDN.
5. **Demo photos:** 39 files, the same ones the live demo uses, are in the Tastes app at `/app-assets/by-id/<Tastes app id>/tastes/kuro/original/images/<file>` (on disk in the app's `static/tastes/kuro/original/images/`). Copy them into the site and keep the file names the code uses; replace them with the business's own photos when they give them (same aspect ratio, crop, never stretch). Source files are also there under `tastes/kuro/original/`.
6. Ignore any step in the brief that installs from the PasteTaste registry, runs `npx`, or downloads from pastetaste.com: everything is here. Keep the brief's interview (section 0) short: ask only what the person has not told you yet, in their language.
7. Check at 1440 and 390 that it looks and moves like the original before you show it.

Fonts: `/app-assets/by-id/<Tastes app id>/tastes/kuro/fonts/fonts.css` plus the `.woff2` files next to it. Find the Tastes app id with `mapi /api/apps`.

### Original brief (PasteTaste, without the registry install section)

### KURO · Claude Code brief

You are installing **KURO**, a pastetaste template that is a live page of the pastetaste site (`/p/kuro`), in the user's Next.js project. It is the real current page, not a simplified copy: what you install is what the visitor sees on the demo. Follow this brief exactly. Everything named here exists in the registry and the MCP server; do not invent files, props or tools.

#### 0. First, interview the user (before you change anything)

Install first (section I), download the demo photos (section H) and make sure `/kuro` renders. Then STOP and ask the questions below in ONE short message, in the user's own language. Every question has a safe default: "skip" means keep the demo content for that item. Do not edit anything until you have the answers; then summarise them in at most six lines and ask "ok?".

1. **Brand.** Business name, a one-line description, the site's language (the demo is English) and who the visitors are. The demo brand "KURO" is written `kuro.tsx` 13×, `data.ts` 1×, `kuro.css` 1×, `app/kuro/page.tsx` 9×; replace every one, including the page title and description in `app/kuro/page.tsx` and the screen-reader headline and alt texts. Other demo facts that are made up and must be replaced or confirmed: "KURO Coffee Roasters" (4×), "Mula Mustafe Bašeskije 21, Sarajevo" (2×), "Zmaja od Bosne 12, Sarajevo" (1×), "Kujundžiluk 4, Mostar" (1×), "+387 33 444 210" (2×), "+387 33 444 215" (1×), "+387 36 555 120" (1×), "hello@kuro.example" (3×), "43.8563° N, 18.4131° E" (1×).
2. **Logo.** The page has no logo file: the brand is the text wordmark "KURO Coffee Roasters" in the header (`Header` in `kuro.tsx`) and the footer. Do you have a logo? Give me an SVG or PNG path (or paste the SVG). I will save it as `public/logo.svg` and use it in both places. Without one I keep the wordmark and change only the name.
3. **Images.** The page uses 39 photographs (table in section H). Do you have photos for them? Give me a folder or file paths and tell me what goes where (or let me match them by content). I resize and convert them to WebP (max 2000 px wide), save them under `public/images/kuro/`, and keep the file names the code uses (or update the names in the data file) and the aspect ratio of the slot (crop, never stretch). For images the user does not have I keep the demo photo or, if they prefer, write a ready-to-paste prompt for an image generator that fits section B.
4. **Text.** Paste your own copy, or describe the business in 3–5 sentences and I will rewrite it. All visible text lives in `components/pastetaste/kuro/data.ts`: `BAR` (Espresso, Filter, Milk); `BAR_TABS` (3 strings); `CAFES` (3 entries: id, name, area, phone, note, hours); `COFFEES` (8 entries: id, name, origin, farm, process, roast, tastes, notes, alt, price, bag, tag); `DAY_NAMES` (7 strings); `DRINKS` (5 entries: id, name, cup, tint, dot, scale, coffee, bar, text); `FAQ` (6 entries: 0, 1); `FREE_FROM`; `FREQ` (3 entries: id, label, days, off); `GRINDS` (5 entries: id, label, hint); `GUIDES` (4 entries: id, name, blurb, ratio, grind, temp, time, steps); `HERO_PROPS` (9 entries: src, w, pos); `QUOTES` (3 entries: who, role, av, text); `ROASTS` (5 strings); `ROAST_COLOR` (5 strings); `SHIP`; `SIZES` (3 entries: id, label, mult); `STATS` (4 entries: 0, 1); `TASTES` (6 strings), plus the headings written directly in `kuro.tsx`. I keep each text about as long as the demo so the layout holds. Which sections should I remove or reorder (section E)? Real team, clients, prices, address, email, phone and social links: give me the real ones, otherwise I keep clearly fake placeholders. The bag drawer (checkout), the subscription sheet and the newsletter field are client-side demos: prices and the bag are computed on the page, nothing is charged, ordered or sent. Ask the user which shop or payment system should take over (their own checkout, Stripe, Shopify buy buttons, an email form) and wire it, or remove the shop parts.
5. **Look (optional).** Brand colours and fonts: I change only `components/pastetaste/kuro/tokens.json` (colours, easings, spacing) and the font import in `app/kuro/page.tsx` (`Readex_Pro` as `--kr-face`, `Geist_Mono` as `--kr-mono`). Some colours are also written as plain hex inside components (kuro.tsx: #151311; data.ts: #151311); I change those with the token.

Rules: never overwrite the user's own files without showing the change; never invent facts, prices, testimonials, logos or people; keep alt text meaningful; when done, run the build, open desktop (1440) and mobile (390) screenshots and show them.

#### A. Project Description

- **What it is:** the website and shop of a coffee roastery. One long page: a pinned hero in which five drinks, each with its own tint, cup and floating props, replace one another as you scroll, a pinned process scene with sliding words (Roast, Rest, Grind, Brew), a coffee shop with roast, taste and process filters, sorting and size choice, a bar menu with tabs, a subscription band and builder sheet, three cafés with hours, four brew guides, a testimonial, an FAQ, two photo bands, a newsletter field and a footer. A bag drawer, a menu overlay and the subscription sheet slide over the page.
- **Industry:** Food and drink · specialty coffee roasters and cafés. **Audience of the site:** Small roasteries and café brands that sell beans online, run a subscription and want to show their cafés and brew guides
- **Creative direction (taste):** kinetic.
- **Signature moment:** the pinned hero: a large tinted panel where a top-down cup flies out and the next drink flies in (rotation and slide), the background tint changes per drink and loose beans, leaves and spices glide to new positions, while the text column on the right switches name, notes and price. On narrow screens the same poses follow dots instead of scroll.
- **What it contains:** 17 sections on one page: progress and back to top, header, menu overlay, bag drawer, subscription builder, pinned hero, process, coffee shop, on our bar, subscription band, cafés, brew guides, testimonials, FAQ, photo bands, newsletter, footer.

#### B. Art Direction

- **Ground:** warm paper (`--paper`, `#f4f2ee`) with a slightly darker paper, near-black ink, one muted tan (`--tan`) for buttons and highlights and three greys; the hero panel takes a per-drink tint (defined in `data.ts`, hero only).
- **Type:** Readex Pro (200 to 500) as `--kr-face` for everything, very light weights for large headings, and Geist Mono (300, 400) as `--kr-mono` for small labels, numbers and section tags (`01 Process`).
- **Imagery:** photographs for the process, guides, cafés and bands, plus transparent cut-out PNG/WebP pieces (cups seen from above, beans, leaves, cinnamon, packs) in the `cut/` folder that float and rotate. No illustrations.
- **Structure:** numbered section heads, rounded cards in the shop grid, tan pills, a full-bleed photo band and a split band, drawer and sheet overlays.
- **Tone of voice:** short and specific: "Eight coffees, roasted this week.", "This week's roast, not last year's."

#### C. Tech Stack

- Next.js 15+ (App Router), React 19, TypeScript. No Tailwind: the page ships its own stylesheet (`kuro.css`), scoped to the root class `.kr`, so it does not fight the rest of the project.
- npm: `lucide-react@^1.53.0`, `gsap@^3.15.0`. Registry dependency installed with the template: `dtcg` (compiles tokens.json).
- Fonts via `next/font/google` in the page file: `Readex_Pro` as `--kr-face`, `Geist_Mono` as `--kr-mono`. `next build` downloads Google fonts, so it needs network access.
- No WebGL, no environment variables, no API routes. The bag drawer (checkout), the subscription sheet and the newsletter field are client-side demos: prices and the bag are computed on the page, nothing is charged, ordered or sent. Ask the user which shop or payment system should take over (their own checkout, Stripe, Shopify buy buttons, an email form) and wire it, or remove the shop parts.
- 2 source files, 94 KB; the root component is a client component, the page file is a server component.

#### D. Design Tokens

11 tokens, derived from the custom properties on `.kr` in the page's own CSS (`--kr-color-paper`, `--kr-color-paper2`, `--kr-color-ink`, `--kr-color-tan`, `--kr-color-tan2`, `--kr-color-g1` …). `tokens.json` (W3C DTCG) is compiled by `src/tokens.ts` and applied as an inline style on the page root; the stylesheet reads them as `--paper: var(--kr-color-paper, #f5f4f0)`, so the original value is the fallback. To re-brand, edit `tokens.json`; call `get_tokens` for the live list.

<!-- pt:tokens -->
Prefix `--kr-`. Source: `components/pastetaste/kuro/tokens.json` after install.

| Token | CSS variable | Value | Role |
|---|---|---|---|
| `color.paper` | `--kr-color-paper` | #f4f2ee | --paper in kuro.css |
| `color.paper2` | `--kr-color-paper2` | #ebe8e2 | --paper2 in kuro.css |
| `color.ink` | `--kr-color-ink` | #151311 | --ink in kuro.css |
| `color.tan` | `--kr-color-tan` | #c2a17a | --tan in kuro.css |
| `color.tan2` | `--kr-color-tan2` | #b08f68 | --tan2 in kuro.css |
| `color.g1` | `--kr-color-g1` | #5f5d58 | --g1 in kuro.css |
| `color.g2` | `--kr-color-g2` | #9a9791 | --g2 in kuro.css |
| `color.g3` | `--kr-color-g3` | #cbc8c1 | --g3 in kuro.css |
| `space.pad` | `--kr-space-pad` | clamp(1.25rem, 6.25vw, 5.6rem) | --pad in kuro.css |
| `font.disp` | `--kr-font-disp` | var(--kr-face), Helvetica Neue, Arial, sans-serif | --disp in kuro.css |
| `font.mono` | `--kr-font-mono` | var(--kr-mono), ui-monospace, monospace | --mono in kuro.css |
<!-- /pt:tokens -->

Rules when re-branding: keep `paper` and `paper2` light warm neutrals and `ink` close to black; `tan` must carry dark or white text on the pills; `g1` to `g3` are secondary greys. The per-drink hero tints in `data.ts` should be changed together with the cup images.

#### E. Layout & Components

Order on the page, top to bottom. The sections are components inside `kuro.tsx` (only `Kuro` is exported); to remove or reorder one, edit the list returned by `Kuro` at the bottom of that file. Shared pieces (scroll progress, back-to-top, stickers, badges, footer) live in the other source files.

<!-- pt:sections -->
| # | id | File · export | Behaviour |
|---|---|---|---|
| 1 | `scrollui` | `components/pastetaste/kuro/kuro.tsx` · `ScrollUI` | Reading progress and a back-to-top button. |
| 2 | `header` | `components/pastetaste/kuro/kuro.tsx` · `Header` | KURO Coffee Roasters wordmark, six section links with the current one marked as you scroll, a Bag button with an item count and a burger that opens the menu overlay. |
| 3 | `menu` | `components/pastetaste/kuro/kuro.tsx` · `Menu` | Full-screen overlay with the section links, opened from the burger. |
| 4 | `bag` | `components/pastetaste/kuro/kuro.tsx` · `BagDrawer` | Side drawer listing the bag lines (coffee, size, quantity), a subtotal with the free-shipping threshold and a checkout button; opens when something is added. |
| 5 | `subsheet` | `components/pastetaste/kuro/kuro.tsx` · `SubSheet` | Side sheet to build a subscription: coffee, bag size, grind, frequency and email, with the price per delivery, shipping, monthly cost and the date of the first delivery. |
| 6 | `hero` | `components/pastetaste/kuro/kuro.tsx` · `Hero` | Tinted panel with a flying cup and floating props, dots to choose one of five drinks, and a text column with number, name, description, brewing coffee, bar and bag prices and an Add button. |
| 7 | `process` | `components/pastetaste/kuro/kuro.tsx` · `Words` | Pinned scene with huge sliding words Roast, Rest, Grind and Brew over a photograph that wipes to the next, each with a short paragraph. |
| 8 | `coffees` | `components/pastetaste/kuro/kuro.tsx` · `Shop` | Filter by roast, taste and process, sort by roast, price or name, a grid of coffee cards with origin, notes, size choice, add-to-bag and subscribe buttons, and a show-all toggle. |
| 9 | `bar` | `components/pastetaste/kuro/kuro.tsx` · `Bar` | Tabs of drink categories (Espresso and others) with three cups and prices that rise in when the tab changes. |
| 10 | `subscribe` | `components/pastetaste/kuro/kuro.tsx` · `SubBand` | Band with a rotating cup and a headline, Fresh coffee on repeat, that opens the subscription sheet. |
| 11 | `cafes` | `components/pastetaste/kuro/kuro.tsx` · `Cafes` | Three cafés with address, phone, note and weekly opening hours. |
| 12 | `brew` | `components/pastetaste/kuro/kuro.tsx` · `Brew` | Tabs for four brewing methods with ratio, temperature, time and numbered steps. |
| 13 | `testimonial` | `components/pastetaste/kuro/kuro.tsx` · `Testimonial` | Large moving cup behind customer quotes that switch. |
| 14 | `faq` | `components/pastetaste/kuro/kuro.tsx` · `Faq` | Accordion of shipping, grind and wholesale questions. |
| 15 | `bands` | `components/pastetaste/kuro/kuro.tsx` · `Bands` | Full-bleed photo band about the weekly roast and a split band inviting people to a public cupping. |
| 16 | `newsletter` | `components/pastetaste/kuro/kuro.tsx` · `Newsletter` | Headline and an email field with a confirmation. |
| 17 | `footer` | `components/pastetaste/kuro/kuro.tsx` · `Foot` | Link columns for shop, cafés, hours and social. |
<!-- /pt:sections -->

- Copy and data: `data.ts` (see section 0, question 4). The route file is `app/kuro/page.tsx`.

#### F. Motion Specification

- **Language:** STAGE: the page is a sequence of pinned scenes. GSAP with ScrollTrigger and `gsap.matchMedia` drives everything; the code runs in the browser after mount.
- **Hero:** on screens >= 900 px with motion allowed, the hero pins for 85 % of the viewport height per drink and scrubs the cup, tint and props between five poses, with snapping. Below 900 px or without motion, dots switch the poses with a 1.1 s tween (instantly with reduced motion).
- **Process:** pinned for 300 % of the viewport on wide screens; each word slides across while the photograph wipes with a clip-path; narrower screens slide the words with the scroll.
- **Reveals:** elements marked `data-rv` fade up once; shop cards and bar cups rise in with a stagger; floating props (`kr-fl`) parallax with scroll and bob slowly; the testimonial cup and the subscription cup rotate with scroll.
- **Active link:** ScrollTrigger marks the current section in the header.
- **Reduced motion:** With `prefers-reduced-motion: reduce` there is no pinning, scrubbing, reveals, floating or word sliding; the hero shows the first drink and the dots switch instantly, and smooth scrolling becomes instant.

#### G. Responsive Behavior

- **Desktop >= 900 px:** pinned hero and pinned process scene, multi-column shop grid, split bands.
- **Tablet 900 to 1100 px:** same pinned scenes with tighter columns.
- **Phone < 900 px:** no pinning; the hero is a tall panel with dots, the process words slide a short distance, the shop is two columns and below 560 px one column, overlays take the full width.
- Breakpoints written in the stylesheet: `max-width: 1100px`, `max-width: 899px`, `max-width: 560px`.

#### H. Media Assets

The registry ships text only, so the 39 demo photographs (5344 KB) are not part of `install_template`. After installing, download them (the list and URLs are also in `components/pastetaste/kuro/images.json`):

```bash
for f in av1.jpg av2.jpg av3.jpg beans-dark.jpg beans-light.jpg beans-mid.jpg brew-dzezva.jpg brew-moka.jpg brew-press.jpg brew-v60.jpg cafe-warm.jpg cafe-window.jpg cut/bean-0.webp cut/bean-1.webp cut/bean-2.webp cut/bean-3.webp cut/bean-4.webp cut/bean-7.webp cut/bean-8.webp cut/bean-9.webp cut/beans-scatter.webp cut/cinnamon-a.webp cut/cinnamon-b.webp cut/cup-big.webp cut/cup-black.webp cut/cup-espresso.webp cut/cup-latte.webp cut/cup-macchiato.webp cut/cup-mocha.webp cut/ground.webp cut/leaf-branch.webp cut/leaf-fern.webp cut/leaf-green.webp mostar.jpg roast-man.jpg roast-pour.jpg roast-tray.jpg sarajevo-bridge.jpg sarajevo-sebilj.jpg; do curl -fsSL --create-dirs -o "public/images/kuro/$f" "https://pastetaste.com/p/kuro/$f"; done
```

The page degrades gracefully if a file is missing (the frame stays, the image is dropped), but the demo is only complete with them.

| File | Size | Weight | Used in |
|---|---|---|---|
| `av1.jpg` | 240×240 | 10 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `av2.jpg` | 240×240 | 8 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `av3.jpg` | 240×240 | 8 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `beans-dark.jpg` | 1000×1600 | 286 KB | `kuro.tsx` |
| `beans-light.jpg` | 1067×1600 | 335 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `beans-mid.jpg` | 1067×1600 | 411 KB | `kuro.tsx` |
| `brew-dzezva.jpg` | 1067×1600 | 94 KB | `kuro.tsx` |
| `brew-moka.jpg` | 1084×1600 | 187 KB | `kuro.tsx` |
| `brew-press.jpg` | 1600×1067 | 130 KB | `kuro.tsx` |
| `brew-v60.jpg` | 1067×1600 | 77 KB | `kuro.tsx` |
| `cafe-warm.jpg` | 1067×1600 | 171 KB | `kuro.tsx` |
| `cafe-window.jpg` | 1067×1600 | 294 KB | `kuro.tsx` |
| `cut/bean-0.webp` | 198×217 | 9 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/bean-1.webp` | 201×161 | 7 KB | `built by the code (listed in the notes: extraImages)` |
| `cut/bean-2.webp` | 188×175 | 8 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/bean-3.webp` | 180×175 | 6 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/bean-4.webp` | 201×161 | 7 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/bean-7.webp` | 176×156 | 6 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/bean-8.webp` | 167×168 | 6 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/bean-9.webp` | 180×156 | 7 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/beans-scatter.webp` | 900×811 | 221 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cinnamon-a.webp` | 800×750 | 192 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cinnamon-b.webp` | 800×574 | 117 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cup-big.webp` | 1100×868 | 151 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cup-black.webp` | 790×790 | 50 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cup-espresso.webp` | 882×882 | 51 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cup-latte.webp` | 758×758 | 50 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cup-macchiato.webp` | 1100×984 | 158 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/cup-mocha.webp` | 1100×888 | 117 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/ground.webp` | 700×714 | 157 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/leaf-branch.webp` | 900×1200 | 225 KB | `built by the code (listed in the notes: extraImages)` |
| `cut/leaf-fern.webp` | 700×1061 | 209 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `cut/leaf-green.webp` | 800×525 | 57 KB | `built by the code, name found as a string (extraImages: @likely)` |
| `mostar.jpg` | 1600×1067 | 380 KB | `kuro.tsx` |
| `roast-man.jpg` | 1067×1600 | 176 KB | `kuro.tsx` |
| `roast-pour.jpg` | 1065×1600 | 195 KB | `built by the code (listed in the notes: extraImages)` |
| `roast-tray.jpg` | 1600×1067 | 268 KB | `kuro.tsx` |
| `sarajevo-bridge.jpg` | 900×1600 | 230 KB | `built by the code (listed in the notes: extraImages)` |
| `sarajevo-sebilj.jpg` | 1600×1067 | 273 KB | `built by the code (listed in the notes: extraImages)` |

Photographs are named in `kuro.tsx` and `data.ts`; the transparent cut-outs (cups per drink, beans in three roasts, leaves, cinnamon) live in the `cut/` folder and are chosen by name from the data lists (`DRINKS`, `HERO_PROPS`, `beansFor`), which is why `images.json` also lists files not written out as paths. Replace them with the user's own product shots and cut-outs of the same kind.

Replace them with the user's own photographs (section 0, question 3). Do not use stock photos from other sites without telling the user.


#### J. Deliverables & Validation

Done means all of the following are true:
- `/kuro` renders with no console errors and no failed requests (all 39 photographs load).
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
import { Readex_Pro, Geist_Mono } from 'next/font/google';
import { Kuro } from '@pastetaste/kuro/kuro';
import '@pastetaste/kuro/kuro.css';
import type { CSSProperties } from 'react';
import { Suspense } from 'react';
import { cssVars } from '@pastetaste/kuro/tokens';

const face = Readex_Pro({ subsets: ['latin', 'latin-ext'], weight: ['200', '300', '400', '500'], variable: '--kr-face', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin', 'latin-ext'], weight: ['300', '400'], variable: '--kr-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'KURO Coffee Roasters · Sarajevo',
  description: 'Small-batch coffee roastery in Sarajevo: five coffees, a shop with a roast and taste filter, a subscription builder, three cafés and brew guides.',
};

export default function KuroPage() {
  return (
    <div className={`${face.variable} ${mono.variable}`} style={cssVars as CSSProperties}>
      <Suspense fallback={null}>
        <Kuro />
      </Suspense>
    </div>
  );
}
```

### `tokens.json`

```json
{
  "$description": "KURO design tokens (W3C DTCG), derived from the custom properties on .kr in the page's CSS by scripts/page-items.mjs.",
  "$extensions": {
    "pastetaste": {
      "template": "kuro",
      "prefix": "kr",
      "version": "1.0.0",
      "source": "custom properties on .kr"
    }
  },
  "color": {
    "paper": {
      "$type": "color",
      "$value": "#f4f2ee",
      "$description": "--paper in kuro.css"
    },
    "paper2": {
      "$type": "color",
      "$value": "#ebe8e2",
      "$description": "--paper2 in kuro.css"
    },
    "ink": {
      "$type": "color",
      "$value": "#151311",
      "$description": "--ink in kuro.css"
    },
    "tan": {
      "$type": "color",
      "$value": "#c2a17a",
      "$description": "--tan in kuro.css"
    },
    "tan2": {
      "$type": "color",
      "$value": "#b08f68",
      "$description": "--tan2 in kuro.css"
    },
    "g1": {
      "$type": "color",
      "$value": "#5f5d58",
      "$description": "--g1 in kuro.css"
    },
    "g2": {
      "$type": "color",
      "$value": "#9a9791",
      "$description": "--g2 in kuro.css"
    },
    "g3": {
      "$type": "color",
      "$value": "#cbc8c1",
      "$description": "--g3 in kuro.css"
    }
  },
  "space": {
    "pad": {
      "$type": "dimension",
      "$value": "clamp(1.25rem, 6.25vw, 5.6rem)",
      "$description": "--pad in kuro.css"
    }
  },
  "font": {
    "disp": {
      "$type": "fontFamily",
      "$value": [
        "var(--kr-face)",
        "Helvetica Neue",
        "Arial",
        "sans-serif"
      ],
      "$description": "--disp in kuro.css"
    },
    "mono": {
      "$type": "fontFamily",
      "$value": [
        "var(--kr-mono)",
        "ui-monospace",
        "monospace"
      ],
      "$description": "--mono in kuro.css"
    }
  }
}
```

### `tokens.css`

```css
/* Generated from tokens.json by scripts/page-items.mjs. Reference copy of what the page applies as an inline style. */
.kr, .kuro-tokens {
  --kr-color-paper: #f4f2ee;
  --kr-color-paper2: #ebe8e2;
  --kr-color-ink: #151311;
  --kr-color-tan: #c2a17a;
  --kr-color-tan2: #b08f68;
  --kr-color-g1: #5f5d58;
  --kr-color-g2: #9a9791;
  --kr-color-g3: #cbc8c1;
  --kr-space-pad: clamp(1.25rem, 6.25vw, 5.6rem);
  --kr-font-disp: var(--kr-face), "Helvetica Neue", Arial, sans-serif;
  --kr-font-mono: var(--kr-mono), ui-monospace, monospace;
}
```

### `content.json`

```json
{
  "brand": {
    "name": "KURO"
  },
  "note": "This page has no JSON content layer: the copy is TypeScript. Edit components/pastetaste/kuro/data.ts (19 exports) and the few headings written directly in the components.",
  "files": {
    "data": "components/pastetaste/kuro/data.ts",
    "components": [
      "components/pastetaste/kuro/kuro.tsx"
    ]
  },
  "exports": [
    "BAR (Espresso, Filter, Milk)",
    "BAR_TABS (3 strings)",
    "CAFES (3 entries: id, name, area, phone, note, hours)",
    "COFFEES (8 entries: id, name, origin, farm, process, roast, tastes, notes, alt, price, bag, tag)",
    "DAY_NAMES (7 strings)",
    "DRINKS (5 entries: id, name, cup, tint, dot, scale, coffee, bar, text)",
    "FAQ (6 entries: 0, 1)",
    "FREE_FROM",
    "FREQ (3 entries: id, label, days, off)",
    "GRINDS (5 entries: id, label, hint)",
    "GUIDES (4 entries: id, name, blurb, ratio, grind, temp, time, steps)",
    "HERO_PROPS (9 entries: src, w, pos)",
    "QUOTES (3 entries: who, role, av, text)",
    "ROASTS (5 strings)",
    "ROAST_COLOR (5 strings)",
    "SHIP",
    "SIZES (3 entries: id, label, mult)",
    "STATS (4 entries: 0, 1)",
    "TASTES (6 strings)"
  ]
}
```

### `src/data.ts`

```ts
export type Taste = 'Fruity' | 'Floral' | 'Chocolate' | 'Nutty' | 'Caramel' | 'Spice';
export const TASTES: Taste[] = ['Fruity', 'Floral', 'Chocolate', 'Nutty', 'Caramel', 'Spice'];
export const ROASTS = ['Light', 'Light-medium', 'Medium', 'Medium-dark', 'Dark'] as const;
export const ROAST_COLOR = ['#c9a36b', '#a97c47', '#7e5430', '#54351f', '#2b1b12'];

export type Coffee = {
  id: string; name: string; origin: string; farm: string; process: 'Washed' | 'Natural' | 'Honey';
  roast: number; // 0..4
  tastes: Taste[]; notes: string; alt: string; price: number; bag: 'light' | 'medium' | 'dark' | 'blend'; tag?: string;
};

export const COFFEES: Coffee[] = [
  { id: 'yirgacheffe', name: 'Yirgacheffe', origin: 'Ethiopia', farm: 'Worka Cooperative, Gedeb', process: 'Washed', roast: 0, tastes: ['Floral', 'Fruity'], notes: 'Bergamot, jasmine, lime', alt: '2,050 m', price: 14.5, bag: 'light', tag: 'Bestseller' },
  { id: 'nyeri', name: 'Nyeri AA', origin: 'Kenya', farm: 'Gatomboya Factory, Nyeri', process: 'Washed', roast: 0, tastes: ['Fruity'], notes: 'Blackcurrant, tomato, cane sugar', alt: '1,800 m', price: 15, bag: 'light', tag: 'New' },
  { id: 'rugali', name: 'Rugali', origin: 'Rwanda', farm: 'Rugali Washing Station', process: 'Natural', roast: 1, tastes: ['Fruity', 'Floral'], notes: 'Strawberry, hibiscus, honey', alt: '1,950 m', price: 15, bag: 'light' },
  { id: 'huila', name: 'Huila', origin: 'Colombia', farm: 'Finca El Diviso, Pitalito', process: 'Washed', roast: 2, tastes: ['Caramel', 'Fruity'], notes: 'Red apple, caramel, cocoa', alt: '1,750 m', price: 13, bag: 'medium' },
  { id: 'cerrado', name: 'Cerrado', origin: 'Brazil', farm: 'Fazenda Santa Inês, Cerrado', process: 'Natural', roast: 2, tastes: ['Nutty', 'Chocolate'], notes: 'Hazelnut, milk chocolate', alt: '1,100 m', price: 12, bag: 'medium' },
  { id: 'antigua', name: 'Antigua', origin: 'Guatemala', farm: 'Finca San Miguel, Antigua', process: 'Washed', roast: 3, tastes: ['Chocolate', 'Caramel', 'Spice'], notes: 'Toffee, orange peel, clean finish', alt: '1,600 m', price: 13, bag: 'medium', tag: 'Staff pick' },
  { id: 'gayo', name: 'Gayo', origin: 'Sumatra', farm: 'Gayo Highlands Cooperative', process: 'Honey', roast: 4, tastes: ['Spice', 'Chocolate'], notes: 'Cedar, dark chocolate, earth', alt: '1,400 m', price: 13, bag: 'dark' },
  { id: 'bosnian', name: 'Bosnian Kafa', origin: 'House blend', farm: 'Ethiopia and Brazil', process: 'Natural', roast: 4, tastes: ['Nutty', 'Chocolate', 'Spice'], notes: 'Dark cocoa, walnut, a hint of smoke', alt: 'Blend', price: 11, bag: 'blend', tag: 'For džezva' },
];

export const SIZES = [{ id: '250', label: '250 g', mult: 1 }, { id: '500', label: '500 g', mult: 1.9 }, { id: '1000', label: '1 kg', mult: 3.6 }] as const;
export const GRINDS = [
  { id: 'bean', label: 'Whole bean', hint: 'Grind at home' },
  { id: 'espresso', label: 'Espresso', hint: 'Fine, for machines' },
  { id: 'moka', label: 'Moka and džezva', hint: 'Extra fine to fine' },
  { id: 'filter', label: 'Filter', hint: 'Medium, V60 or batch' },
  { id: 'press', label: 'French press', hint: 'Coarse' },
] as const;
export const FREQ = [
  { id: 'w', label: 'Every week', days: 7, off: 0.15 },
  { id: 'b', label: 'Every 2 weeks', days: 14, off: 0.12 },
  { id: 'm', label: 'Every 4 weeks', days: 28, off: 0.1 },
] as const;
export const SHIP = 4.5;
export const FREE_FROM = 30;

export const CAFES = [
  { id: 'rostery', name: 'Roastery and bar', area: 'Mula Mustafe Bašeskije 21, Sarajevo', phone: '+387 33 444 210', note: 'Watch the Probat roast on Tue and Fri. Public cupping every Saturday at 10:00.', hours: ['07:30–18:00', '07:30–18:00', '07:30–18:00', '07:30–18:00', '07:30–18:00', '08:00–16:00', 'Closed'] },
  { id: 'marijin', name: 'Marijin Dvor', area: 'Zmaja od Bosne 12, Sarajevo', phone: '+387 33 444 215', note: 'Espresso bar and filter flights, ten steps from the tram stop. Beans to take away.', hours: ['07:00–19:00', '07:00–19:00', '07:00–19:00', '07:00–19:00', '07:00–19:00', '08:00–17:00', '09:00–15:00'] },
  { id: 'mostar', name: 'Stari Grad, Mostar', area: 'Kujundžiluk 4, Mostar', phone: '+387 36 555 120', note: 'Our small terrace café by the old bazaar. Džezva and pour-over side by side.', hours: ['08:00–20:00', '08:00–20:00', '08:00–20:00', '08:00–20:00', '08:00–22:00', '08:00–22:00', '09:00–20:00'] },
];
export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const GUIDES = [
  { id: 'v60', name: 'V60', blurb: 'Clean and bright. Best with light roasts.', ratio: 16, grind: 'Medium-fine, like table salt', temp: '94 C', time: 180, steps: ['Rinse the filter and discard the water.', 'Add coffee, pour 2x its weight in water and wait 30 seconds to bloom.', 'Pour in slow circles up to half the water by 1:15.', 'Pour the rest by 2:00 and let it drain.', 'Done at about 3:00. Swirl and serve.'] },
  { id: 'moka', name: 'Moka pot', blurb: 'Dense and sweet. Our medium roasts shine here.', ratio: 10, grind: 'Fine, a little coarser than espresso', temp: 'Hot tap water', time: 300, steps: ['Fill the base with hot water just below the valve.', 'Fill the basket with coffee, level it and do not tamp.', 'Close and heat on low with the lid open.', 'Take it off the heat when it starts to sputter.', 'Run the base under cold water and pour at once.'] },
  { id: 'press', name: 'French press', blurb: 'Round and full. Forgiving for every roast.', ratio: 15, grind: 'Coarse, like sea salt', temp: '95 C', time: 240, steps: ['Add coffee and pour all the water in one go.', 'Stir once, put the lid on without pressing.', 'Wait four minutes.', 'Break the crust, spoon off the foam.', 'Press gently and pour straight away.'] },
  { id: 'dzezva', name: 'Džezva', blurb: 'Bosnian coffee, the way it is made at home.', ratio: 12, grind: 'Powder fine', temp: 'Cold water, slow heat', time: 150, steps: ['Add cold water and the coffee, no stirring yet.', 'Heat slowly. Stir once when it warms.', 'When the foam rises, pour off a spoonful of kafa foam into each cup.', 'Return to the heat until it rises again, then pour.', 'Let it settle for a minute. Serve with a sugar cube.'] },
];

export const STATS = [
  ['12 kg', 'per batch, Probat 1974'],
  ['8', 'farms we know by name'],
  ['21 days', 'max. from roast to your door'],
  ['3', 'cafés in Bosnia'],
];

/* ───────── redesign additions ───────── */
export const DRINKS = [
  { id: 'latte', name: 'Latte', cup: 'cup-latte', tint: '#d6d0c8', dot: '#d9d2c8', scale: 0.86, coffee: 'huila', bar: 3.6, text: 'Silky milk over a double shot of Huila. Red apple and caramel, round and quiet.' },
  { id: 'macchiato', name: 'Macchiato', cup: 'cup-macchiato', tint: '#d3bb9b', dot: '#c9ad88', scale: 0.8, coffee: 'antigua', bar: 2.6, text: 'One short shot of Antigua marked with a spoon of foam. Toffee and orange peel.' },
  { id: 'black', name: 'Black Coffee', cup: 'cup-black', tint: '#a3ab9f', dot: '#151311', scale: 0.8, coffee: 'yirgacheffe', bar: 3, text: 'Batch-brewed Yirgacheffe, clean and bright. Bergamot, jasmine and a squeeze of lime.' },
  { id: 'espresso', name: 'Espresso', cup: 'cup-espresso', tint: '#c8a98f', dot: '#a86f3f', scale: 0.8, coffee: 'cerrado', bar: 2.2, text: 'Cerrado pulled at 9 bar for 28 seconds. Hazelnut, milk chocolate and a thick crema.' },
  { id: 'mocha', name: 'Mocha', cup: 'cup-mocha', tint: '#9b735c', dot: '#6e4330', scale: 0.84, coffee: 'gayo', bar: 4, text: 'Gayo espresso, dark chocolate and steamed milk. Cedar, cocoa and a little smoke.' },
] as const;

/** props floating around the hero panel: [x %, y %, rotation] for each of the five coffees */
export const HERO_PROPS: { src: string; w: number; pos: [number, number, number][] }[] = [
  { src: 'bean-0', w: 6.5, pos: [[12, 22, 20], [20, 72, 100], [82, 18, 200], [14, 82, 40], [86, 72, 300]] },
  { src: 'bean-2', w: 6, pos: [[78, 78, 10], [86, 40, 80], [18, 28, 120], [70, 88, 30], [14, 20, 200]] },
  { src: 'bean-3', w: 5.6, pos: [[28, 88, 50], [10, 56, 160], [72, 84, 20], [88, 52, 90], [40, 10, 10]] },
  { src: 'bean-4', w: 5, pos: [[88, 56, 10], [26, 10, 90], [88, 86, 100], [8, 38, 200], [76, 10, 40]] },
  { src: 'bean-8', w: 4.6, pos: [[10, 44, 40], [88, 26, 10], [32, 92, 200], [82, 12, 60], [10, 90, 110]] },
  { src: 'ground', w: 12, pos: [[10, 64, 0], [86, 64, 40], [10, 22, 90], [88, 86, 10], [86, 20, 200]] },
  { src: 'cinnamon-a', w: 22, pos: [[88, 92, 20], [8, 90, 70], [86, 6, -30], [12, 12, 10], [10, 86, 100]] },
  { src: 'leaf-fern', w: 13, pos: [[84, 12, 20], [88, 88, -20], [8, 10, 40], [86, 14, -10], [10, 88, 25]] },
  { src: 'leaf-green', w: 17, pos: [[8, 92, -30], [90, 10, 40], [88, 88, -60], [8, 90, 10], [90, 12, -30]] },
];

export const BAR_TABS = ['Espresso', 'Filter', 'Milk'] as const;
export const BAR: Record<(typeof BAR_TABS)[number], { name: string; cup: string; price: number; note: string }[]> = {
  Espresso: [
    { name: 'Espresso', cup: 'cup-espresso', price: 2.2, note: 'Cerrado, 28 seconds, thick crema' },
    { name: 'Macchiato', cup: 'cup-macchiato', price: 2.6, note: 'Antigua with a spoon of foam' },
    { name: 'Doppio', cup: 'cup-big', price: 3.4, note: 'Double shot, Huila, caramel finish' },
  ],
  Filter: [
    { name: 'V60 Yirgacheffe', cup: 'cup-black', price: 3.8, note: 'Bergamot, jasmine, lime' },
    { name: 'Bosnian kafa', cup: 'cup-big', price: 2, note: 'Džezva, fine grind, a sugar cube' },
    { name: 'Moka Antigua', cup: 'cup-macchiato', price: 3, note: 'Dense and sweet, toffee' },
  ],
  Milk: [
    { name: 'Latte', cup: 'cup-latte', price: 3.6, note: 'Huila with silky milk' },
    { name: 'Flat white', cup: 'cup-mocha', price: 3.8, note: 'Double ristretto, thin microfoam' },
    { name: 'Mocha', cup: 'cup-big', price: 4, note: 'Gayo, dark chocolate, milk' },
  ],
};

export const QUOTES = [
  { who: 'Amra H.', role: 'Sarajevo, subscriber since 2024', av: 'av3', text: 'The Yirgacheffe arrives with a roast date I can read and a smell I can place in the next room. I stopped buying coffee anywhere else.' },
  { who: 'Jasmin K.', role: 'Mostar, café owner', av: 'av2', text: 'We switched our house espresso to Cerrado two seasons ago. Guests ask what changed. Nothing changed but the roast date.' },
  { who: 'Selma D.', role: 'Zenica, home brewer', av: 'av1', text: 'The brew guides are the first ones that worked for my moka pot. Ratio, grind and a timer on one page.' },
];

export const FAQ = [
  ['How fresh is the coffee?', 'We roast on Tuesday and Friday and ship Monday to Saturday. Every bag carries its roast date and nothing leaves later than 21 days after roasting.'],
  ['Can I get it ground?', 'Yes. Pick whole bean, espresso, moka and džezva, filter or French press when you add to bag or build a subscription.'],
  ['How does the subscription work?', 'Choose a coffee, a grind, a bag size and how often. You save 10 to 15% on every bag. Skip, pause or cancel from one email.'],
  ['Do you ship outside Bosnia?', 'We ship across Europe Monday to Saturday. Delivery is free over €30, otherwise €4.50.'],
  ['Do you sell to cafés and offices?', 'We supply about forty cafés with roasted-to-order coffee and a free machine check. Write to hello@kuro.example for wholesale.'],
  ['Can I visit the roastery?', 'Come by Mula Mustafe Bašeskije 21 on a Tuesday or Friday to watch the Probat. Public cupping is every Saturday at 10:00, no booking.'],
];
```

### `src/kuro.css`

```css
/* KURO: warm paper, muted tan, one thin grotesk. Per-coffee tints live in the hero only. */
.kr {
  --paper: var(--kr-color-paper, #f4f2ee); --paper2: var(--kr-color-paper2, #ebe8e2); --ink: var(--kr-color-ink, #151311); --tan: var(--kr-color-tan, #c2a17a); --tan2: var(--kr-color-tan2, #b08f68); --g1: var(--kr-color-g1, #5f5d58); --g2: var(--kr-color-g2, #9a9791); --g3: var(--kr-color-g3, #cbc8c1);
  --pad: var(--kr-space-pad, clamp(1.25rem, 6.25vw, 5.6rem));
  --disp: var(--kr-font-disp, var(--kr-face), 'Helvetica Neue', Arial, sans-serif);
  --mono: var(--kr-font-mono, var(--kr-mono), ui-monospace, monospace);
  background: var(--paper); color: var(--ink); font-family: var(--disp); font-size: 15px; line-height: 1.5; font-weight: 300;
  -webkit-font-smoothing: antialiased; overflow-x: clip; min-height: 100vh;
}
.kr *, .kr *::before, .kr *::after { box-sizing: border-box; }
:where(.kr) img { display: block; max-width: 100%; }
:where(.kr) a { color: inherit; text-decoration: none; }
:where(.kr) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
:where(.kr) :where(input, select) { font: inherit; color: inherit; }
:where(.kr) :where(h1, h2, h3, h4, p, ul, ol, dl, dd, figure, blockquote) { margin: 0; padding: 0; }
:where(.kr) :where(ul, ol) { list-style: none; }
.kr :focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.kr section { position: relative; }
.kr [id] { scroll-margin-top: 56px; }
.kr-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.kr-lab { font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--g1); font-weight: 400; }

.kr-h2 { font-weight: 200; font-size: clamp(2.1rem, 4.6vw, 4.2rem); line-height: 1.04; letter-spacing: -.03em; }
.kr-center { text-align: center; }
.kr-p { max-width: 30rem; color: var(--g1); margin-top: 1.5rem; }
.kr-sh { display: flex; justify-content: space-between; font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; margin-bottom: clamp(2.2rem, 5vw, 4.2rem); }
.kr-sec { padding: clamp(4.5rem, 9vw, 8rem) var(--pad); }
.kr-link { font-size: 12.5px; border-bottom: 1px solid var(--g3); padding-bottom: 1px; justify-self: start; color: var(--g1); transition: color .2s, border-color .2s; }
.kr-link:hover { color: var(--ink); border-color: var(--ink); }

/* pills: white with a thin ink line, never black or blue; no glow */
.kr-pill { display: inline-flex; align-items: center; justify-content: center; height: 46px; padding: 0 26px; border-radius: 999px; background: #fff; color: var(--ink); border: 1px solid var(--ink); font-size: 14px; font-weight: 400; transition: background .25s; white-space: nowrap; }
.kr-pill:hover:not(:disabled) { background: var(--paper2); }
.kr-pill:disabled { opacity: .4; cursor: not-allowed; }
.kr-pill-sm { height: 36px; padding: 0 16px; font-size: 13px; }
.kr-pill-quiet { background: transparent; border-color: var(--g3); }
.kr-pill-white { border-color: #fff; }
.kr-tan { display: inline-flex; align-items: center; height: 38px; padding: 0 22px; border-radius: 999px; background: var(--tan); color: var(--ink); font-family: var(--mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; font-weight: 400; transition: background .25s; }
.kr-tan:hover { background: var(--tan2); }

/* progress + back to top */
.kr-prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 95; pointer-events: none; }
.kr-prog i { display: block; height: 100%; background: var(--ink); transform-origin: 0 50%; transform: scaleX(0); }
.kr-top { position: fixed; right: 22px; bottom: 22px; z-index: 70; width: 56px; height: 56px; border-radius: 50%; background: #fff; opacity: 0; transform: translateY(14px) scale(.9); pointer-events: none; transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1); }
.kr-top.is-on { opacity: 1; transform: none; pointer-events: auto; }
.kr-top > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.kr-top span { position: absolute; inset: 7px; border-radius: 50%; background: var(--ink); color: #fff; display: grid; place-items: center; }

/* header */
.kr-head { position: fixed; top: 0; left: 0; right: 0; z-index: 60; height: 56px; padding-inline: var(--pad); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(8px); font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; font-weight: 400; }
.kr-logo { font-family: var(--disp); font-size: 15px; font-weight: 400; letter-spacing: .22em; justify-self: start; }
.kr-logo span { font-family: var(--mono); font-size: 10px; letter-spacing: .06em; color: var(--g1); margin-left: .8rem; font-weight: 300; }
.kr-head-c { display: flex; gap: clamp(1rem, 2.2vw, 2.2rem); }
.kr-head-c a { color: var(--g1); position: relative; transition: color .2s; }
.kr-head-c a.is-on, .kr-head-c a:hover { color: var(--ink); }
.kr-head-c a.is-on::after { content: ''; position: absolute; left: 0; right: 0; bottom: -5px; height: 1px; background: var(--ink); }
.kr-head-r { justify-self: end; display: flex; align-items: center; gap: 1rem; }
.kr-bagbtn { text-transform: uppercase; letter-spacing: .06em; }
.kr-bagbtn b { display: inline-grid; place-items: center; min-width: 20px; height: 20px; border-radius: 50%; border: 1px solid var(--ink); margin-left: .35rem; font-weight: 400; font-size: 10px; }
.kr-burger { display: none; width: 30px; height: 30px; position: relative; }
.kr-burger i { position: absolute; left: 5px; right: 5px; height: 1px; background: var(--ink); }
.kr-burger i:first-child { top: 11px; } .kr-burger i:last-child { top: 18px; }

.kr-menu { position: fixed; inset: 0; z-index: 120; background: var(--paper); padding: 0 var(--pad) 2rem; display: flex; flex-direction: column; visibility: hidden; opacity: 0; transition: opacity .3s, visibility 0s .3s; }
.kr-menu.is-on { visibility: visible; opacity: 1; transition: opacity .3s; }
.kr-menu-bar { height: 56px; display: flex; align-items: center; justify-content: space-between; font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; }
.kr-menu nav { margin-top: 3rem; display: flex; flex-direction: column; gap: .2rem; }
.kr-menu nav button { text-align: left; font-weight: 200; font-size: clamp(2.4rem, 12vw, 3.6rem); letter-spacing: -.03em; line-height: 1.14; display: flex; align-items: baseline; gap: 1rem; }
.kr-menu nav small { color: var(--g2); font-family: var(--mono); font-size: 11px; width: 1.6rem; letter-spacing: 0; }
.kr-menu-foot { margin-top: auto; display: grid; gap: .3rem; color: var(--g1); font-size: 14px; }

/* hero: split screen */
.kr-hero { height: 100vh; min-height: 560px; padding-top: 56px; background: var(--paper); }
.kr-hero-in { position: relative; height: 100%; display: grid; grid-template-columns: 1fr 1fr; }
.kr-hl { position: relative; overflow: hidden; }
.kr-hl-tag { position: absolute; z-index: 5; left: 1.6rem; top: 1.4rem; font-weight: 400; letter-spacing: .22em; font-size: 13px; }
.kr-hl-tag span { font-family: var(--mono); letter-spacing: .06em; font-size: 10px; text-transform: uppercase; margin-left: .6rem; color: rgba(21,19,17,.6); }
.kr-hl-credit { position: absolute; z-index: 5; left: 1.6rem; bottom: 1.4rem; font-family: var(--mono); font-size: 10px; letter-spacing: .08em; color: rgba(21,19,17,.55); writing-mode: vertical-rl; transform: rotate(180deg); }
.kr-props, .kr-cupbox { position: absolute; inset: 0; pointer-events: none; }
.kr-prop { position: absolute; height: auto; filter: drop-shadow(.4vw .6vw .7vw rgba(50,30,15,.28)); will-change: left, top, transform; }
/* gsap owns transform and translate, so the cup is centred with negative margins (percent of width) */
.kr-cup { position: absolute; left: 52%; top: 50%; margin: calc(var(--cs, .8) * -31%) 0 0 calc(var(--cs, .8) * -31%); width: calc(var(--cs, .8) * 62%); aspect-ratio: 1; object-fit: contain; filter: drop-shadow(1.3vw 1.6vw 1.6vw rgba(50,30,15,.26)); will-change: transform; }
.kr-hr { position: relative; display: grid; align-items: center; padding: 0 var(--pad) 0 clamp(3.5rem, 6vw, 6.5rem); background: var(--paper); }
.kr-tx-stack { display: grid; }
.kr-tx { grid-area: 1 / 1; display: grid; gap: 0; justify-items: start; opacity: 0; transform: translateY(16px); pointer-events: none; transition: opacity .45s, transform .6s cubic-bezier(.2,.8,.2,1); }
.kr-tx.is-cur { opacity: 1; transform: none; pointer-events: auto; transition-delay: .12s; }
.kr-no { font-family: var(--mono); font-size: 11px; letter-spacing: .06em; color: var(--g2); }
.kr-no b { font-weight: 400; color: var(--ink); }
.kr-name { margin-top: 1.4rem; font-weight: 200; font-size: clamp(2.8rem, 6vw, 5.8rem); line-height: 1; letter-spacing: -.035em; }
.kr-txt { margin-top: 1.5rem; max-width: 26rem; color: var(--g1); font-size: 15px; }
.kr-brewed { margin-top: 1.1rem; font-family: var(--mono); font-size: 10.5px; letter-spacing: .04em; color: var(--g2); text-transform: uppercase; }
.kr-price { margin-top: 1.6rem; display: flex; gap: 1.6rem; font-size: 14px; flex-wrap: wrap; font-weight: 400; }
.kr-tx .kr-tan { margin-top: 1.5rem; }
.kr-down { position: absolute; right: var(--pad); bottom: 1.6rem; display: flex; align-items: center; gap: .7rem; font-family: var(--mono); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--g1); }
.kr-down i { width: 1px; height: 38px; background: var(--g3); position: relative; overflow: hidden; }
.kr-down i::after { content: ''; position: absolute; left: 0; top: -40%; width: 1px; height: 40%; background: var(--ink); animation: kr-drip 2.2s ease-in-out infinite; }
@keyframes kr-drip { to { top: 110%; } }
.kr-dots { position: absolute; z-index: 6; left: 50%; top: 50%; translate: -50% -50%; display: flex; flex-direction: column; gap: 14px; padding: 12px 8px; }
.kr-dots button { width: 18px; height: 18px; border-radius: 50%; box-shadow: 0 0 0 1px rgba(21,19,17,.12); transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .3s; }
.kr-dots button:hover { transform: scale(1.18); }
.kr-dots button.is-on { transform: scale(1.35); box-shadow: 0 0 0 2px var(--paper), 0 0 0 3px var(--ink); }

/* section 01: sliding words (pinned on wide, stacked otherwise) */
.kr-val { padding: clamp(5rem, 9vw, 8rem) 0 0; }
.kr-val-head { padding-inline: var(--pad); }
.kr-val-stage { display: grid; }
.kr-vitem { padding: 0 var(--pad) clamp(4rem, 9vw, 6rem); display: grid; gap: 1.6rem; overflow: hidden; }
.kr-vrow { white-space: pre; font-weight: 200; font-size: clamp(3.4rem, 17vw, 6rem); letter-spacing: -.04em; line-height: 1; }
.kr-vfig { aspect-ratio: 4/3; overflow: hidden; background: var(--paper2); }
.kr-vfig img { width: 100%; height: 100%; object-fit: cover; }
.kr-vtxt small { font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; color: var(--g1); text-transform: uppercase; }
.kr-vtxt h3 { margin-top: 1rem; font-weight: 200; font-size: 1.7rem; letter-spacing: -.02em; line-height: 1.1; }
.kr-vtxt p { margin-top: 1rem; color: var(--g1); font-size: 14px; max-width: 28rem; }
.kr.is-pin .kr-val { padding: 0; height: 100vh; overflow: hidden; }
.kr.is-pin .kr-val-head { position: absolute; top: 5rem; left: 0; right: 0; z-index: 6; }
.kr.is-pin .kr-val-head .kr-sh { margin: 0; }
.kr.is-pin .kr-val-stage { position: absolute; inset: 0; display: block; }
.kr.is-pin .kr-vitem { position: absolute; inset: 0; padding: 0; display: block; overflow: visible; }
.kr.is-pin .kr-vfig { position: absolute; z-index: 1; right: var(--pad); top: 19vh; width: 30vw; height: 56vh; aspect-ratio: auto; }
.kr.is-pin .kr-vrow { position: absolute; z-index: 3; left: 0; top: 50%; translate: 0 -50%; font-size: 17vw; padding-bottom: .06em; }
.kr.is-pin .kr-vtxt { position: absolute; z-index: 4; left: var(--pad); bottom: 8vh; width: min(30rem, 40vw); }
.kr.is-pin .kr-vtxt h3 { font-size: clamp(1.4rem, 2vw, 2rem); }

/* shop */
.kr-shop-top { display: grid; grid-template-columns: .8fr 1.2fr; gap: 2.5rem var(--pad); align-items: end; }
.kr-filters { display: grid; gap: 1rem; }
.kr-f { display: grid; grid-template-columns: 4.2rem 1fr; gap: .8rem; align-items: center; }
.kr-f-sel { grid-template-columns: 1fr 1fr; }
.kr-f-sel label { display: grid; gap: .3rem; }
.kr-chips { display: flex; flex-wrap: wrap; gap: .4rem; }
.kr-chips button { height: 32px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--g3); font-size: 12.5px; display: inline-flex; align-items: center; gap: .45rem; transition: border-color .25s, background .25s; }
.kr-chips button:hover { border-color: var(--ink); }
.kr-chips button.is-on { background: #fff; border-color: var(--ink); }
.kr-chips i { width: 9px; height: 9px; border-radius: 50%; }
.kr-filters select { width: 100%; height: 36px; border: 1px solid var(--g3); border-radius: 999px; background: transparent; padding: 0 14px; font-size: 13px; }
.kr-count { margin-top: 2.2rem; display: flex; gap: 1.4rem; align-items: center; font-size: 12.5px; color: var(--g1); }
.kr-count button, .kr-none button { border-bottom: 1px solid currentColor; }
.kr-none { margin-top: 1.5rem; color: var(--g1); }
.kr-grid { margin-top: 1.4rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.4rem 1.2rem; }
.kr-card { display: grid; align-content: start; gap: .35rem; }
.kr-card-img { position: relative; aspect-ratio: 1; overflow: hidden; border-radius: 4px; background: var(--paper2); margin-bottom: .6rem; }
.kr-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .9s cubic-bezier(.2,.8,.2,1); }
.kr-dotr { position: absolute; right: 10px; top: 10px; width: 16px; height: 16px; border-radius: 50%; box-shadow: 0 0 0 2px var(--paper); }
.kr-card-img em { position: absolute; left: 10px; top: 10px; font-style: normal; font-family: var(--mono); font-size: 10px; letter-spacing: .06em; text-transform: uppercase; background: var(--paper); padding: 3px 9px; border-radius: 999px; }
.kr-card-h { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
.kr-card-h h3 { font-weight: 300; font-size: 1.35rem; letter-spacing: -.02em; }
.kr-card-h strong { font-weight: 400; font-size: 14px; }
.kr-card-o { font-size: 12.5px; color: var(--g1); }
.kr-card-n { font-size: 13px; }
.kr-card-f { margin-top: .7rem; display: flex; justify-content: space-between; align-items: center; gap: .6rem; flex-wrap: wrap; }
.kr-seg { display: flex; border: 1px solid var(--g3); border-radius: 999px; padding: 2px; }
.kr-seg button { height: 30px; padding: 0 11px; border-radius: 999px; font-size: 12px; color: var(--g1); }
.kr-seg button.is-on { background: #fff; color: var(--ink); box-shadow: 0 0 0 1px var(--ink) inset; }
.kr-card .kr-link { margin-top: .6rem; }
.kr-more { margin-top: 3rem; display: flex; justify-content: center; }

/* on our bar */
.kr-bar { overflow: hidden; background: var(--paper); }
.kr-bar-top { display: grid; justify-items: center; gap: 1.8rem; }
.kr-tabs { display: flex; gap: 2rem; font-family: var(--mono); font-size: 11px; letter-spacing: .06em; text-transform: uppercase; }
.kr-tabs button { padding: .4rem 0; color: var(--g2); position: relative; transition: color .2s; }
.kr-tabs button.is-on, .kr-tabs button:hover { color: var(--ink); }
.kr-tabs button.is-on::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--ink); }
.kr-cups3 { margin: clamp(2.5rem, 5vw, 4.5rem) auto 0; max-width: 62rem; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; align-items: start; }
.kr-bc { display: grid; justify-items: center; text-align: center; gap: .35rem; }
.kr-bc img { width: min(100%, 17rem); aspect-ratio: 1; object-fit: contain; filter: drop-shadow(.9vw 1.3vw 1.2vw rgba(60,40,20,.22)); margin-bottom: 1rem; }
.kr-bc-1 { margin-top: -2.2rem; }
.kr-bc h3 { font-weight: 300; font-size: 1.3rem; letter-spacing: -.02em; }
.kr-bc p { font-size: 12.5px; color: var(--g1); max-width: 14rem; }
.kr-bc strong { font-weight: 400; font-size: 14px; margin-top: .3rem; }

/* floating cut-outs */
.kr-fl { position: absolute; pointer-events: none; will-change: transform; }
.kr-fl img { width: 100%; height: auto; filter: drop-shadow(.3vw .5vw .6vw rgba(50,30,15,.22)); }

/* subscription band */
.kr-subband { background: var(--paper2); }
.kr-subband-in { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem var(--pad); align-items: center; }
.kr-perks { margin: 1.8rem 0 2.2rem; display: grid; gap: .45rem; font-size: 14px; }
.kr-perks li::before { content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--tan); margin-right: .8rem; vertical-align: .12em; }
.kr-subband-r { position: relative; aspect-ratio: 1.15; min-height: 18rem; }
.kr-sb-cup { position: absolute; left: 50%; top: 50%; width: 58%; translate: -50% -50%; filter: drop-shadow(1.3vw 1.6vw 1.6vw rgba(60,40,20,.26)); }

/* cafés: active-title list with a circle image */
.kr-wlist { position: relative; margin-top: clamp(2.5rem, 5vw, 4.5rem); }
.kr-wlist > ul { position: relative; }
.kr-wrow-li { border-top: 1px solid var(--g3); }
.kr-wrow-li:last-child { border-bottom: 1px solid var(--g3); }
.kr-wrow { display: grid; grid-template-columns: 4.5rem minmax(0, 1fr) 15rem 15rem; align-items: center; width: 100%; text-align: left; min-height: 6.6rem; padding: 1rem 0; color: var(--g2); transition: color .35s; }
.kr-wrow-li.is-on .kr-wrow { color: var(--ink); }
.kr-wrow-no { font-family: var(--mono); font-size: 11px; }
.kr-wrow-nm { font-weight: 200; font-size: clamp(1.7rem, 3.2vw, 3.2rem); letter-spacing: -.03em; line-height: 1.05; }
.kr-wrow-pl { font-size: 13px; }
.kr-wrow-ky { font-size: 13px; display: grid; gap: .1rem; justify-items: start; }
.kr-open, .kr-closed { font-style: normal; font-family: var(--mono); font-size: 10px; letter-spacing: .06em; text-transform: uppercase; }
.kr-open { color: #4f7a58; } .kr-closed { color: var(--g2); }
.kr-circle { position: absolute; z-index: 2; left: calc(4.5rem + (100% - 4.5rem - 30rem) * .62); top: 0; width: 13rem; height: 13rem; border-radius: 50%; overflow: hidden; pointer-events: none; background: var(--paper2); }
.kr-circle img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.22); transition: opacity .5s, transform .9s cubic-bezier(.2,.8,.2,1); }
.kr-circle img.is-on { opacity: 1; transform: scale(1); }
.kr-wdet { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .55s cubic-bezier(.2,.8,.2,1); }
.kr-wdet-in { overflow: hidden; min-height: 0; }
.kr-wdet-in > div, .kr-wdet-in > p { }
.kr-wrow-li .kr-wdet-in { display: grid; grid-template-columns: 4.5rem 1fr 1fr; gap: 1.5rem; padding-bottom: 0; }
.kr-wrow-li.is-open .kr-wdet-in { padding-bottom: 2rem; }
.kr-wdet-t { grid-column: 2; display: grid; gap: .9rem; align-content: start; max-width: 26rem; font-size: 14px; color: var(--g1); }
.kr-wdet-img { display: none; }
.kr-wdet-a { color: var(--ink); }
.kr-hours { grid-column: 3; display: grid; gap: .15rem; align-content: start; font-size: 13px; max-width: 16rem; }
.kr-hours div { display: flex; justify-content: space-between; gap: 1rem; color: var(--g1); }
.kr-hours .is-today { color: var(--ink); font-weight: 400; }
.kr-hours dt { font-family: var(--mono); font-size: 11px; text-transform: uppercase; }

/* brew guides */
.kr-guides { margin-top: clamp(2.5rem, 5vw, 4.5rem); }
.kr-guide { border-top: 1px solid var(--g3); }
.kr-guide:last-child { border-bottom: 1px solid var(--g3); }
.kr-guide-b { display: grid; grid-template-columns: 4.5rem 3.4rem minmax(0, 1fr) 1.2fr 9rem 1.5rem; gap: 1.2rem; align-items: center; width: 100%; text-align: left; padding: 1rem 0; color: var(--g1); transition: color .3s; }
.kr-guide-b:hover, .kr-guide.is-open .kr-guide-b { color: var(--ink); }
.kr-guide-b img { width: 3.4rem; height: 3.4rem; border-radius: 50%; object-fit: cover; }
.kr-guide-n { font-weight: 200; font-size: clamp(1.5rem, 2.6vw, 2.5rem); letter-spacing: -.03em; line-height: 1.05; }
.kr-guide-d { font-size: 13.5px; }
.kr-guide-m { font-family: var(--mono); font-size: 11px; text-transform: uppercase; letter-spacing: .04em; }
.kr-plus { position: relative; width: 14px; height: 14px; justify-self: end; flex: none; }
.kr-plus::before, .kr-plus::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: currentColor; transition: transform .35s; }
.kr-plus::after { transform: rotate(90deg); }
.is-open > .kr-guide-b .kr-plus::after, .is-open > button .kr-plus::after { transform: rotate(0); }
.kr-guide .kr-wdet-in { padding: 0; }
.kr-gb { display: grid; grid-template-columns: 4.5rem 1fr 1fr; gap: 1.5rem; padding: .5rem 0 2.4rem; }
.kr-gsteps { grid-column: 2; display: grid; gap: .8rem; font-size: 14px; align-content: start; max-width: 30rem; }
.kr-gsteps li { display: grid; grid-template-columns: 1.6rem 1fr; }
.kr-gsteps span { font-family: var(--mono); font-size: 11px; color: var(--g2); padding-top: .15rem; }
.kr-calc { grid-column: 3; background: var(--paper2); border-radius: 6px; padding: 1.4rem; max-width: 24rem; display: grid; gap: 1rem; align-content: start; }
.kr-cups { display: flex; align-items: center; gap: 1rem; }
.kr-cups button { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--g3); background: #fff; }
.kr-cups b { font-weight: 400; min-width: 4.5rem; text-align: center; }
.kr-calc dl { display: grid; gap: .3rem; font-size: 13px; }
.kr-calc dl div { display: flex; justify-content: space-between; gap: 1rem; }
.kr-calc dt { color: var(--g1); } .kr-calc dd { text-align: right; }
.kr-timer { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; }
.kr-timer b { font-weight: 200; font-size: 2.2rem; letter-spacing: -.03em; min-width: 4.4rem; font-variant-numeric: tabular-nums; }
.kr-timer b.is-done { color: #4f7a58; }
.kr-bar-p { height: 2px; background: var(--g3); } .kr-bar-p i { display: block; height: 100%; background: var(--ink); transition: width 1s linear; }

/* testimonial */
.kr-testi { overflow: hidden; }
.kr-testi-in { display: grid; grid-template-columns: 1.05fr 1fr; gap: 3rem var(--pad); align-items: center; }
.kr-testi-cup { width: min(125%, 44rem); margin-left: -16%; filter: drop-shadow(1.5vw 1.8vw 1.8vw rgba(60,40,20,.26)); }
.kr-testi-r blockquote { margin-top: 2rem; max-width: 30rem; }
.kr-testi-r blockquote p { font-size: 15.5px; line-height: 1.55; color: var(--g1); }
.kr-testi-r cite { display: block; margin-top: 1rem; font-style: normal; font-family: var(--mono); font-size: 10.5px; letter-spacing: .05em; text-transform: uppercase; }
.kr-avs { margin-top: 1.8rem; display: flex; gap: .7rem; }
.kr-avs button { width: 46px; height: 46px; border-radius: 50%; overflow: hidden; opacity: .55; transition: opacity .3s, box-shadow .3s; }
.kr-avs button.is-on { opacity: 1; box-shadow: 0 0 0 2px var(--paper), 0 0 0 3px var(--ink); }
.kr-avs img { width: 100%; height: 100%; object-fit: cover; }

/* faq */
.kr-faq { display: grid; grid-template-columns: .8fr 1.2fr; gap: 2.5rem var(--pad); align-items: start; }
.kr-faq li { border-top: 1px solid var(--g3); }
.kr-faq li:last-child { border-bottom: 1px solid var(--g3); }
.kr-faq li > button { display: flex; width: 100%; justify-content: space-between; align-items: center; gap: 1.5rem; text-align: left; padding: 1.15rem 0; font-size: 1.1rem; font-weight: 300; }
.kr-faq .kr-wdet-in p { padding: 0 3rem 1.4rem 0; color: var(--g1); font-size: 14px; max-width: 34rem; }

/* hook bands */
.kr-band { height: clamp(30rem, 58vw, 46rem); overflow: hidden; display: grid; place-items: center; text-align: center; color: #fff; background: #222; position: relative; }
.kr-band-img { position: absolute; inset: -10% 0; width: 100%; height: 120%; object-fit: cover; filter: brightness(.55); }
.kr-band-in { position: relative; display: grid; justify-items: center; gap: 1.5rem; padding: 0 var(--pad); }
.kr-band-in h2 { font-weight: 200; font-size: clamp(2.4rem, 6vw, 5.6rem); line-height: 1.02; letter-spacing: -.035em; }
.kr-band-in small { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; opacity: .85; }
.kr-band2 { display: grid; grid-template-columns: 1fr 1fr; min-height: clamp(26rem, 44vw, 38rem); background: var(--tan); }
.kr-band2-l { display: grid; align-content: center; justify-items: start; gap: 1.3rem; padding: clamp(3rem, 6vw, 5rem) var(--pad); }
.kr-band2-l small { font-family: var(--mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; }
.kr-band2-l h2 { font-weight: 200; font-size: clamp(2.2rem, 4.6vw, 4.2rem); line-height: 1.04; letter-spacing: -.03em; }
.kr-band2-l p { max-width: 26rem; font-size: 14.5px; color: rgba(21,19,17,.78); }
.kr-band2-r { overflow: hidden; position: relative; min-height: 18rem; }
.kr-band2-r img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }

/* newsletter */
.kr-news { position: relative; overflow: hidden; padding: clamp(7rem, 13vw, 12rem) var(--pad); background: var(--paper); }
.kr-news-in { position: relative; z-index: 2; display: grid; justify-items: center; gap: 0; }
.kr-news .kr-p { margin-top: 1.4rem; }
.kr-nform { margin-top: 2.2rem; display: flex; gap: .6rem; width: min(100%, 31rem); }
.kr-nform input { flex: 1; min-width: 0; height: 46px; border-radius: 999px; border: 1px solid var(--g3); background: #fff; padding: 0 20px; font-size: 14px; }
.kr-nform input:focus { outline: none; border-color: var(--ink); }
.kr-ok { margin-top: 1.6rem; color: #4f7a58; font-size: 14px; }

/* footer */
.kr-foot { background: var(--paper2); padding: clamp(4rem, 7vw, 6rem) var(--pad) 1.6rem; }
.kr-foot-grid { display: grid; grid-template-columns: 1.3fr .7fr 1.2fr 1.4fr .8fr; gap: 2.4rem 2rem; }
.kr-foot-logo { font-weight: 400; font-size: 18px; letter-spacing: .22em; }
.kr-foot-logo span { font-family: var(--mono); letter-spacing: .06em; font-size: 10px; text-transform: uppercase; color: var(--g1); margin-left: .6rem; font-weight: 300; }
.kr-foot-brand p:last-child { margin-top: 1rem; max-width: 18rem; font-size: 13.5px; color: var(--g1); }
.kr-foot h4 { font-family: var(--mono); font-weight: 400; font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--g1); margin-bottom: 1.1rem; }
.kr-foot ul { display: grid; gap: .5rem; font-size: 13.5px; }
.kr-foot a:hover { text-decoration: underline; text-underline-offset: 3px; }
.kr-foot-cafes li { display: grid; gap: .05rem; }
.kr-foot-cafes b { font-weight: 400; }
.kr-foot-cafes span { color: var(--g1); font-size: 12.5px; }
.kr-socials { display: flex !important; gap: .6rem; }
.kr-socials a { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--g3); display: grid; place-items: center; transition: background .25s, border-color .25s; }
.kr-socials a:hover { background: #fff; border-color: var(--ink); text-decoration: none; }
.kr-foot-m { margin-top: 1.1rem; font-size: 13px; color: var(--g1); }
.kr-legal { margin-top: clamp(3rem, 6vw, 5rem); padding-top: 1.2rem; border-top: 1px solid var(--g3); display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; font-size: 12px; color: var(--g1); }
.kr-legal p:last-child { display: flex; gap: 1.4rem; flex-wrap: wrap; }

/* drawers */
.kr-scrim { position: fixed; inset: 0; z-index: 100; background: rgba(21,19,17,.32); opacity: 0; pointer-events: none; transition: opacity .3s; }
.kr-scrim.is-on { opacity: 1; pointer-events: auto; }
.kr-drawer { position: fixed; z-index: 110; top: 0; right: 0; bottom: 0; width: min(26rem, 100%); background: var(--paper); transform: translateX(104%); transition: transform .5s cubic-bezier(.2,.8,.2,1), visibility 0s .5s; visibility: hidden; display: flex; flex-direction: column; }
.kr-drawer.is-on { transform: none; visibility: visible; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.kr-sheet { width: min(40rem, 100%); }
.kr-d-head { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 1.6rem; border-bottom: 1px solid var(--g3); }
.kr-d-head h3 { font-weight: 300; font-size: 1.3rem; letter-spacing: -.02em; }
.kr-d-head button { font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; }
.kr-empty { padding: 2rem 1.6rem; color: var(--g1); }
.kr-d-list { flex: 1; overflow: auto; padding: .6rem 1.6rem; }
.kr-d-list li { display: grid; grid-template-columns: 64px 1fr auto; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid var(--g3); align-items: start; font-size: 13.5px; }
.kr-d-img { width: 64px; height: 64px; object-fit: cover; border-radius: 4px; }
.kr-d-list b { font-weight: 400; display: block; } .kr-d-list span { color: var(--g1); font-size: 12.5px; display: block; }
.kr-qty { margin-top: .6rem; display: inline-flex; align-items: center; border: 1px solid var(--g3); border-radius: 999px; }
.kr-qty button { width: 28px; height: 28px; } .kr-qty em { font-style: normal; min-width: 1.4rem; text-align: center; font-size: 13px; }
.kr-d-foot { margin-top: auto; padding: 1.2rem 1.6rem 1.6rem; border-top: 1px solid var(--g3); display: grid; gap: .8rem; }
.kr-d-foot dl, .kr-sum dl { display: grid; gap: .3rem; font-size: 13.5px; }
.kr-d-foot dl div, .kr-sum dl div { display: flex; justify-content: space-between; }
.kr-d-foot dl .t, .kr-sum dl .t { font-weight: 400; padding-top: .4rem; border-top: 1px solid var(--g3); margin-top: .3rem; }
.kr-hint { font-size: 12.5px; color: var(--g1); }
.kr-sheet-body { flex: 1; overflow: auto; padding: 1.2rem 1.6rem; display: grid; gap: 1.5rem; align-content: start; }
.kr-sheet fieldset { border: 0; padding: 0; margin: 0; }
.kr-sheet legend { padding: 0; margin-bottom: .7rem; font-family: var(--mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; display: flex; align-items: center; gap: .6rem; }
.kr-sheet legend span { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; border: 1px solid var(--ink); font-size: 10px; }
.kr-opts { display: grid; grid-template-columns: 1fr 1fr; gap: .4rem; }
.kr-opts button, .kr-chipsrow button { width: 100%; text-align: left; border: 1px solid var(--g3); border-radius: 8px; padding: .55rem .8rem; display: grid; gap: .05rem; transition: border-color .2s, background .2s; font-size: 13px; }
.kr-opts button b { font-weight: 400; } .kr-opts button span { font-size: 11.5px; color: var(--g1); }
.kr-opts button.is-on, .kr-chipsrow button.is-on { border-color: var(--ink); background: #fff; }
.kr-chipsrow { display: flex; flex-wrap: wrap; gap: .4rem; }
.kr-chipsrow button { width: auto; border-radius: 999px; display: inline-flex; gap: .5rem; align-items: baseline; padding: .45rem .95rem; }
.kr-chipsrow small { color: var(--g1); font-size: 11.5px; }
.kr-sum { border-top: 1px solid var(--g3); background: var(--paper2); padding: 1.2rem 1.6rem 1.5rem; display: grid; gap: .7rem; }
.kr-sum-t { display: grid; } .kr-sum-t b { font-weight: 400; font-size: 1.1rem; } .kr-sum-t span { font-size: 12.5px; color: var(--g1); }
.kr-strike { text-decoration: line-through; color: var(--g2); }
.kr-sum-m { font-size: 12.5px; color: var(--g1); }
.kr-sum form { display: grid; grid-template-columns: 1fr auto; gap: .5rem; }
.kr-sum input { height: 46px; border-radius: 999px; border: 1px solid var(--g3); background: #fff; padding: 0 18px; min-width: 0; }
.kr-sum input:focus { outline: none; border-color: var(--ink); }

/* responsive */
@media (max-width: 1100px) {
  .kr-grid { grid-template-columns: repeat(2, 1fr); }
  .kr-foot-grid { grid-template-columns: 1fr 1fr 1fr; }
  .kr-wrow { grid-template-columns: 4rem minmax(0, 1fr) 11rem 12rem; }
  .kr-circle { width: 10rem; height: 10rem; }
}
@media (max-width: 899px) {
  .kr-head { grid-template-columns: 1fr auto; }
  .kr-head-c { display: none; }
  .kr-burger { display: block; }
  .kr-logo span { display: none; }
  .kr-hero { height: auto; min-height: 0; padding-top: 56px; }
  .kr-hero-in { grid-template-columns: 1fr; height: auto; }
  .kr-hl { height: 92vw; max-height: 520px; }
  .kr-cup { width: calc(var(--cs, .8) * 70%); margin: calc(var(--cs, .8) * -35%) 0 0 calc(var(--cs, .8) * -35%); left: 50%; }
  .kr-dots { left: auto; top: auto; flex-direction: row; gap: 14px; padding: 6px 12px; position: relative; translate: none; margin: -14px auto 0; justify-content: center; }
  .kr-hr { padding: 2.2rem var(--pad) 3rem; }
  .kr-name { font-size: clamp(2.6rem, 14vw, 3.6rem); }
  .kr-down { display: none; }
  .kr-hl-credit { display: none; }
  .kr-shop-top, .kr-subband-in, .kr-testi-in, .kr-faq, .kr-band2 { grid-template-columns: 1fr; }
  .kr-f { grid-template-columns: 1fr; gap: .4rem; }
  .kr-cups3 { grid-template-columns: 1fr; gap: 2.4rem; }
  .kr-bc-1 { margin-top: 0; }
  .kr-bc img { width: min(70%, 14rem); }
  .kr-testi-cup { width: 118%; margin-left: -12%; }
  .kr-wrow { grid-template-columns: 2.4rem minmax(0, 1fr); row-gap: .1rem; min-height: 0; }
  .kr-wrow-pl, .kr-wrow-ky { grid-column: 2; }
  .kr-wrow-no { grid-row: 1 / span 3; align-self: start; padding-top: .6rem; }
  .kr-circle { display: none; }
  .kr-wdet-img { display: block; width: 100%; aspect-ratio: 16/10; object-fit: cover; border-radius: 6px; }
  .kr-wrow-li .kr-wdet-in, .kr-gb { grid-template-columns: 1fr; padding-left: 0; }
  .kr-wdet-t, .kr-hours, .kr-gsteps, .kr-calc { grid-column: 1; max-width: none; }
  .kr-wrow-li .kr-wdet-in { gap: 1rem; }
  .kr-guide-b { grid-template-columns: 2.4rem 3rem minmax(0, 1fr) 1.2rem; gap: .8rem; }
  .kr-guide-d, .kr-guide-m { display: none; }
  .kr-guide-b img { width: 3rem; height: 3rem; }
  .kr-band2-r { min-height: 20rem; }
  .kr-foot-grid { grid-template-columns: 1fr 1fr; }
  .kr-foot-brand { grid-column: 1 / -1; }
  .kr-opts { grid-template-columns: 1fr; }
  .kr-sheet { width: 100%; }
  .kr-top { right: 14px; bottom: 14px; width: 50px; height: 50px; }
  .kr-nform { flex-direction: column; }
  .kr-nform .kr-pill { width: 100%; }
}
@media (max-width: 560px) {
  .kr-grid { grid-template-columns: 1fr 1fr; gap: 2rem .8rem; }
  .kr-card-f { gap: .5rem; }
  .kr-seg button { padding: 0 8px; }
  .kr-card-h h3 { font-size: 1.1rem; }
}
@media (prefers-reduced-motion: reduce) {
  .kr *, .kr *::before, .kr *::after { transition-duration: 0s !important; animation: none !important; }
}
```

### `src/kuro.tsx`

```tsx
'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BAR, BAR_TABS, CAFES, COFFEES, DAY_NAMES, DRINKS, FAQ, FREE_FROM, FREQ, GRINDS, GUIDES, HERO_PROPS, QUOTES, ROASTS, ROAST_COLOR, SHIP, SIZES, TASTES,
  type Coffee, type Taste,
} from './data';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const IMG = '/images/kuro';
const CUT = '/images/kuro/cut';
const eur = (n: number) => `€${n.toFixed(2)}`;
const priceOf = (c: Coffee, size: string) => Math.round(c.price * SIZES.find((s) => s.id === size)!.mult * 2) / 2;
const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
const beansFor = (c: Coffee) => (c.roast <= 1 ? 'beans-light' : c.roast <= 3 ? 'beans-mid' : 'beans-dark');

const NAV = [
  { id: 'process', l: 'Process' },
  { id: 'coffees', l: 'Coffees' },
  { id: 'bar', l: 'Bar' },
  { id: 'subscribe', l: 'Subscribe' },
  { id: 'cafes', l: 'Cafés' },
  { id: 'brew', l: 'Guides' },
];

type Line = { id: string; size: string; qty: number };

/* ───────── atoms ───────── */
function SecHead({ no, label }: { no: string; label: string }) {
  return (
    <div className="kr-sh" data-rv>
      <span>{no} /</span>
      <span>{label}</span>
    </div>
  );
}

function Social({ id }: { id: string }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (id === 'instagram') return <svg {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>;
  if (id === 'facebook') return <svg {...p}><path d="M14 8.5h2V5.5h-2.4C11.6 5.5 10.5 6.8 10.5 8.7V11H8.5v3h2v5.5h3V14h2.2l.5-3h-2.7V9c0-.3.2-.5.5-.5Z" /></svg>;
  if (id === 'youtube') return <svg {...p}><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5v-5Z" /></svg>;
  return <svg {...p}><path d="M14 4v10.2a3 3 0 1 1-3-3M14 4c.3 2.2 1.8 3.7 4 4" /></svg>;
}

function Tint({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img className={className} src={`${IMG}/${src}`} alt={alt} loading="lazy" decoding="async" />;
}

/* a floating cut-out; parallax and a slow bob are added in the page effect */
function Fl({ src, w, x, y, r = 0, sp = 1, z = 1 }: { src: string; w: number; x: number; y: number; r?: number; sp?: number; z?: number }) {
  return (
    <span className="kr-fl" data-sp={sp} style={{ left: `${x}%`, top: `${y}%`, width: `${w}vw`, zIndex: z }} aria-hidden>
      <img src={`${CUT}/${src}.webp`} alt="" loading="lazy" decoding="async" style={{ rotate: `${r}deg` }} />
    </span>
  );
}

/* ───────── header, menu, drawers ───────── */
function Header({ active, count, openBag, openMenu }: { active: string; count: number; openBag: () => void; openMenu: () => void }) {
  return (
    <header className="kr-head">
      <a href="#top" className="kr-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); }}>KURO <span>Coffee Roasters</span></a>
      <nav className="kr-head-c" aria-label="Sections">
        {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-on' : ''} onClick={(e) => { e.preventDefault(); go(n.id); }}>{n.l}</a>)}
      </nav>
      <div className="kr-head-r">
        <button type="button" className="kr-bagbtn" onClick={openBag} aria-label={`Open bag, ${count} items`}>Bag <b>{count}</b></button>
        <button type="button" className="kr-burger" onClick={openMenu} aria-label="Open menu"><i /><i /></button>
      </div>
    </header>
  );
}

function Menu({ open, close }: { open: boolean; close: () => void }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, close]);
  return (
    <div className={`kr-menu ${open ? 'is-on' : ''}`} aria-hidden={!open} role="dialog" aria-label="Menu">
      <div className="kr-menu-bar"><span>KURO Coffee Roasters</span><button type="button" onClick={close} tabIndex={open ? 0 : -1}>Close</button></div>
      <nav>
        {NAV.map((n, i) => <button key={n.id} type="button" tabIndex={open ? 0 : -1} onClick={() => { close(); setTimeout(() => go(n.id), 60); }}><small>0{i + 1}</small>{n.l}</button>)}
      </nav>
      <div className="kr-menu-foot"><p>Mula Mustafe Bašeskije 21, Sarajevo</p><p>hello@kuro.example · +387 33 444 210</p></div>
    </div>
  );
}

function BagDrawer({ lines, setLines, open, setOpen }: { lines: Line[]; setLines: (l: Line[]) => void; open: boolean; setOpen: (o: boolean) => void }) {
  const sub = lines.reduce((a, l) => a + priceOf(COFFEES.find((c) => c.id === l.id)!, l.size) * l.qty, 0);
  const ship = sub === 0 || sub >= FREE_FROM ? 0 : SHIP;
  const [done, setDone] = useState(false);
  const upd = (i: number, d: number) => setLines(lines.map((l, j) => (j === i ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0));
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [open, setOpen]);
  useEffect(() => { if (open) setDone(false); }, [open]);
  return (
    <>
      <div className={`kr-scrim ${open ? 'is-on' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`kr-drawer ${open ? 'is-on' : ''}`} aria-hidden={!open} aria-label="Your bag">
        <div className="kr-d-head"><h3>Your bag</h3><button type="button" onClick={() => setOpen(false)} aria-label="Close bag" tabIndex={open ? 0 : -1}>Close</button></div>
        {done ? <p className="kr-empty">Order placed. We roast on Tuesday and Friday and ship the day after. Thank you.</p> : lines.length === 0 ? <p className="kr-empty">Nothing here yet. Pick a coffee and add a bag.</p> : (
          <ul className="kr-d-list">
            {lines.map((l, i) => {
              const c = COFFEES.find((x) => x.id === l.id)!;
              return (
                <li key={l.id + l.size}>
                  <Tint src={`${beansFor(c)}.jpg`} alt="" className="kr-d-img" />
                  <div><b>{c.name}</b><span>{c.origin} · {SIZES.find((s) => s.id === l.size)!.label} · whole bean</span>
                    <div className="kr-qty"><button type="button" onClick={() => upd(i, -1)} aria-label="Less" tabIndex={open ? 0 : -1}>−</button><em>{l.qty}</em><button type="button" onClick={() => upd(i, 1)} aria-label="More" tabIndex={open ? 0 : -1}>+</button></div></div>
                  <strong>{eur(priceOf(c, l.size) * l.qty)}</strong>
                </li>
              );
            })}
          </ul>
        )}
        <div className="kr-d-foot">
          <dl><div><dt>Subtotal</dt><dd>{eur(sub)}</dd></div><div><dt>Shipping</dt><dd>{sub === 0 ? '–' : ship === 0 ? 'Free' : eur(ship)}</dd></div><div className="t"><dt>Total</dt><dd>{eur(sub + ship)}</dd></div></dl>
          {sub > 0 && sub < FREE_FROM && <p className="kr-hint">Add {eur(FREE_FROM - sub)} for free shipping.</p>}
          <button type="button" className="kr-pill" disabled={lines.length === 0} tabIndex={open ? 0 : -1} onClick={() => { setLines([]); setDone(true); }}>Check out</button>
        </div>
      </aside>
    </>
  );
}

function SubSheet({ open, setOpen, coffeeId, setCoffeeId }: { open: boolean; setOpen: (o: boolean) => void; coffeeId: string; setCoffeeId: (id: string) => void }) {
  const [size, setSize] = useState('500');
  const [grind, setGrind] = useState('filter');
  const [freq, setFreq] = useState('b');
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const c = COFFEES.find((x) => x.id === coffeeId)!;
  const f = FREQ.find((x) => x.id === freq)!;
  const g = GRINDS.find((x) => x.id === grind)!;
  const list = priceOf(c, size);
  const per = Math.round(list * (1 - f.off) * 100) / 100;
  const ship = per >= FREE_FROM ? 0 : SHIP;
  const month = ((per + ship) * 28) / f.days;
  const valid = /^\S+@\S+\.\S+$/.test(email);
  const first = new Date(Date.now() + 3 * 864e5).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const t = open ? 0 : -1;
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [open, setOpen]);
  const chg = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setDone(false); };
  return (
    <>
      <div className={`kr-scrim ${open ? 'is-on' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`kr-drawer kr-sheet ${open ? 'is-on' : ''}`} aria-hidden={!open} aria-label="Subscription builder">
        <div className="kr-d-head"><h3>Build your subscription</h3><button type="button" onClick={() => setOpen(false)} aria-label="Close" tabIndex={t}>Close</button></div>
        <div className="kr-sheet-body">
          <fieldset><legend><span>1</span>Coffee</legend>
            <ul className="kr-opts">{COFFEES.map((x) => <li key={x.id}><button type="button" tabIndex={t} className={coffeeId === x.id ? 'is-on' : ''} onClick={() => chg(setCoffeeId)(x.id)}><b>{x.name}</b><span>{x.origin} · {ROASTS[x.roast]}</span></button></li>)}</ul></fieldset>
          <fieldset><legend><span>2</span>Grind</legend>
            <ul className="kr-chipsrow">{GRINDS.map((x) => <li key={x.id}><button type="button" tabIndex={t} title={x.hint} className={grind === x.id ? 'is-on' : ''} onClick={() => chg(setGrind)(x.id)}>{x.label}</button></li>)}</ul></fieldset>
          <fieldset><legend><span>3</span>Bag size</legend>
            <ul className="kr-chipsrow">{SIZES.map((x) => <li key={x.id}><button type="button" tabIndex={t} className={size === x.id ? 'is-on' : ''} onClick={() => chg(setSize)(x.id)}>{x.label} <small>{eur(priceOf(c, x.id))}</small></button></li>)}</ul></fieldset>
          <fieldset><legend><span>4</span>How often</legend>
            <ul className="kr-chipsrow">{FREQ.map((x) => <li key={x.id}><button type="button" tabIndex={t} className={freq === x.id ? 'is-on' : ''} onClick={() => chg(setFreq)(x.id)}>{x.label} <small>save {Math.round(x.off * 100)}%</small></button></li>)}</ul></fieldset>
        </div>
        <div className="kr-sum" aria-live="polite">
          <p className="kr-sum-t"><b>{c.name}, {SIZES.find((s) => s.id === size)!.label}</b><span>{g.label} · {f.label.toLowerCase()}</span></p>
          <dl>
            <div><dt>List price</dt><dd className="kr-strike">{eur(list)}</dd></div>
            <div><dt>Subscriber price</dt><dd>{eur(per)}</dd></div>
            <div><dt>Shipping</dt><dd>{ship === 0 ? 'Free' : eur(ship)}</dd></div>
            <div className="t"><dt>Per delivery</dt><dd>{eur(per + ship)}</dd></div>
          </dl>
          <p className="kr-sum-m">About {eur(month)} a month. First box ships {first}.</p>
          {done ? <p className="kr-ok">You are in. We sent the details to {email}.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); if (valid) setDone(true); }}>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email" tabIndex={t} />
              <button type="submit" className="kr-pill" disabled={!valid} tabIndex={t}>Start subscription</button>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}

function ScrollUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      const foot = document.querySelector('footer');
      setShow(foot ? foot.getBoundingClientRect().top < window.innerHeight : false);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const C = 2 * Math.PI * 26;
  return (
    <>
      <div className="kr-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`kr-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' })}>
        <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="none" stroke="#d6d2ca" strokeWidth="2" /><circle cx="30" cy="30" r="26" fill="none" stroke="#151311" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 30 30)" /></svg>
        <span><ArrowUp size={18} strokeWidth={1.8} /></span>
      </button>
    </>
  );
}

/* ───────── hero: five coffees, split screen ───────── */
function Hero({ idx, setIdx, add, jump }: { idx: number; setIdx: (i: number) => void; add: (id: string, size: string) => void; jump: (i: number) => void }) {
  const [added, setAdded] = useState('');
  return (
    <section id="top" className="kr-hero" aria-label="Five KURO coffees">
      <h1 className="kr-sr">KURO Coffee Roasters, Sarajevo</h1>
      <div className="kr-hero-in">
        <div className="kr-hl" style={{ backgroundColor: DRINKS[0].tint }}>
          <p className="kr-hl-tag">KURO <span>Roasters</span></p>
          <div className="kr-props" aria-hidden>
            {HERO_PROPS.map((p) => <img key={p.src} className="kr-prop" data-p={p.src} src={`${CUT}/${p.src}.webp`} alt="" style={{ width: `${p.w}%`, left: `${p.pos[0][0]}%`, top: `${p.pos[0][1]}%` }} />)}
          </div>
          <div className="kr-cupbox">
            {DRINKS.map((d, i) => <img key={d.id} className="kr-cup" src={`${CUT}/${d.cup}.webp`} alt={i === idx ? `${d.name}, seen from above` : ''} aria-hidden={i !== idx} style={{ ['--cs' as string]: d.scale, opacity: i === 0 ? 1 : 0 }} />)}
          </div>
          <p className="kr-hl-credit" aria-hidden>43.8563° N, 18.4131° E</p>
        </div>
        <div className="kr-dots" role="tablist" aria-label="Coffees">
          {DRINKS.map((d, i) => <button key={d.id} type="button" role="tab" aria-selected={i === idx} aria-label={d.name} className={i === idx ? 'is-on' : ''} style={{ background: d.dot }} onClick={() => { setIdx(i); jump(i); }} />)}
        </div>
        <div className="kr-hr">
          <div className="kr-tx-stack">
            {DRINKS.map((d, i) => {
              const c = COFFEES.find((x) => x.id === d.coffee)!;
              return (
                <div key={d.id} className={`kr-tx ${i === idx ? 'is-cur' : ''}`} aria-hidden={i !== idx}>
                  <p className="kr-no"><b>0{i + 1}</b> / 0{DRINKS.length}</p>
                  <h2 className="kr-name">{d.name}</h2>
                  <p className="kr-txt">{d.text}</p>
                  <p className="kr-brewed">Brewed with {c.name}, {c.origin}. {ROASTS[c.roast]} roast.</p>
                  <p className="kr-price"><span>On the bar {eur(d.bar)}</span><span>250 g bag {eur(priceOf(c, '250'))}</span></p>
                  <button type="button" className="kr-tan" tabIndex={i === idx ? 0 : -1} onClick={() => { add(c.id, '250'); setAdded(d.id); setTimeout(() => setAdded(''), 1500); }}>{added === d.id ? 'Added' : 'Add to bag'}</button>
                </div>
              );
            })}
          </div>
          <button type="button" className="kr-down" onClick={() => go('process')} aria-label="Scroll to process"><span>Scroll</span><i /></button>
        </div>
      </div>
    </section>
  );
}

/* ───────── sliding words ───────── */
const WORDS = [
  { w: 'Roast →', k: '01', t: 'Roast', img: 'roast-man.jpg', p: 'Tuesday and Friday, on a Probat from 1974, 12 kg at a time. We drop the beans by colour, smell and sound, not by a timer.' },
  { w: 'Rest →', k: '02', t: 'Rest', img: 'beans-mid.jpg', p: 'The beans degas for four to six days, then go into the bag. Every bag carries its roast date and nothing ships after 21 days.' },
  { w: 'Grind →', k: '03', t: 'Grind', img: 'beans-dark.jpg', p: 'Whole bean, or ground for your brewer the day we pack it: espresso, moka and džezva, filter or French press.' },
  { w: 'Brew', k: '04', t: 'Brew', img: 'brew-v60.jpg', p: 'Ratios, temperatures and timings for four methods are in the guides below. Start at 1 : 16 and adjust by taste.' },
];

function Words() {
  return (
    <section id="process" className="kr-val">
      <div className="kr-val-head"><SecHead no="01" label="Process" /></div>
      <div className="kr-val-stage">
        {WORDS.map((w) => (
          <div key={w.k} className="kr-vitem">
            <div className="kr-vrow" aria-label={w.t}><span aria-hidden>{w.w}</span></div>
            <figure className="kr-vfig"><Tint src={w.img} alt={`${w.t}: ${w.p.slice(0, 40)}`} /></figure>
            <div className="kr-vtxt"><small>{w.k} / 04</small><h3>{w.t}</h3><p>{w.p}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── shop ───────── */
function Shop({ add, openSub }: { add: (id: string, size: string) => void; openSub: (id: string) => void }) {
  const [roasts, setRoasts] = useState<number[]>([]);
  const [tastes, setTastes] = useState<Taste[]>([]);
  const [proc, setProc] = useState('All');
  const [sort, setSort] = useState('roast');
  const [all, setAll] = useState(false);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [added, setAdded] = useState('');
  const list = useMemo(() => {
    const l = COFFEES.filter((c) => (roasts.length === 0 || roasts.includes(c.roast)) && (tastes.length === 0 || tastes.some((t) => c.tastes.includes(t))) && (proc === 'All' || c.process === proc));
    return [...l].sort((a, b) => (sort === 'price' ? a.price - b.price : sort === 'name' ? a.name.localeCompare(b.name) : a.roast - b.roast));
  }, [roasts, tastes, proc, sort]);
  const tog = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const reset = () => { setRoasts([]); setTastes([]); setProc('All'); };
  const dirty = roasts.length + tastes.length > 0 || proc !== 'All';
  const shown = all ? list : list.slice(0, 4);
  return (
    <section id="coffees" className="kr-sec">
      <SecHead no="02" label="Coffees" />
      <div className="kr-shop-top" data-rv>
        <h2 className="kr-h2">Eight coffees,<br />roasted this week.</h2>
        <div className="kr-filters">
          <div className="kr-f">
            <p className="kr-lab">Roast</p>
            <ul role="group" aria-label="Roast level" className="kr-chips">
              {ROASTS.map((r, i) => <li key={r}><button type="button" aria-pressed={roasts.includes(i)} className={roasts.includes(i) ? 'is-on' : ''} onClick={() => setRoasts(tog(roasts, i))}><i style={{ background: ROAST_COLOR[i] }} />{r}</button></li>)}
            </ul>
          </div>
          <div className="kr-f">
            <p className="kr-lab">Taste</p>
            <ul role="group" aria-label="Taste" className="kr-chips">
              {TASTES.map((t) => <li key={t}><button type="button" aria-pressed={tastes.includes(t)} className={tastes.includes(t) ? 'is-on' : ''} onClick={() => setTastes(tog(tastes, t))}>{t}</button></li>)}
            </ul>
          </div>
          <div className="kr-f kr-f-sel">
            <label><span className="kr-lab">Process</span><select value={proc} onChange={(e) => setProc(e.target.value)}><option>All</option><option>Washed</option><option>Natural</option><option>Honey</option></select></label>
            <label><span className="kr-lab">Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="roast">Light to dark</option><option value="price">Price</option><option value="name">Name</option></select></label>
          </div>
        </div>
      </div>
      <div className="kr-count"><p>{list.length} of {COFFEES.length} coffees</p>{dirty && <button type="button" onClick={reset}>Clear filters</button>}</div>
      {list.length === 0 ? <p className="kr-none">No coffee matches those filters. <button type="button" onClick={reset}>Clear filters</button></p> : (
        <ul className="kr-grid">
          {shown.map((c) => {
            const size = sizes[c.id] ?? '250';
            const key = c.id + size;
            const n = COFFEES.indexOf(c);
            return (
              <li key={c.id} className="kr-card">
                <div className="kr-card-img">
                  <img src={`${IMG}/${beansFor(c)}.jpg`} alt={`${c.name} beans, ${ROASTS[c.roast].toLowerCase()} roast`} loading="lazy" style={{ objectPosition: `${(n * 37) % 100}% ${(n * 53) % 100}%`, transform: `scale(${1.3 + (n % 3) * 0.2})` }} />
                  <i className="kr-dotr" style={{ background: ROAST_COLOR[c.roast] }} aria-hidden />
                  {c.tag && <em>{c.tag}</em>}
                </div>
                <div className="kr-card-h"><h3>{c.name}</h3><strong>{eur(priceOf(c, size))}</strong></div>
                <p className="kr-card-o">{c.origin} · {c.process} · {c.alt}</p>
                <p className="kr-card-n">{c.notes}</p>
                <div className="kr-card-f">
                  <div className="kr-seg" role="group" aria-label="Bag size">{SIZES.map((s) => <button key={s.id} type="button" className={size === s.id ? 'is-on' : ''} onClick={() => setSizes({ ...sizes, [c.id]: s.id })}>{s.label}</button>)}</div>
                  <button type="button" className="kr-pill kr-pill-sm" onClick={() => { add(c.id, size); setAdded(key); setTimeout(() => setAdded(''), 1400); }}>{added === key ? 'Added' : 'Add to bag'}</button>
                </div>
                <button type="button" className="kr-link" onClick={() => openSub(c.id)}>Subscribe to this coffee →</button>
              </li>
            );
          })}
        </ul>
      )}
      {list.length > 4 && <div className="kr-more"><button type="button" className="kr-pill" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `All coffees (${list.length})`}</button></div>}
    </section>
  );
}

/* ───────── on our bar ───────── */
function Bar() {
  const [tab, setTab] = useState<(typeof BAR_TABS)[number]>('Espresso');
  const ref = useRef<HTMLUListElement>(null);
  const prev = useRef(tab);
  useEffect(() => {
    if (prev.current === tab) return;
    prev.current = tab;
    if (calm() || !ref.current) return;
    gsap.fromTo(ref.current.children, { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1 });
  }, [tab]);
  return (
    <section id="bar" className="kr-sec kr-bar">
      <Fl src="leaf-green" w={14} x={-3} y={58} r={20} sp={0.7} />
      <Fl src="bean-3" w={5} x={86} y={30} r={80} sp={1.4} />
      <Fl src="cinnamon-b" w={18} x={86} y={72} r={-10} sp={0.9} />
      <Fl src="bean-7" w={4.6} x={8} y={14} r={20} sp={1.2} />
      <SecHead no="03" label="On our bar" />
      <div className="kr-bar-top" data-rv>
        <h2 className="kr-h2 kr-center">What we pour<br />at the counter.</h2>
        <div className="kr-tabs" role="tablist" aria-label="Menu">
          {BAR_TABS.map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : ''} onClick={() => setTab(t)}>{t}</button>)}
        </div>
      </div>
      <ul className="kr-cups3" ref={ref}>
        {BAR[tab].map((b, i) => (
          <li key={tab + b.name} className={`kr-bc kr-bc-${i}`}>
            <img src={`${CUT}/${b.cup}.webp`} alt={`${b.name}, seen from above`} loading="lazy" />
            <h3>{b.name}</h3>
            <p>{b.note}</p>
            <strong>{eur(b.price)}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── subscription CTA ───────── */
function SubBand({ open }: { open: () => void }) {
  return (
    <section id="subscribe" className="kr-sec kr-subband">
      <SecHead no="04" label="Subscribe" />
      <div className="kr-subband-in">
        <div className="kr-subband-l" data-rv>
          <h2 className="kr-h2">Fresh coffee<br />on repeat.</h2>
          <p className="kr-p">Roasted the week it ships, 10 to 15% off every bag, skip or cancel any time from one email. Pick a coffee, a grind and a rhythm, and watch the price change as you go.</p>
          <ul className="kr-perks"><li>Weekly, every 2 or every 4 weeks</li><li>Free shipping from {eur(FREE_FROM)}</li><li>Change the coffee whenever you like</li></ul>
          <button type="button" className="kr-pill" onClick={open}>Build your subscription</button>
        </div>
        <div className="kr-subband-r" aria-hidden>
          <img className="kr-sb-cup" src={`${CUT}/cup-espresso.webp`} alt="" loading="lazy" />
          <Fl src="bean-0" w={6} x={6} y={20} r={30} sp={1.3} />
          <Fl src="bean-4" w={4.6} x={80} y={72} r={140} sp={0.8} />
          <Fl src="cinnamon-a" w={16} x={66} y={4} r={-25} sp={1} />
          <Fl src="ground" w={9} x={2} y={74} sp={0.6} />
        </div>
      </div>
    </section>
  );
}

/* ───────── cafés: circle list ───────── */
const CAFE_IMG: Record<string, string> = { rostery: 'roast-man.jpg', marijin: 'cafe-window.jpg', mostar: 'mostar.jpg' };
function Cafes() {
  const [act, setAct] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [today, setToday] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const circ = useRef<HTMLDivElement>(null);
  useEffect(() => { const d = new Date(); setToday((d.getDay() + 6) % 7); setNow(d.getHours() * 60 + d.getMinutes()); }, []);
  const isOpen = (h: string) => { if (today === null || now === null) return null; const m = h.match(/(\d\d):(\d\d)–(\d\d):(\d\d)/); if (!m) return false; return now >= +m[1] * 60 + +m[2] && now < +m[3] * 60 + +m[4]; };
  const place = useCallback((i: number) => {
    const li = listRef.current?.children[i] as HTMLElement | undefined; const c = circ.current;
    if (!li || !c) return;
    const y = li.offsetTop + li.offsetHeight / 2 - c.offsetHeight / 2;
    if (calm()) gsap.set(c, { y }); else gsap.to(c, { y, duration: 0.7, ease: 'power3.out', overwrite: true });
  }, []);
  useEffect(() => { place(act); }, [act, openId, place]);
  useEffect(() => { const r = () => place(act); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, [act, place]);
  return (
    <section id="cafes" className="kr-sec">
      <SecHead no="05" label="Cafés" />
      <h2 className="kr-h2" data-rv>Three counters,<br />one roast.</h2>
      <div className="kr-wlist" data-rv>
        <ul ref={listRef}>
          {CAFES.map((c, i) => {
            const o = today === null ? null : isOpen(c.hours[today]);
            const open = openId === c.id;
            return (
              <li key={c.id} className={`kr-wrow-li ${act === i ? 'is-on' : ''} ${open ? 'is-open' : ''}`} onMouseEnter={() => setAct(i)}>
                <button type="button" className="kr-wrow" aria-expanded={open} onFocus={() => setAct(i)} onClick={() => { setAct(i); setOpenId(open ? null : c.id); }}>
                  <span className="kr-wrow-no">0{i + 1}</span>
                  <span className="kr-wrow-nm">{c.name}</span>
                  <span className="kr-wrow-pl">{c.area.split(',')[0]}</span>
                  <span className="kr-wrow-ky">{today === null ? c.hours[0] : c.hours[today]}{o !== null && <em className={o ? 'kr-open' : 'kr-closed'}>{o ? 'Open now' : 'Closed now'}</em>}</span>
                </button>
                <div className="kr-wdet" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
                  <div className="kr-wdet-in">
                    <div className="kr-wdet-t">
                      <img className="kr-wdet-img" src={`${IMG}/${CAFE_IMG[c.id]}`} alt={c.name} loading="lazy" />
                      <p>{c.note}</p>
                      <p className="kr-wdet-a">{c.area}<br />{c.phone}</p>
                    </div>
                    <dl className="kr-hours">{DAY_NAMES.map((d, j) => <div key={d} className={today === j ? 'is-today' : ''}><dt>{d.slice(0, 3)}</dt><dd>{c.hours[j]}</dd></div>)}</dl>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="kr-circle" ref={circ} aria-hidden>
          {CAFES.map((c, i) => <img key={c.id} className={act === i ? 'is-on' : ''} src={`${IMG}/${CAFE_IMG[c.id]}`} alt="" loading="lazy" />)}
        </div>
      </div>
    </section>
  );
}

/* ───────── brew guides ───────── */
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const GUIDE_IMG: Record<string, string> = { v60: 'brew-v60.jpg', moka: 'brew-moka.jpg', press: 'brew-press.jpg', dzezva: 'brew-dzezva.jpg' };
function GuideBody({ id }: { id: string }) {
  const g = GUIDES.find((x) => x.id === id)!;
  const [cups, setCups] = useState(2);
  const [secs, setSecs] = useState(0);
  const [run, setRun] = useState(false);
  const water = cups * (id === 'dzezva' ? 70 : id === 'moka' ? 60 : 250);
  const coffee = Math.round((water / g.ratio) * 10) / 10;
  useEffect(() => { if (!run) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [run]);
  return (
    <div className="kr-gb">
      <ol className="kr-gsteps">{g.steps.map((s, i) => <li key={i}><span>{i + 1}</span>{s}</li>)}</ol>
      <div className="kr-calc">
        <p className="kr-lab">Recipe for</p>
        <div className="kr-cups"><button type="button" onClick={() => setCups(Math.max(1, cups - 1))} aria-label="Fewer cups">−</button><b>{cups} {cups === 1 ? 'cup' : 'cups'}</b><button type="button" onClick={() => setCups(Math.min(8, cups + 1))} aria-label="More cups">+</button></div>
        <dl>
          <div><dt>Coffee</dt><dd>{coffee} g</dd></div><div><dt>Water</dt><dd>{water} ml</dd></div><div><dt>Ratio</dt><dd>1 : {g.ratio}</dd></div>
          <div><dt>Temperature</dt><dd>{g.temp}</dd></div><div><dt>Grind</dt><dd>{g.grind}</dd></div><div><dt>Total time</dt><dd>{fmt(g.time)}</dd></div>
        </dl>
        <div className="kr-timer">
          <b className={secs >= g.time ? 'is-done' : ''}>{fmt(secs)}</b>
          <button type="button" className="kr-pill kr-pill-sm" onClick={() => setRun(!run)}>{run ? 'Pause' : secs > 0 ? 'Resume' : 'Start timer'}</button>
          <button type="button" className="kr-pill kr-pill-sm kr-pill-quiet" onClick={() => { setRun(false); setSecs(0); }}>Reset</button>
        </div>
        <div className="kr-bar-p"><i style={{ width: `${Math.min(100, (secs / g.time) * 100)}%` }} /></div>
      </div>
    </div>
  );
}
function Brew() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="brew" className="kr-sec">
      <SecHead no="06" label="Brew guides" />
      <h2 className="kr-h2" data-rv>Four ways to<br />brew it well.</h2>
      <ul className="kr-guides" data-rv>
        {GUIDES.map((g, i) => {
          const o = open === g.id;
          return (
            <li key={g.id} className={`kr-guide ${o ? 'is-open' : ''}`}>
              <button type="button" className="kr-guide-b" aria-expanded={o} onClick={() => setOpen(o ? null : g.id)}>
                <span className="kr-wrow-no">0{i + 1}</span>
                <img src={`${IMG}/${GUIDE_IMG[g.id]}`} alt="" loading="lazy" />
                <span className="kr-guide-n">{g.name}</span>
                <span className="kr-guide-d">{g.blurb}</span>
                <span className="kr-guide-m">1 : {g.ratio} · {fmt(g.time)}</span>
                <span className="kr-plus" aria-hidden />
              </button>
              <div className="kr-wdet" style={{ gridTemplateRows: o ? '1fr' : '0fr' }}><div className="kr-wdet-in">{o && <GuideBody id={g.id} />}</div></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────── testimonial ───────── */
function Testimonial() {
  const [q, setQ] = useState(0);
  const cur = QUOTES[q];
  return (
    <section className="kr-sec kr-testi" aria-label="What customers say">
      <Fl src="cinnamon-a" w={18} x={46} y={-4} r={30} sp={0.8} />
      <Fl src="bean-2" w={5} x={92} y={66} r={50} sp={1.4} />
      <Fl src="leaf-fern" w={11} x={86} y={22} r={10} sp={0.7} />
      <Fl src="bean-9" w={4.4} x={44} y={88} r={180} sp={1.2} />
      <SecHead no="07" label="Said at the counter" />
      <div className="kr-testi-in">
        <img className="kr-testi-cup" src={`${CUT}/cup-big.webp`} alt="A cup of KURO coffee from above" loading="lazy" />
        <div className="kr-testi-r" data-rv>
          <h2 className="kr-h2">Let’s see what<br />others say.</h2>
          <blockquote key={q}><p>“{cur.text}”</p><cite>{cur.who}, {cur.role}</cite></blockquote>
          <div className="kr-avs" role="tablist" aria-label="Customers">
            {QUOTES.map((x, i) => <button key={x.who} type="button" role="tab" aria-selected={i === q} aria-label={x.who} className={i === q ? 'is-on' : ''} onClick={() => setQ(i)}><img src={`${IMG}/${x.av}.jpg`} alt="" loading="lazy" /></button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <section id="faq" className="kr-sec">
      <SecHead no="08" label="Questions" />
      <div className="kr-faq">
        <h2 className="kr-h2" data-rv>Good to know.</h2>
        <ul data-rv>
          {FAQ.map(([q, a], i) => (
            <li key={q} className={o === i ? 'is-open' : ''}>
              <button type="button" aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}><span>{q}</span><i className="kr-plus" aria-hidden /></button>
              <div className="kr-wdet" style={{ gridTemplateRows: o === i ? '1fr' : '0fr' }}><div className="kr-wdet-in"><p>{a}</p></div></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── hook bands ───────── */
function Bands() {
  return (
    <>
      <section className="kr-band" aria-label="Roasted this week">
        <img className="kr-band-img" src={`${IMG}/roast-tray.jpg`} alt="Freshly roasted beans in the cooling tray" loading="lazy" />
        <div className="kr-band-in">
          <small>Roasted Tuesday and Friday</small>
          <h2>This week’s roast,<br />not last year’s.</h2>
          <button type="button" className="kr-pill kr-pill-white" onClick={() => go('coffees')}>Shop coffees</button>
        </div>
      </section>
      <section className="kr-band2" aria-label="Public cupping">
        <div className="kr-band2-l" data-rv>
          <small>Every Saturday, 10:00</small>
          <h2>Come and taste<br />eight coffees.</h2>
          <p>Free public cupping at the roastery. No booking, no need to know anything. Bring a friend and a question.</p>
          <button type="button" className="kr-pill" onClick={() => go('cafes')}>Find a café</button>
        </div>
        <div className="kr-band2-r"><img src={`${IMG}/cafe-warm.jpg`} alt="A warm window table in a Sarajevo café" loading="lazy" /></div>
      </section>
    </>
  );
}

/* ───────── newsletter ───────── */
function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const valid = /^\S+@\S+\.\S+$/.test(email);
  const sub = (e: FormEvent) => { e.preventDefault(); if (valid) setDone(true); };
  return (
    <section className="kr-news" aria-label="Newsletter">
      <Fl src="bean-0" w={6.4} x={8} y={14} r={30} sp={1.5} />
      <Fl src="bean-3" w={5.4} x={20} y={74} r={120} sp={1} />
      <Fl src="leaf-green" w={15} x={-3} y={44} r={-20} sp={0.7} />
      <Fl src="cinnamon-b" w={16} x={74} y={6} r={20} sp={1.1} />
      <Fl src="bean-4" w={5} x={90} y={58} r={60} sp={1.6} />
      <Fl src="leaf-green" w={13} x={84} y={66} r={140} sp={0.6} />
      <Fl src="beans-scatter" w={11} x={44} y={74} r={0} sp={0.5} />
      <Fl src="bean-8" w={4.4} x={62} y={12} r={200} sp={1.3} />
      <Fl src="ground" w={9} x={30} y={-2} r={0} sp={0.8} />
      <div className="kr-news-in" data-rv>
        <h2 className="kr-h2 kr-center">Roast dates and recipes,<br />once a fortnight.</h2>
        <p className="kr-p kr-center">New coffees the day they are roasted, one brew recipe, and the Saturday cupping menu. Nothing else.</p>
        {done ? <p className="kr-ok kr-center">You are on the list. See you in two weeks.</p> : (
          <form onSubmit={sub} className="kr-nform">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email address" />
            <button type="submit" className="kr-pill" disabled={!valid}>Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ───────── footer ───────── */
function Foot() {
  const sh = (h: string[]) => `Mon to Fri ${h[0]} · Sat ${h[5]} · Sun ${h[6]}`;
  return (
    <footer className="kr-foot">
      <div className="kr-foot-grid">
        <div className="kr-foot-brand">
          <p className="kr-foot-logo">KURO <span>Coffee Roasters</span></p>
          <p>Small-batch roastery in Sarajevo. Roasting Tuesday and Friday on a Probat from 1974.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>{[['Coffees', 'coffees'], ['On our bar', 'bar'], ['Subscribe', 'subscribe'], ['Brew guides', 'brew']].map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>{l}</a></li>)}</ul>
        </div>
        <div>
          <h4>Cafés</h4>
          <ul className="kr-foot-cafes">{CAFES.map((c) => <li key={c.id}><b>{c.name}</b><span>{c.area}</span><span>{c.phone}</span></li>)}</ul>
        </div>
        <div>
          <h4>Hours</h4>
          <ul className="kr-foot-cafes">{CAFES.map((c) => <li key={c.id}><b>{c.name.split(',')[0]}</b><span>{sh(c.hours)}</span></li>)}</ul>
        </div>
        <div>
          <h4>Follow</h4>
          <ul className="kr-socials">{['instagram', 'facebook', 'youtube', 'tiktok'].map((s) => <li key={s}><a href="#top" aria-label={s} onClick={(e) => e.preventDefault()}><Social id={s} /></a></li>)}</ul>
          <p className="kr-foot-m">hello@kuro.example</p>
        </div>
      </div>
      <div className="kr-legal">
        <p>© 2026 KURO Coffee Roasters d.o.o., Sarajevo</p>
        <p><a href="#top" onClick={(e) => e.preventDefault()}>Privacy</a><a href="#top" onClick={(e) => e.preventDefault()}>Terms</a><a href="#top" onClick={(e) => e.preventDefault()}>Cookies</a><span>Site by pastetaste</span></p>
      </div>
    </footer>
  );
}

/* ───────── page ───────── */
export function Kuro() {
  const root = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [bag, setBag] = useState(false);
  const [menu, setMenu] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [subId, setSubId] = useState('antigua');
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState('');
  const flat = useRef<((i: number, instant?: boolean) => void) | null>(null);
  const jumpRef = useRef<(i: number) => void>(() => {});
  const add = useCallback((id: string, size: string) => {
    setLines((ls) => { const i = ls.findIndex((l) => l.id === id && l.size === size); return i >= 0 ? ls.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, size, qty: 1 }]; });
    setBag(true);
  }, []);
  const openSub = useCallback((id?: string) => { if (id) setSubId(id); setSubOpen(true); }, []);
  const closeMenu = useCallback(() => setMenu(false), []);
  const count = lines.reduce((a, l) => a + l.qty, 0);

  // hero: in flat mode (mobile, reduced motion) the poses follow idx
  useEffect(() => { flat.current?.(idx); }, [idx]);

  useEffect(() => {
    const el = root.current; if (!el) return;
    const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s, el);
    const mm = gsap.matchMedia();
    const N = DRINKS.length;
    const cups = q<HTMLImageElement>('.kr-cup');
    const props = q<HTMLImageElement>('.kr-prop');
    const hl = el.querySelector('.kr-hl') as HTMLElement;
    const vw = () => window.innerWidth;

    const cupPose = (i: number, cur: number) => (i < cur ? { yPercent: -135, rotation: -55, autoAlpha: 0, scale: 0.9 } : i > cur ? { yPercent: 135, rotation: 55, autoAlpha: 0, scale: 0.9 } : { yPercent: 0, rotation: 0, autoAlpha: 1, scale: 1 });
    const propSet = (i: number) => props.map((p) => { const d = HERO_PROPS.find((h) => h.src === p.dataset.p)!; return { p, v: { left: `${d.pos[i][0]}%`, top: `${d.pos[i][1]}%`, rotation: d.pos[i][2] } }; });
    cups.forEach((c, i) => gsap.set(c, cupPose(i, 0)));
    props.forEach((p) => gsap.set(p, { xPercent: -50, yPercent: -50 }));
    propSet(0).forEach(({ p, v }) => gsap.set(p, v));

    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)' }, (c) => {
      const { motion, wide } = c.conditions as { motion: boolean; wide: boolean };
      const pin = motion && wide;
      if (motion) el.classList.add('is-anim');
      if (pin) el.classList.add('is-pin');

      /* hero */
      if (pin) {
        const dist = () => window.innerHeight * 0.85 * (N - 1);
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        for (let i = 0; i < N - 1; i++) {
          tl.to(cups[i], { yPercent: -135, rotation: -55, scale: 0.9, autoAlpha: 0, duration: 1, ease: 'power2.inOut' }, i);
          tl.fromTo(cups[i + 1], { yPercent: 135, rotation: 55, scale: 0.9, autoAlpha: 0 }, { yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1, ease: 'power2.inOut' }, i);
          tl.to(hl, { backgroundColor: DRINKS[i + 1].tint, duration: 1 }, i);
          propSet(i + 1).forEach(({ p, v }) => tl.to(p, { ...v, duration: 1, ease: 'power1.inOut' }, i));
        }
        ScrollTrigger.create({
          animation: tl, trigger: '.kr-hero', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.5, anticipatePin: 1, id: 'kr-hero',
          snap: { snapTo: 1 / (N - 1), directional: false, inertia: false, duration: { min: 0.2, max: 0.55 }, ease: 'power2.inOut', delay: 0.05 },
          onUpdate: (s) => setIdx(Math.round(s.progress * (N - 1))),
        });
        jumpRef.current = (i: number) => {
          const st = ScrollTrigger.getById('kr-hero'); if (!st) return;
          window.scrollTo({ top: st.start + (i / (N - 1)) * (st.end - st.start), behavior: 'auto' });
        };
      } else {
        const dur = motion ? 1.1 : 0;
        flat.current = (i, instant) => {
          const d = instant ? 0 : dur;
          cups.forEach((cp, j) => gsap.to(cp, { ...cupPose(j, i), duration: d, ease: 'power3.inOut', overwrite: true }));
          gsap.to(hl, { backgroundColor: DRINKS[i].tint, duration: d, ease: 'none', overwrite: true });
          propSet(i).forEach(({ p, v }) => gsap.to(p, { ...v, duration: d ? d * 1.1 : 0, ease: 'power2.inOut', overwrite: true }));
        };
        jumpRef.current = () => {};
      }

      if (!motion) return;

      /* entry */
      gsap.from('.kr-hl-tag, .kr-down', { autoAlpha: 0, duration: 1, delay: 0.3 });

      /* reveals */
      q('[data-rv]').forEach((n) => gsap.from(n, { autoAlpha: 0, y: 28, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%', once: true } }));

      /* process: sliding words while the picture wipes to the next */
      if (wide) {
        const items = q('.kr-vitem');
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.kr-val', start: 'top top', end: '+=300%', pin: true, scrub: 0.6, anticipatePin: 1 } });
        items.forEach((it, i) => {
          const r = it.querySelector('.kr-vrow') as HTMLElement; const fig = it.querySelector('.kr-vfig') as HTMLElement; const tx = it.querySelector('.kr-vtxt') as HTMLElement;
          if (i > 0) { gsap.set(fig, { clipPath: 'inset(100% 0 0 0)' }); gsap.set(tx, { autoAlpha: 0, y: 24 }); }
          tl.fromTo(r, { x: () => (i === 0 ? vw() * 0.06 : vw()) }, { x: () => -r.scrollWidth, ease: 'none', duration: 1 }, i);
          if (i > 0) {
            tl.to(items[i - 1].querySelector('.kr-vtxt'), { autoAlpha: 0, y: -16, duration: 0.08, ease: 'none' }, i - 0.12);
            tl.to(fig, { clipPath: 'inset(0% 0 0 0)', duration: 0.12, ease: 'power2.inOut' }, i - 0.08);
            tl.to(tx, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'none' }, i + 0.02);
          }
        });
        tl.to({}, { duration: 0.01 });
      } else {
        q('.kr-vitem').forEach((it) => gsap.fromTo(it.querySelector('.kr-vrow'), { x: vw() * 0.2 }, { x: -vw() * 0.2, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: true } }));
      }

      /* shop cards and bar cups rise */
      q('.kr-bc').forEach((n, i) => gsap.from(n, { y: 90 + i * 20, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.kr-cups3', start: 'top 85%', once: true } }));
      q('.kr-card').forEach((n, i) => gsap.from(n, { y: 40, autoAlpha: 0, duration: 0.8, delay: (i % 4) * 0.07, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 94%', once: true } }));

      /* big cup + subscription cup move */
      gsap.fromTo('.kr-testi-cup', { xPercent: -14, rotation: -25 }, { xPercent: 4, rotation: 18, ease: 'none', scrollTrigger: { trigger: '.kr-testi', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.kr-sb-cup', { rotation: -30, yPercent: 8 }, { rotation: 25, yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.kr-subband', start: 'top bottom', end: 'bottom top', scrub: true } });

      /* floating pieces: parallax with scroll plus a slow bob */
      q('.kr-fl').forEach((f, i) => {
        const sp = parseFloat(f.dataset.sp || '1');
        const host = (f.closest('section') as HTMLElement) || f;
        gsap.fromTo(f, { y: 90 * sp }, { y: -110 * sp, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
        const im = f.querySelector('img');
        if (im) gsap.to(im, { y: 10 + (i % 3) * 4, x: (i % 2 ? -6 : 6), duration: 3 + (i % 4) * 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });

      /* hook band parallax */
      q('.kr-band-img').forEach((b) => gsap.fromTo(b, { yPercent: -10, scale: 1.12 }, { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      gsap.fromTo('.kr-band2-r img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.kr-band2', start: 'top bottom', end: 'bottom 40%', scrub: true } });
    });

    // active section in the header (always on)
    const navST = NAV.map((n) => ScrollTrigger.create({ trigger: `#${n.id}`, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) setActive(n.id); } }));
    const heroST = ScrollTrigger.create({ trigger: '#top', start: 'top top', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) setActive(''); } });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(t); window.removeEventListener('load', onLoad); navST.forEach((s) => s.kill()); heroST.kill(); mm.revert(); el.classList.remove('is-anim', 'is-pin'); flat.current = null; };
  }, []);

  return (
    <div className="kr" ref={root}>
      <ScrollUI />
      <Header active={active} count={count} openBag={() => setBag(true)} openMenu={() => setMenu(true)} />
      <Menu open={menu} close={closeMenu} />
      <BagDrawer lines={lines} setLines={setLines} open={bag} setOpen={setBag} />
      <SubSheet open={subOpen} setOpen={setSubOpen} coffeeId={subId} setCoffeeId={setSubId} />
      <main>
        <Hero idx={idx} setIdx={setIdx} add={add} jump={(i) => jumpRef.current(i)} />
        <Words />
        <Shop add={add} openSub={(id) => openSub(id)} />
        <Bar />
        <SubBand open={() => openSub()} />
        <Cafes />
        <Brew />
        <Testimonial />
        <Faq />
        <Bands />
        <Newsletter />
      </main>
      <Foot />
    </div>
  );
}
```

### `src/tokens.ts`

```ts
import raw from '@pastetaste/kuro/tokens.json';
import { compile } from '@pastetaste/dtcg';

/**
 * KURO's design tokens, compiled from tokens.json at build time. Edit tokens.json to re-brand.
 * The page applies `cssVars` as an inline style on its root element; .kr in the CSS reads them
 * with the original value as fallback, so nothing changes if a token is deleted.
 */
const compiled = compile(raw as Record<string, unknown>, 'kr');

/** CSS custom properties (--kr-color-…, --kr-font-…), applied on the page root. */
export const cssVars = compiled.cssVars;
```


---

# Part 2 · Calm variant (Möbius specimen), only when asked

Use this only when the person asks for a calmer, simpler or lighter version of Kuro. It is the original reworked for Möbius rules (4-pt grid, less motion); section 11 lists what it drops.


## Kuro taste — the product as an exhibit on warm paper (v1.0)

The site feels like a quiet specimen cabinet. Warm off-white paper, one very thin grotesk for big words, small mono labels like a museum card (number, origin, weight, date). The product is cut out, lit softly and sits on the page like an object. Almost nothing else moves.

**Fits:** coffee roasters, bakeries, wine and spirits shops, tea and chocolate makers, ceramics, candles, small-batch food  ·  **Also works for:** a flower shop with weekly stems, a bike or watch workshop with 4–8 models, a vinyl or book shop with a changing shelf  ·  **Not for:** services without an object (consultants, clinics), nightlife, anything that needs dark or loud, products that look the same as each other.

PasteTaste calls this template "kinetic". For Möbius it is built as **specimen**: the original's energy came from pinned scroll scenes and floating props on every section. Specimen keeps the object and the labels and drops the circus. The exhibit idea is already in the template (cut-out cup, number + name + spec line), so it is the closer match.

## 0. How this taste works with web-design
- Keeps from web-design: 0 (ask first), 1 (five decisions), 3 (anatomy), 3b base (nav, footer, basics, shape rules), 6 (imagery), 7b (grid + 4-pt spacing), 8 (motion rules + reduced motion), 9 (copy), 10 (never ship), 11 (check + ui-check).
- Replaces: 2 (direction = specimen), 4 (type = this taste's fonts), 5 (colour = this taste's palette). Armin, 11 Dec 2026: a picked taste brings its own fonts and colours; without a picked taste everything stays Möbius.
- Fonts load only from this taste's `fonts/fonts.css` copied into the site. Never Google Fonts or any CDN.
- Purple (`--m-accent`) is not used on a Kuro site. The one warm accent is tan (section 4).

## 1. The idea and the signature moment
**Idea:** the page is a cabinet; each version of the product takes its turn in the light.

**Signature moment, the exhibit hero (one per page).** A split screen. Left half: a panel tinted in the colour of the current product, with the cut-out product large in the middle. Right half: paper, with a mono number (`03 / 05`), the name in huge thin type, one description line, a mono spec line (for coffee: "Brewed: espresso, filter"), two or three prices, one Add button. A vertical row of five round colour dots sits on the seam between the halves. Choosing a dot (click, arrow keys, or scrolling the pinned hero) turns the product out and the next one in, the panel tint crossfades, and the right text swaps. See 8.1.

## 2. Page anatomy (in this order)
| # | Section | What it does | Taste detail |
|---|---|---|---|
| 1 | Header | wordmark, section links, bag count, burger | 56 px bar on paper; wordmark spaced out (+0.22em) with a mono tagline; active link has a 1 px ink underline; 2 px reading-progress line on top |
| 2 | Exhibit hero | shows the 3–5 main products one by one | section 8.1; each product has a number, a name, a spec line, prices |
| 3 | Process chapters | the 3–4 steps of how it is made (Roast, Rest, Grind, Brew) | one huge word per chapter, cropped by the right edge, mono number `01 /`, a short paragraph, one photo in a tall frame; no pinning (8.3) |
| 4 | The range | filterable grid of all products | filter chips, two selects, sort; cards with square photo, name, price, origin, one tasting line, size switch, Add and "Subscribe" link; a "Show all" toggle |
| 5 | The counter / menu | tabs of 3 categories, three items each | tabs are mono text with a 1 px underline; item = cut-out, name, line, price |
| 6 | Subscription band | the repeat order | band on `--t-surface`, a 3-line perk list, one cup that turns slowly with scroll; opens a side sheet builder |
| 7 | Places | 2–3 shops or stalls | list of rows (number, name, area, "open now" state); the active row opens address, phone and the week's hours; on desktop a round photo follows the active row |
| 8 | Guides | how to use or brew it | tabs for 3–4 methods; ratio, temperature, time in mono; numbered steps; optional timer |
| 9 | Voices | 2–3 customer quotes | quote, then a mono line with name and role; quotes switch with arrows or dots |
| 10 | FAQ + bands | shipping, grind, wholesale; one full-bleed photo band; one invitation band (public tasting) | FAQ is a plain accordion with hairlines; the invitation band is the only large tan field |
| 11 | Newsletter + footer | one email field; links, places, hours, social | footer on `--t-surface`; 5 columns desktop, 2 phone |

Skip any row the business does not have. A site needs at least 1, 2, 4, 7 and 11.

## 3. Type
- **Display and text: Readex Pro.**
  - Headlines weight 200, sentence case, tracking −0.03em, line-height 1.04.
  - Product name `clamp(2.75rem, 6vw, 5.75rem)`.
  - Section titles `clamp(2.25rem, 4.6vw, 4.25rem)`.
  - Chapter words `clamp(3.5rem, 17vw, 17rem)` (line-height 1, tracking −0.04em).
  - Item names inside cards 300, 20–24 px, tracking −0.02em.
  - Body 300, **16 px**, line-height 1.5, max 65 characters.
  - Small UI text (prices, buttons, chips) 400, 14–16 px. Weight 500 only for the single price on a card if it needs to stand out.
- **Labels and numbers: Geist Mono.**
  - 12 px, weight 400, uppercase, tracking 0.08em, `--t-muted`.
  - Used for section headers (`01 / Process`), product numbers, spec lines, tabs, hours, the cite line of quotes.
  - Prices and spec figures use `font-variant-numeric: tabular-nums`.
- The wordmark is Readex Pro 400, 16 px, tracking +0.22em, uppercase.
- A section header is a plain mono line: number on the left, name on the right, a 1 px hairline under it. It is never a pill and never sits in a coloured capsule above a heading.
- No italics. No bold above 500. No third family.
```css
:root{
  --t-font-display:"Readex Pro","Helvetica Neue",Arial,sans-serif;
  --t-font-text:"Readex Pro","Helvetica Neue",Arial,sans-serif;
  --t-font-mono:"Geist Mono",ui-monospace,monospace;
}
```

## 4. Colour
Light only, by design: the warm paper is the idea. Set `color-scheme: light` on `:root`. Do not add a dark set.
```css
:root{
  --t-bg:#f4f2ee;        /* paper: page */
  --t-surface:#ebe8e2;   /* paper 2: bands, footer, calculator, empty image frames */
  --t-card:#ffffff;      /* pills, selected chips, inputs */
  --t-ink:#151311;       /* text, ink lines, focus ring */
  --t-muted:#5f5d58;     /* secondary text, mono labels (5.9:1 on bg) */
  --t-faint:#9a9791;     /* disabled and decorative marks only, never text */
  --t-line:#cbc8c1;      /* hairlines and card borders */
  --t-accent:#c2a17a;    /* tan: the main button and the invitation band */
  --t-accent-hover:#b08f68;
  --t-scrim:rgba(21,19,17,.5);
  --t-shadow:rgba(60,40,20,.22); /* warm shadow under cut-out products */
}
```
Rules:
- **Tan is the accent.**
  - It fills (a) the primary "Add" button (ink label, 7.6:1) and (b) the one invitation band.
  - Nothing else. Never tan text on paper (2.2:1).
- All other buttons are white pills with a 1 px ink line; hover goes to `--t-surface`. Never black, never blue.
- Per-product tints exist only in the hero panel and in the small round dots. They come from the product photo (warm neutrals). Sample them from the real images; the five used in the template are `#d6d0c8`, `#d3bb9b`, `#c8a98f`, `#9b735c` and a neutral `#cbc8c1`.
- Input borders use `--t-muted`, not `--t-line` (3:1 needed).
- Open now = a filled ink square-dot plus the word "Open"; closed = a hollow dot plus "Closed". No green or red.

## 5. Shape and spacing
- **Round family.**
  - Controls (buttons, chips, inputs, selects, tabs, size switch) use `--r-control` (pill).
  - Panels, cards, sheets and photo frames use `--r-box` (24).
  - The calculator box and small inner frames use `--r-inner` (12). Product dots, the bag count and the café photo are circles.
- Heights: pill button 48 (`--h-control`), small pill 36 (`--h-chip`), tan button 40, chip 36 with a 44 px tap area on phones. Header 56.
- Spacing only from the 4-pt scale. Sections 96 vertical on desktop, 64 on phone. Gaps in card grids 24 horizontal, 32 vertical.
- Outer margin `--t-pad`: 16 phone, 24 tablet, 64 desktop, 96 wide. This taste is allowed its big side margins; they are the paper around the exhibit. Content max 1280.
- Product grid: 4 columns wide, 2 on tablet and phone (smaller than 560: 2 with 16 gap). Hero: two equal halves on 900+, stacked below (panel on top, height 92 vw, max 520).
- Hairlines (1 px `--t-line`) divide lists, FAQ and guides. Cards have no shadow; only cut-out products carry the warm shadow `12px 16px 16px var(--t-shadow)`.

## 6. Motion
- Easing `cubic-bezier(0.16,1,0.3,1)` for everything that arrives; `cubic-bezier(0.65,0,0.35,1)` for swaps.
- Durations: micro 160 ms, ui 320 ms (tabs, accordion, chips), reveal 700 ms, scene 1200 ms (hero step).
- **The one orchestrated moment is the hero step** (8.1). Everything else is still or does a single quiet thing.
- Section header hairlines draw from the left once (700 ms, `transform: scaleX`) when they enter the view. This is the only scroll reveal. Headings, cards and photos are visible without any animation.
- Tabs: the new items rise 24 px and fade in, stagger 80 ms. Accordion rows open with `grid-template-rows` 0fr to 1fr, 320 ms.
- Hover on a card photo: scale 1.00 to 1.04, 700 ms.
- The tan subscription cup turns with scroll (−30° to 25°, transform only). Phone: static.
- Header link and button colour changes 160 ms. Progress line is `scaleX` from scroll position.
- **Reduced motion:** no pinning, no scroll rotation, no stagger, no hairline draw; the hero shows the first product and the dots switch instantly; smooth scrolling off.
- Phone: no pinned hero, no scroll rotation, no hover-only states.

## 7. Imagery
- **Cut-outs of the product** (transparent PNG or WebP):
  - The product alone, soft light from the upper left, a small contact shadow, no props that are not part of the product.
  - Used in the hero (large), the menu (3 items), the band cup.
  - Plan each at roughly 1100 px wide.
- **Photographs:**
  - Warm daylight, low saturation, earth tones, hands and tools in use (pouring, a tray of product, a counter). No green leaves or plants.
  - Aspect: chapter photo 4:5 portrait, card 1:1, guide thumb 1:1 round, place photo 3:2 (round on desktop), full-bleed band 16:9 (darkened to 55% brightness behind white text), phone hero panel 1:1.
- Same ratio and same lighting across a set; if photos are missing show a labelled slot (`IMAGE 03 · cut-out, espresso cup, 1:1`).
- Example prompt: "Photoreal cut-out of a white ceramic espresso cup on a saucer, three-quarter view from slightly above, soft window light from the upper left, small natural contact shadow, warm neutral palette, plain pale paper background, no text, no props, 1:1."
- Real photos of the maker's own product beat all generated ones. Never draw the product in CSS or SVG.

## 8. Signature moves (how to build them)
1. **Exhibit hero.**
   - *Sees:* a tinted panel with the product, a column of dots, a text column that changes.
   - *Build:* a section `height: 300vh` (N products × 60vh) holding a `position: sticky; top: 0; height: 100vh` stage with a two-column grid. One small script reads scroll progress (passive listener, `requestAnimationFrame`) and sets an index `i = round(progress × (N−1))`; the product images are stacked absolutely and get `data-state="prev|cur|next"`. Current: `transform: none; opacity: 1`. Previous: `translateY(-40%) rotate(-30deg) scale(.9); opacity: 0`. Next: `translateY(40%) rotate(30deg) scale(.9); opacity: 0`. Transition 1200 ms on the swap easing. Panel `background-color` transitions 1200 ms to the product tint. The text items sit in one grid cell; the current one is opaque, others `opacity: 0; pointer-events: none`. Dots are real `<button>`s in a `radiogroup` with arrow-key support; clicking scrolls to that step.
   - *Reduced motion:* no sticky, first product shown, dots swap content instantly.
   - *390 px:* no sticky; panel on top (92 vw high), dots in a row under it, swipe or tap to change, text below.
2. **Spec line.**
   - *Sees:* every product, card and place carries the same mono line (origin, process, roast; or flour, bake day; or grape, vintage).
   - *Build:* a `<p class="spec">` in mono 12 px uppercase, items separated by ` · `, never wrapping more than 2 lines. It is the main way this taste says "this is an exhibit". Always filled with real facts from the owner; if unknown, leave a marked placeholder.
3. **Chapter words.**
   - *Sees:* a huge thin word per process step, running off the right edge, with a number, a paragraph and a tall photo.
   - *Build:* each chapter is a normal block: a CSS grid, the chapter `overflow: hidden`, the word `white-space: nowrap; text-align: right; transform: translateX(5%)` (8% on phones), so the last letter is really cut by the page edge whatever the word length. Tested 11 Dec on the Žar test site: a left-aligned word with `padding-right: 0` does not reach the edge for short words (Odmor, Džezva). The photo frame reveals once with `clip-path: inset(100% 0 0 0)` to `inset(0)` (700 ms) when 40% in view.
   - *Reduced motion:* frame already open.
   - *390 px:* word at 17 vw, photo under the text.
4. **Places list.**
   - *Sees:* rows with a mono number, a thin large name, area and "open now"; clicking a row opens its details and shows a round photo.
   - *Build:* buttons with `aria-expanded`; the details use the grid-rows trick; hours are a `<dl>` with today's row in ink, others muted; "open now" is computed from the hours in the user's time zone. The round photo is absolutely placed in a relative wrapper and swaps by opacity and scale 1.1 to 1 (320 ms).
   - *390 px:* no round photo; a 16:10 image sits inside the opened row.
5. **Bag and subscription.**
   - *Sees:* an Add button that opens a right-hand drawer with lines, subtotal and the free-shipping gap.
   - *Build:* a dialog on `--t-scrim`, 420 px wide (full width on phone), page behind `inert`, Escape closes, focus returns to the button. Totals in tabular mono. Without a real shop, replace with a plain "Order" link, never a fake cart.

## 9. Fitting it to another business
- **Bakery.** Hero exhibit shows 3–5 breads (sourdough, rye, seeded, focaccia, ciabatta); cut-outs on pale paper, tints are crust browns. Spec line: `Flour · Hydration · Bake day`. "Process chapters" become Mix, Rest, Shape, Bake. "Subscription" becomes a weekly loaf box. Places = the shop and market stalls with early opening hours. Keep it tan on paper; do not use a wheat-field photo or green herbs.
- **Wine shop.** Hero shows 5 bottles (one per shelf: white, orange, rosé, red, sparkling); tints are pale straw to deep wine brown, never purple. Spec line: `Grape · Vintage · Region · 750 ml`. Range grid filters by colour, region and price. "Bar" becomes "By the glass" with three tabs. Guides become "Serve it": temperature, decant time, glass, pairing. Cut-outs of bottles need a straight, untilted shot; the rotate-swap still works.
- **Candle or ceramics workshop.** Hero shows 3–4 pieces; chapters are Pour, Cure, Wick (or Throw, Dry, Fire, Glaze); the guides section is care instructions; places is the studio and open days.
- In all cases: keep the hero exhibit, the mono spec line and the paper. Drop sections the business lacks (guides, bar, subscription) rather than filling them.

## 10. Never with this taste
- Green anywhere: no leaf cut-outs, no green "open" state, no sage tints. Palette stays paper, ink, tan and the product's own warm tints.
- Pill "eyebrow" labels above headings, capsule tags, sparkle or star icons, emoji.
- Dot-matrix, pixel or display fonts; any third family; weights under 200 or over 500.
- Grain, noise or gradients on paper, panels or bands. Surfaces are flat.
- Fade-up on every heading and card; floating or bobbing props on a loop; parallax on phones.
- Tan text on paper; faint grey `--t-faint` as text; white text on tan.
- A dark theme, black buttons, blue links, purple accent.
- Props that are not the product's own (a coffee site with plants, a bakery with flowers).
- More than one pinned scene on a page.

## 11. Changes from the PasteTaste original (what we reworked)
- Direction set to specimen: the original's second pinned scene (sliding words, scrubbed 300% scroll), idle float loops on cut-outs, scroll-scrubbed floating props in several sections, and the large rotating cup in the quotes section are removed or reduced. One pinned scene remains (the hero), and only on desktop.
- Reveals: the original fades and lifts almost every heading, card and band (`data-rv`, 28–90 px). Replaced by one hairline draw per section header; the tab rise uses 24 px.
- Green removed: the "Open" state was `#4f7a58`; now an ink dot plus the word. The Black Coffee hero tint `#a3ab9f` (sage) is replaced by the template's neutral `#cbc8c1`. The green leaf and fern cut-outs are not used as props.
- Checked and found clean: the template has no pill eyebrow above headings (its section header is a plain mono line), no sparkle icons (only an arrow icon and social marks), no dot-matrix font and no grain. Nothing to remove there.
- gsap and lucide-react removed: hero step is CSS transitions plus one scroll listener; the back-to-top arrow is an inline SVG. Nothing else needed a library.
- Tokens renamed to `--t-*`. Added `--t-card`, `--t-scrim`, `--t-shadow`, `--t-faint` for values the template wrote inline (`#fff`, shadow `rgba(60,40,20,.22)`).
- Contrast: muted label colour `#9a9791` on paper is 2.6:1 and was used for numbers and tabs; now `--t-muted #5f5d58` (5.9:1). `--t-faint` is restricted to non-text. Input borders `#cbc8c1` (1.5:1) became `--t-muted`.
- 4-pt grid: font size 10.5 px labels became 12 px (mono labels, 0.06em became 0.08em); body 15 px became 16; button heights 46 → 48, 38 → 40, 32 → 36; pill padding 26 → 24; side margin `clamp(1.25rem,6.25vw,5.6rem)` replaced by 16/24/64/96 steps; card image radius 4 became `--r-box` 24; calculator radius 6 became `--r-inner` 12; section padding `clamp(4.5rem,9vw,8rem)` became 64/96.
- Reduced motion: the original removed all motion; now also keeps content in its final state and drops the sticky hero entirely. Phone behaviour stated explicitly.
- Light only: the original has no dark set and none was invented.
- Not expressed: the live drink-tint transition between five different cut-outs depends on the owner supplying matching cut-out photos; the template's demo photos are not bundled.

## 12. Check before you show it
- Hero at 1440: panel left, text right, dots exactly on the seam, product centred in the panel; step through all items with dots and arrow keys; each shows number, name, spec, prices.
- At 390: hero is stacked, no sticky, dots in a row under the panel, nothing overflows sideways; chapter words crop at the edge but the text stays readable.
- No green pixel on the page (sample a screenshot). No tan text. Tan appears only on the Add button and one band.
- Every label is Geist Mono 12 px uppercase with 0.08em tracking; every headline is Readex Pro 200. Tabular numbers on all prices.
- Only one scroll animation moves content (hero); everything else is visible with no scroll. Reduced motion verified.
- Fonts load from the local `fonts.css` (check the network panel: no external requests).
- Spec lines are real facts from the owner or a clearly marked placeholder.
- Sheets sit on the scrim, page behind inert, focus returns. Then run web-design 11 and ui-check at 1440 and 390 with the bag and menu open.
