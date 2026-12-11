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
