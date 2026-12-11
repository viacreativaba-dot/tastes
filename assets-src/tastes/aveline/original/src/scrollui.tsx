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
