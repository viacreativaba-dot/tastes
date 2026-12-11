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
