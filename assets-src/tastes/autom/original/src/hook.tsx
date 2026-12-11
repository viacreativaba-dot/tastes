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
