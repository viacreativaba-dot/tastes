'use client';

import { useEffect, useState } from 'react';

/** One-time intro: AUTOM wordmark, thin progress bar and a tabular counter. Skipped for reduced motion, repeat visits (per session) and ?noloader. Never blocks longer than 2s. */
export function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let skip = false;
    try {
      skip = window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('au-intro') === '1' || /noloader/.test(location.search);
    } catch { /* storage unavailable */ }
    if (skip) { setGone(true); onDone(); return; }
    document.documentElement.style.overflow = 'hidden';
    const T = 1500, t0 = performance.now();
    let raf = 0;
    const finish = () => {
      try { sessionStorage.setItem('au-intro', '1'); } catch { /* ignore */ }
      document.documentElement.style.overflow = '';
      setOut(true);
      onDone();
      setTimeout(() => setGone(true), 800);
    };
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / T);
      setPct(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(finish, 150);
    };
    raf = requestAnimationFrame(tick);
    const hard = setTimeout(() => { cancelAnimationFrame(raf); setPct(100); finish(); }, 2000);
    return () => { cancelAnimationFrame(raf); clearTimeout(hard); document.documentElement.style.overflow = ''; };
  }, [onDone]);
  if (gone) return null;
  return (
    <div className={`au-loader ${out ? 'is-out' : ''}`} role="status" aria-label="Loading">
      <div className="au-loader-dots" aria-hidden="true" />
      <div className="au-loader-box">
        <span className="au-loader-logo">AUTOM</span>
        <span className="au-loader-bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></span>
        <span className="au-loader-n">{pct}</span>
      </div>
    </div>
  );
}
