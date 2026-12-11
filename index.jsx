import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/* PasteTaste for Möbius. Built by mobius-app/build.py.
   Each taste has a full, working demo site at static demo/<slug>/index.html (the original PasteTaste page, offline).
   The pick is saved as selection.json in this app's storage; the site agent reads it (see tastes-prompt.md). */

const TASTES = [
 {
  "slug": "hod",
  "chip": "Calm",
  "name": "Hod",
  "direction": "Quiet",
  "feel": "Calm and minimal, big photos",
  "fits": "Architects, interior designers, builders, studios",
  "idea": "The studio name is the building: calm paper, thin type and real photos, until the name turns into giant red letters that walk across a pinned grey screen.",
  "display": {
   "family": "\"Funnel Display\", \"Helvetica Neue\", Arial, sans-serif",
   "weight": 300,
   "stretch": "normal",
   "tracking": "-0.03em",
   "label": "Funnel Display"
  },
  "text": {
   "family": "\"Funnel Sans\", \"Helvetica Neue\", Arial, sans-serif",
   "label": "Funnel Sans"
  },
  "sample": "Houses that age well.",
  "palette": [
   [
    "Paper",
    "#f4f2ee"
   ],
   [
    "Paper 2",
    "#ebe8e2"
   ],
   [
    "Ink",
    "#111111"
   ],
   [
    "Muted",
    "#5f5d58"
   ],
   [
    "Red",
    "#d52b2b"
   ]
  ],
  "moves": [
   "Two-line hero name over one photo",
   "Works list with filters that opens a full-screen project",
   "Giant red letters that walk across a pinned screen"
  ],
  "photos": [
   "interior-white.jpg",
   "stair-concrete.jpg",
   "model-white.jpg"
  ]
 },
 {
  "slug": "aveline",
  "chip": "Warm, big photos",
  "name": "Aveline",
  "direction": "Atmosphere",
  "feel": "Warm, with big photos",
  "fits": "Hotels, lodges, holiday homes, travel",
  "idea": "A night photograph you walk out of: the dark hero shrinks into a rounded frame while a calm white panel slides up over it, and the page ends on another night photo.",
  "display": {
   "family": "\"DM Sans\", system-ui, sans-serif",
   "weight": 500,
   "stretch": "normal",
   "tracking": "-0.03em",
   "label": "DM Sans"
  },
  "text": {
   "family": "\"DM Sans\", system-ui, sans-serif",
   "label": "DM Sans"
  },
  "sample": "Sleep where the lake is still.",
  "palette": [
   [
    "Night",
    "#06100f"
   ],
   [
    "Ink",
    "#0d1714"
   ],
   [
    "Soft",
    "#f3f5f4"
   ],
   [
    "Muted",
    "#5d6965"
   ],
   [
    "Lake",
    "#1c6b5d"
   ]
  ],
  "moves": [
   "Night hero that shrinks into a frame as the page slides over it",
   "Story text that fills in as you scroll",
   "Booking dialog with room galleries"
  ],
  "photos": [
   "night.jpg",
   "room-1.jpg",
   "dock.jpg"
  ]
 },
 {
  "slug": "kuro",
  "chip": "Product first",
  "name": "Kuro",
  "direction": "Specimen",
  "feel": "The product in the spotlight",
  "fits": "Coffee roasters, bakeries, wine shops, makers",
  "idea": "A cabinet on warm paper: each product takes its turn in the light as a cut-out on a tinted panel, with mono spec labels, and the shop opens in a side drawer.",
  "display": {
   "family": "\"Readex Pro\", \"Helvetica Neue\", Arial, sans-serif",
   "weight": 300,
   "stretch": "normal",
   "tracking": "-0.03em",
   "label": "Readex Pro"
  },
  "text": {
   "family": "\"Geist Mono\", ui-monospace, monospace",
   "label": "Geist Mono (labels)"
  },
  "sample": "Roasted on Tuesday.",
  "palette": [
   [
    "Paper",
    "#f4f2ee"
   ],
   [
    "Paper 2",
    "#ebe8e2"
   ],
   [
    "Ink",
    "#151311"
   ],
   [
    "Tan",
    "#c2a17a"
   ],
   [
    "Grey",
    "#5f5d58"
   ]
  ],
  "moves": [
   "Hero that scrolls through five drinks",
   "Shop with filters and a bag drawer",
   "Subscription builder with a live price"
  ],
  "photos": [
   "roast-pour.jpg",
   "beans-dark.jpg",
   "cafe-window.jpg"
  ]
 },
 {
  "slug": "krumm",
  "chip": "Bold",
  "name": "Krumm",
  "direction": "Kinetic",
  "feel": "Bold and full of energy",
  "fits": "Creative studios, agencies, events, sports",
  "idea": "A printed poster that moves when you scroll: the name in giant, narrow, heavy red type wraps a cylinder and spins, and everything else holds still.",
  "display": {
   "family": "\"Archivo\", \"Helvetica Neue\", Arial, sans-serif",
   "weight": 900,
   "stretch": "62%",
   "tracking": "-0.01em",
   "label": "Archivo Condensed"
  },
  "text": {
   "family": "\"Archivo\", \"Helvetica Neue\", Arial, sans-serif",
   "label": "Archivo"
  },
  "sample": "MOTION STUDIO",
  "palette": [
   [
    "Paper",
    "#f5f4f0"
   ],
   [
    "Ink",
    "#0e0e0e"
   ],
   [
    "Red",
    "#e5322a"
   ],
   [
    "Muted",
    "#6b6963"
   ],
   [
    "Line",
    "#d9d6cf"
   ]
  ],
  "moves": [
   "Hero name that wraps a cylinder and spins with the scroll",
   "Rolling work drum with filters",
   "Sortable project index, square and printed"
  ],
  "photos": [
   "work-1.jpg",
   "work-2.jpg",
   "studio.jpg"
  ]
 },
 {
  "slug": "autom",
  "chip": "Techy, numbers",
  "name": "Autom",
  "direction": "Signal",
  "feel": "Modern and techy, with numbers",
  "fits": "Software, AI and tech services, consultants",
  "idea": "The page proves the product with its own numbers: a dot field with live counters up front, a flow diagram of the real path that draws itself, then honest bars and a calculator.",
  "display": {
   "family": "\"Geist\", system-ui, sans-serif",
   "weight": 500,
   "stretch": "normal",
   "tracking": "-0.04em",
   "label": "Geist"
  },
  "text": {
   "family": "\"Geist\", system-ui, sans-serif",
   "label": "Geist"
  },
  "sample": "Hand your busiest hours to software.",
  "palette": [
   [
    "White",
    "#ffffff"
   ],
   [
    "Tray",
    "#f1f1f2"
   ],
   [
    "Line",
    "#e6e6e8"
   ],
   [
    "Muted",
    "#6b6b70"
   ],
   [
    "Ink",
    "#111111"
   ]
  ],
  "moves": [
   "Dot-field hero with live counters",
   "Flow diagram of the real path that draws itself",
   "ROI calculator and pricing switch"
  ],
  "photos": [
   "process.jpg",
   "consultant.jpg",
   "hero.jpg"
  ]
 }
]
const FONT_FACES = base => `@font-face{font-family:Funnel Display;font-style:normal;font-weight:300 800;font-display:swap;src:url(${base}tastes/hod/fonts/FunnelDisplay-300_800-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Funnel Display;font-style:normal;font-weight:300 800;font-display:swap;src:url(${base}tastes/hod/fonts/FunnelDisplay-300_800-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Funnel Sans;font-style:normal;font-weight:300 800;font-display:swap;src:url(${base}tastes/hod/fonts/FunnelSans-300_800-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Funnel Sans;font-style:normal;font-weight:300 800;font-display:swap;src:url(${base}tastes/hod/fonts/FunnelSans-300_800-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:DM Sans;font-style:normal;font-weight:100 1000;font-display:swap;src:url(${base}tastes/aveline/fonts/DMSans-100_1000-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:DM Sans;font-style:normal;font-weight:100 1000;font-display:swap;src:url(${base}tastes/aveline/fonts/DMSans-100_1000-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Geist Mono;font-style:normal;font-weight:100 900;font-display:swap;src:url(${base}tastes/kuro/fonts/GeistMono-100_900-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Geist Mono;font-style:normal;font-weight:100 900;font-display:swap;src:url(${base}tastes/kuro/fonts/GeistMono-100_900-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:200;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-200-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:200;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-200-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:300;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-300-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:300;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-300-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:400;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-400-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:400;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-400-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:500;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-500-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Readex Pro;font-style:normal;font-weight:500;font-display:swap;src:url(${base}tastes/kuro/fonts/ReadexPro-500-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Geist Mono;font-style:normal;font-weight:300;font-display:swap;src:url(${base}tastes/kuro/fonts/GeistMono-300-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Geist Mono;font-style:normal;font-weight:300;font-display:swap;src:url(${base}tastes/kuro/fonts/GeistMono-300-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Geist Mono;font-style:normal;font-weight:400;font-display:swap;src:url(${base}tastes/kuro/fonts/GeistMono-400-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Geist Mono;font-style:normal;font-weight:400;font-display:swap;src:url(${base}tastes/kuro/fonts/GeistMono-400-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Archivo;font-style:normal;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(${base}tastes/krumm/fonts/Archivo-100_900-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Archivo;font-style:normal;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(${base}tastes/krumm/fonts/Archivo-100_900-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Geist;font-style:normal;font-weight:100 900;font-display:swap;src:url(${base}tastes/autom/fonts/Geist-100_900-normal-latin-ext.woff2)format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Geist;font-style:normal;font-weight:100 900;font-display:swap;src:url(${base}tastes/autom/fonts/Geist-100_900-normal-latin.woff2)format("woff2");unicode-range:U+??,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Space Grotesk';font-style:normal;font-weight:300 700;font-display:swap;src:url(${base}brand/SpaceGrotesk-latin-ext.woff2)format('woff2');unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:'Space Grotesk';font-style:normal;font-weight:300 700;font-display:swap;src:url(${base}brand/SpaceGrotesk-latin.woff2)format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
`
const CSS = `/* PasteTaste look, from pastetaste.com: black, Space Grotesk 500 at -0.045em, one blue (#3b7bff) for the mark and what is active, white pills. */
.pt{--bg:#07070a;--card:#111114;--card2:#18181c;--line:rgba(255,255,255,.09);--line2:rgba(255,255,255,.16);--ink:#f3f2ee;--muted:#a3a19a;--blue:#3b7bff;
  --f:'Space Grotesk',system-ui,sans-serif;--mono:ui-monospace,'SF Mono',Menlo,monospace;--ease:cubic-bezier(.16,1,.3,1);
  min-height:100%;background:var(--bg);color:var(--ink);font:400 15px/1.5 var(--f);-webkit-font-smoothing:antialiased}
.pt *{box-sizing:border-box}
.pt [hidden]{display:none!important}
.pt .mono{font-family:var(--mono);font-size:12px;letter-spacing:.02em}
.pt button,.pt a{font:inherit;color:inherit}
.pt :focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.pt .wrap{max-width:1240px;margin:0 auto;padding:16px 24px 96px}
.pt .bar{display:flex;align-items:center;gap:16px;height:48px}
.pt .logo{display:flex;align-items:center;gap:8px}
.pt .mark{width:28px;height:28px;border-radius:7px;box-shadow:inset 0 0 0 1px var(--line)}
.pt .word{font-weight:650;font-size:19px;letter-spacing:-.045em}
.pt .word span{color:var(--blue)}
.pt .last{margin-left:auto;display:flex;align-items:center;gap:8px;height:32px;padding:0 12px;border-radius:999px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);font-size:13px;color:var(--muted);white-space:nowrap}
.pt .last b{color:var(--ink);font-weight:500}
.pt .last i{width:6px;height:6px;border-radius:50%;background:var(--blue)}
.pt .hero{padding:48px 0 32px;display:grid;grid-template-columns:1.2fr 1fr;gap:16px 48px;align-items:end}
.pt .hero .tag{grid-column:1/-1;justify-self:start;padding:4px 12px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line2);color:var(--muted)}
.pt .hero h1{margin:0;font-size:clamp(36px,5.2vw,64px);line-height:1;font-weight:500;letter-spacing:-.045em}
.pt .hero p{margin:0;color:var(--muted);max-width:44ch}
.pt .chips{display:flex;gap:8px;overflow-x:auto;padding:4px 0 24px;scrollbar-width:none}
.pt .chip{flex:none;height:36px;padding:0 16px;border-radius:999px;border:0;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;font-size:14px;white-space:nowrap;transition:background .2s var(--ease)}
.pt .chip .n{color:var(--muted);margin-left:4px;font-size:12px}
.pt .chip:hover{background:var(--card2)}
.pt .chip[aria-pressed="true"]{background:#2b66e6;box-shadow:none;color:#fff}
.pt .chip[aria-pressed="true"] .n{color:rgba(255,255,255,.8)}
.pt .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:16px}
.pt .card{background:var(--card);border-radius:20px;box-shadow:inset 0 0 0 1px var(--line);padding:8px;display:flex;flex-direction:column}
.pt .shot{position:relative;display:block;width:100%;padding:0;border:0;border-radius:14px;overflow:hidden;aspect-ratio:16/10;background:var(--card2);cursor:pointer}
.pt .shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;transition:transform .6s var(--ease)}
.pt .shot:hover img{transform:scale(1.02)}
.pt .badge{position:absolute;left:8px;top:8px;height:24px;padding:0 8px;border-radius:999px;display:flex;align-items:center;font-size:12px;font-weight:500;background:#fff;color:#07070a}
.pt .badge.picked{background:#2b66e6;color:#fff}
.pt .body{padding:16px 8px 8px;display:flex;flex-direction:column;gap:8px;flex:1}
.pt .row{display:flex;align-items:baseline;gap:12px}
.pt .row h3{margin:0;font-size:24px;line-height:1.1}
.pt .kind{margin-left:auto;color:var(--muted)}
.pt .feel{margin:0;color:var(--muted);font-size:14px;min-height:42px}
.pt .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:8px}
.pt .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:36px;padding:0 16px;border-radius:999px;border:0;cursor:pointer;font-size:14px;font-weight:500;white-space:nowrap;text-decoration:none;transition:background .2s var(--ease),transform .2s var(--ease)}
.pt .btn:active{transform:scale(.97)}
.pt .btn.white{background:#fff;color:#07070a}
.pt .btn.white:hover{background:#e7e6e1}
.pt .btn.ghost{background:transparent;box-shadow:inset 0 0 0 1px var(--line2)}
.pt .btn.ghost:hover{background:var(--card2)}
.pt .btn.sm{height:32px;padding:0 12px;font-size:13px}
.pt .btn.lg{height:48px;padding:0 24px;font-size:15px;flex:1}
.pt .how{margin-top:64px}
.pt .how h2{margin:0 0 16px;font-size:28px;font-weight:500;letter-spacing:-.045em}
.pt .how ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.pt .how li{background:var(--card);border-radius:20px;box-shadow:inset 0 0 0 1px var(--line);padding:24px;display:flex;flex-direction:column;gap:8px}
.pt .how li .mono{color:var(--blue)}
.pt .how li b{font-weight:500;font-size:17px}
.pt .how li small{color:var(--muted);font-size:14px}
/* full site viewer */
.pt .viewer{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;outline:none}
.pt .vbar{display:flex;align-items:center;gap:12px;height:56px;padding:0 12px;border-bottom:1px solid var(--line)}
.pt .vname{font-size:18px}
.pt .seg{display:flex;padding:2px;border-radius:999px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}
.pt .seg button{height:28px;padding:0 12px;border:0;border-radius:999px;background:transparent;cursor:pointer;font-size:13px;color:var(--muted)}
.pt .seg button[aria-pressed="true"]{background:var(--card2);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line2)}
.pt .sp{flex:1}
.pt .stage{position:relative;flex:1;min-height:0;display:flex;justify-content:center;background:#000}
.pt .demo-status{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:12px;color:var(--text);background:var(--bg)}
.pt .stage iframe{width:100%;height:100%;border:0;background:#fff;display:block}
.pt .stage.phone{padding:16px 0;background:radial-gradient(circle at 50% 30%,#16161b,#000 70%)}
.pt .stage.phone iframe{width:390px;max-width:100%;border-radius:28px;box-shadow:0 0 0 8px #1c1c21,0 30px 80px rgba(0,0,0,.6)}
/* sheets */
.pt .scrim{position:fixed;inset:0;z-index:10;background:rgba(0,0,0,.6);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:24px;animation:pt-in .25s var(--ease)}
.pt .sheet{width:min(720px,100%);max-height:100%;display:flex;flex-direction:column;background:var(--card);border-radius:24px;box-shadow:inset 0 0 0 1px var(--line2),0 40px 120px rgba(0,0,0,.6);outline:none;animation:pt-up .35s var(--ease)}
.pt .sheet.small{width:min(480px,100%)}
@keyframes pt-in{from{opacity:0}}
@keyframes pt-up{from{transform:translateY(16px);opacity:0}}
.pt .head{display:flex;align-items:center;gap:12px;padding:16px 16px 8px 24px}
.pt .head h2{margin:0;font-size:22px;font-weight:500;letter-spacing:-.03em;display:flex;align-items:baseline;gap:12px}
.pt .head h2 .mono{color:var(--muted)}
.pt .pt-icon{margin-left:auto;width:36px;height:36px;border-radius:999px;border:0;background:var(--card2);display:grid;place-items:center;cursor:pointer}
.pt .inner{overflow-y:auto;padding:8px 24px 24px;display:flex;flex-direction:column;gap:16px}
.pt .hero-shot{position:relative;display:block;padding:0;border:0;border-radius:16px;overflow:hidden;aspect-ratio:16/10;cursor:pointer;background:var(--card2)}
.pt .hero-shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.pt .hero-shot .btn{position:absolute;right:12px;bottom:12px}
.pt .idea{margin:0;font-size:16px}
.pt .meta{display:flex;flex-wrap:wrap;gap:8px}
.pt .meta span{height:28px;padding:0 12px;border-radius:999px;display:flex;align-items:center;font-size:13px;color:var(--muted);box-shadow:inset 0 0 0 1px var(--line2)}
.pt .spec{border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:16px}
.pt .spec .big{margin:0;font-size:clamp(28px,5vw,44px);line-height:1.05}
.pt .spec .fonts{display:flex;gap:8px;flex-wrap:wrap;opacity:.8}
.pt .spec .fonts span{padding:2px 8px;border-radius:999px;box-shadow:inset 0 0 0 1px currentColor}
.pt .swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.pt .swatch{display:grid;grid-template-columns:28px 1fr;column-gap:8px;align-items:center;font-size:13px}
.pt .swatch i{grid-row:span 2;width:28px;height:28px;border-radius:8px;box-shadow:inset 0 0 0 1px var(--line2)}
.pt .swatch b{font-weight:500}
.pt .swatch small{color:var(--muted)}
.pt .inner h3{margin:8px 0 0;font-size:18px;font-weight:500;letter-spacing:-.02em}
.pt .moves{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.pt .moves li{display:flex;gap:12px;font-size:14px;padding:12px 16px;border-radius:12px;background:var(--card2)}
.pt .moves .mono{color:var(--blue);padding-top:2px}
.pt .foot{display:flex;gap:8px;padding:16px 24px 24px;border-top:1px solid var(--line)}
.pt .foot.plain{border:0;padding:8px 0 0}
.pt .done{padding:8px 24px 24px;display:flex;flex-direction:column;gap:12px}
.pt .pickname{margin:0;font-size:48px;line-height:1}
.pt .muted{margin:0;color:var(--muted)}
.pt .say{padding:16px;border-radius:12px;background:var(--card2);box-shadow:inset 0 0 0 1px var(--line);font-size:15px}
.pt .toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:30;padding:12px 16px;border-radius:999px;background:#fff;color:#07070a;font-size:14px;font-weight:500}
@media (max-width:760px){
  .pt .wrap{padding:8px 16px 64px}
  .pt .hero{grid-template-columns:1fr;padding:32px 0 24px}
  .pt .last{font-size:12px;padding:0 10px}
  .pt .grid{grid-template-columns:1fr}
  .pt .how ol{grid-template-columns:1fr}
  .pt .acts .btn{flex:1}
  .pt .acts .btn.white{flex-basis:100%}
  .pt .vbar{gap:8px;padding:0 8px}
  .pt .vname{display:none}
  .pt .hide-s{display:none}
  .pt .scrim{padding:0;align-items:flex-end}
  .pt .sheet{border-radius:24px 24px 0 0;max-height:92%}
  .pt .foot{flex-direction:column-reverse}
  .pt .foot .btn.lg{flex:none;width:100%}
  .pt .seg{display:none}
}
@media (prefers-reduced-motion:reduce){.pt *{animation:none!important;transition:none!important}}
`

