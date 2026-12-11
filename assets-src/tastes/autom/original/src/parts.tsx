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
