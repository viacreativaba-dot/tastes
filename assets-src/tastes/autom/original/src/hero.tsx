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