const q = f => f.replace(/"/g, "'")
const nameStyle = t => ({ fontFamily: q(t.display.family), fontWeight: t.display.weight, fontStretch: t.display.stretch, letterSpacing: t.display.tracking })
const DIRS = ['All', 'Quiet', 'Atmosphere', 'Specimen', 'Kinetic', 'Signal']
const KEY = 'selection.json'

const Mark = () => <svg className="mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#07070a"/><path transform="translate(9.5 6.25) scale(1.0833)" fill="#3b7bff" d="M12 0H6v6H0v6h6v6h6v-6H6V6h6Z"/></svg>
const Arrow = () => <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
const Back = () => <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M12 7H3M6.5 3.5 3 7l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
const Ext = () => <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><path d="M5 3h6v6M11 3 3.5 10.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
const Close = ({ onClick }) => <button className="pt-icon" type="button" onClick={onClick} aria-label="Close">
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
</button>

// Only a message from this sandboxed demo can reveal the viewer.
function DemoFrame({ url, name }) {
  const frame = useRef(null)
  const [attempt, retry] = useState(0)
  const [status, setStatus] = useState('loading')
  useLayoutEffect(() => {
    const ready = event => {
      if (event.origin !== 'null' || event.source !== frame.current?.contentWindow ||
          event.data !== 'pastetaste:demo-ready') return
      clearTimeout(timeout)
      setStatus('ready')
    }
    const timeout = setTimeout(() => setStatus('failed'), 12000)
    window.addEventListener('message', ready)
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('message', ready)
    }
  }, [attempt])
  return <>
    <iframe key={attempt} ref={frame} src={url} title={`${name} demo site`}
      style={{visibility: status === 'ready' ? 'visible' : 'hidden'}} />
    {status !== 'ready' && <div className="demo-status">
      <span role="status">{status === 'failed' ? 'The demo could not load.' : 'Loading demo…'}</span>
      {status === 'failed' && <button className="btn ghost sm" type="button" onClick={() => {
        setStatus('loading')
        retry(n => n + 1)
      }}>Try again</button>}
    </div>}
  </>
}

export default function App({ appId }) {
  const base = `/app-assets/by-id/${appId}/`
  const store = typeof window !== 'undefined' ? window.mobius?.storage : null
  const [selection, setSelection] = useState(null)
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)        // details sheet: slug
  const [site, setSite] = useState(null)        // full site viewer: slug
  const [device, setDevice] = useState('desktop')
  const [done, setDone] = useState(null)        // slug just picked
  const [toast, setToast] = useState('')
  const layerRef = useRef(null), lastFocus = useRef(null), toastT = useRef(0)

  const say = m => { setToast(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToast(''), 2600) }

  useEffect(() => {
    let off
    ;(async () => {
      if (!store) return
      try { setSelection(await store.get(KEY)) } catch { say('Could not read your pick.') }
      try { off = store.subscribe?.(KEY, v => setSelection(v)) } catch {}
    })()
    return () => { try { off?.() } catch {} }
  }, [])

  async function save(v) {
    setSelection(v)
    if (!store) return true
    try { await store.set(KEY, v); return true } catch { say('Could not save your pick. Try again.'); return false }
  }

  const layer = open || site || done
  function remember() { if (!layer) lastFocus.current = document.activeElement }
  function openSheet(slug) { remember(); setDone(null); setSite(null); setOpen(slug) }
  function openSite(slug) { remember(); setDone(null); setOpen(null); setDevice('desktop'); setSite(slug) }
  function closeAll() { setOpen(null); setSite(null); setDone(null); setTimeout(() => lastFocus.current?.focus?.(), 0) }

  useEffect(() => {
    if (!layer) return
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => layerRef.current?.focus())
    const onKey = e => {
      if (e.key === 'Escape') closeAll()
      if (e.key === 'Tab' && layerRef.current) {
        const f = [...layerRef.current.querySelectorAll('button,[href]')].filter(x => !x.disabled)
        if (!f.length) return
        const a = f[0], z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    addEventListener('keydown', onKey)
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [layer])

  async function pick(t) {
    const ok = await save({ taste: t.slug, name: t.name, direction: t.direction, file: `static/tastes/${t.slug}/taste.md`, fonts: `static/tastes/${t.slug}/fonts/`, demo: `static/demo/${t.slug}/index.html`, picked_at: new Date().toISOString() })
    if (ok) { setOpen(null); setSite(null); setDone(t.slug) }
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); say('Copied. Paste it in the chat.') } catch { say('Select the message and copy it.') }
  }

  const cur = selection && TASTES.find(x => x.slug === selection.taste)
  const list = TASTES.filter(t => filter === 'All' || t.direction === filter)
  const count = d => d === 'All' ? TASTES.length : TASTES.filter(x => x.direction === d).length
  const t = open && TASTES.find(x => x.slug === open)
  const s = site && TASTES.find(x => x.slug === site)
  const d = done && TASTES.find(x => x.slug === done)
  const demo = slug => `/app-embeds/by-id/${appId}/demo/${slug}/index.html`
  const message = d ? `Make my website in the ${d.name} taste.` : ''

  return <div className="pt">
    <style>{FONT_FACES(base) + CSS}</style>
    <main className="wrap" inert={layer ? '' : undefined}>
      <header className="bar">
        <span className="logo"><Mark/><span className="word">paste<span>taste</span></span></span>
        {cur && <span className="last" aria-live="polite"><i></i>Last picked: <b>{cur.name}</b></span>}
      </header>

      <section className="hero">
        <span className="tag mono">{TASTES.length} tastes · full sites inside</span>
        <h1>Studio-grade sites,<br/>built by Möbius.</h1>
        <p>Open any taste and use it like a real website: scroll it, click it, try it on a phone. Pick the one you like and Möbius builds your site in it, with your words and photos.</p>
      </section>

      <nav className="chips" aria-label="Filter by feel">
        {DIRS.map(x => <button key={x} className="chip" type="button" aria-pressed={x === filter} onClick={() => setFilter(x)}>
          {x === 'All' ? 'All' : (TASTES.find(y => y.direction === x)?.chip || x)} <span className="n">{count(x)}</span></button>)}
      </nav>

      <section className="grid" aria-label="Tastes">
        {list.map(x => <article key={x.slug} className="card">
          <button className="shot" type="button" onClick={() => openSite(x.slug)} aria-label={`Open the full ${x.name} site`}>
            <img src={base + `assets/${x.slug}/hero.webp`} alt="" loading="lazy" width="960" height="600"/>
            {selection?.taste === x.slug && <span className="badge picked">Last picked</span>}
          </button>
          <div className="body">
            <div className="row"><h3 style={nameStyle(x)}>{x.name}</h3><span className="kind mono">{x.direction}</span></div>
            <p className="feel">{x.feel}. For {x.fits.toLowerCase()}.</p>
            <div className="acts">
              <button className="btn white" type="button" onClick={() => openSite(x.slug)}>Open site <Arrow/></button>
              <button className="btn ghost" type="button" onClick={() => openSheet(x.slug)}>Details</button>
              <button className="btn ghost" type="button" onClick={() => pick(x)}>Use this taste</button>
            </div>
          </div>
        </article>)}
      </section>

      <section className="how">
        <h2>How it works</h2>
        <ol>
          <li><span className="mono">01</span><b>Open the full site</b><small>Every taste is a complete, working website made by a studio.</small></li>
          <li><span className="mono">02</span><b>Pick a taste</b><small>Möbius asks you to pick one each time you start a new site.</small></li>
          <li><span className="mono">03</span><b>Get your site</b><small>The same layout and motion, with your name, words and photos.</small></li>
        </ol>
      </section>
    </main>

    {s && <div className="viewer" role="dialog" aria-modal="true" aria-label={`${s.name}, full site`} tabIndex={-1} ref={layerRef}>
      <div className="vbar">
        <button className="btn ghost sm" type="button" onClick={closeAll}><Back/> All tastes</button>
        <b className="vname" style={nameStyle(s)}>{s.name}</b>
        <div className="seg" role="group" aria-label="Screen size">
          <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>Desktop</button>
          <button type="button" aria-pressed={device === 'phone'} onClick={() => setDevice('phone')}>Phone</button>
        </div>
        <span className="sp"></span>
        <a className="btn ghost sm hide-s" href={demo(s.slug)} target="_blank" rel="noopener">New tab <Ext/></a>
        <button className="btn white sm" type="button" onClick={() => pick(s)}>Use this taste</button>
      </div>
      <div className={`stage ${device}`}>
        <DemoFrame key={s.slug} url={demo(s.slug)} name={s.name}/>
      </div>
    </div>}

    {t && <div className="scrim" onClick={e => { if (e.target === e.currentTarget) closeAll() }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabIndex={-1} ref={layerRef}>
        <div className="head"><h2 id="sheet-title">{t.name} <span className="mono">{t.direction}</span></h2><Close onClick={closeAll}/></div>
        <div className="inner">
          <button className="hero-shot" type="button" onClick={() => openSite(t.slug)} aria-label={`Open the full ${t.name} site`}>
            <img src={base + `assets/${t.slug}/hero.webp`} alt="" width="960" height="600"/><span className="btn white sm">Open site <Arrow/></span>
          </button>
          <p className="idea">{t.idea}</p>
          <div className="meta"><span>{t.feel}</span><span>For {t.fits.toLowerCase()}</span></div>
          <div className="spec" style={{ background: t.palette[0][1], color: (t.palette.find(p => p[0] === 'Ink') || t.palette.find(p => p[0] === 'Soft') || t.palette[2])[1] }}>
            <p className="big" style={nameStyle(t)}>{t.sample}</p>
            <div className="fonts mono">{[...new Set([t.display.label, t.text.label])].map(l => <span key={l}>{l}</span>)}</div>
          </div>
          <div className="swatches" aria-label="Colours">
            {t.palette.map(p => <div className="swatch" key={p[0]}><i style={{ background: p[1] }}></i><b>{p[0]}</b><small className="mono">{p[1]}</small></div>)}
          </div>
          <h3>What makes it {t.name}</h3>
          <ol className="moves">{t.moves.map((m, i) => <li key={m}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{m}</li>)}</ol>
        </div>
        <div className="foot">
          <button className="btn ghost lg" type="button" onClick={() => openSite(t.slug)}>Open site</button>
          <button className="btn white lg" type="button" onClick={() => pick(t)}>Use this taste</button>
        </div>
      </div>
    </div>}

    {d && <div className="scrim" onClick={e => { if (e.target === e.currentTarget) closeAll() }}>
      <div className="sheet small" role="dialog" aria-modal="true" aria-labelledby="done-title" tabIndex={-1} ref={layerRef}>
        <div className="head"><h2 id="done-title">Taste picked</h2><Close onClick={closeAll}/></div>
        <div className="done">
          <p className="pickname" style={nameStyle(d)}>{d.name}</p>
          <p className="muted">Go back to the chat and tell Möbius about your site, or send this:</p>
          <div className="say">{message}</div>
          <div className="foot plain">
            <button className="btn ghost lg" type="button" onClick={() => copy(message)}>Copy message</button>
            <button className="btn white lg" type="button" onClick={closeAll}>Done</button>
          </div>
        </div>
      </div>
    </div>}

    {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
  </div>
}
