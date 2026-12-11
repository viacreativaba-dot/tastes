'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV, STUDIO } from './data';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const reducedNow = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── scroll progress bar + round back-to-top (only while the footer is in view) ───────── */
export function ScrollUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? clamp(window.scrollY / max, 0, 1) : 0);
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
      <div className="km-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`km-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: reducedNow() ? 'auto' : 'smooth' })}>
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#d9d6cf" strokeWidth="2" />
          <circle cx="30" cy="30" r="26" fill="none" stroke="#e5322a" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 30 30)" />
        </svg>
        <span><ArrowUp size={18} strokeWidth={1.8} /></span>
      </button>
    </>
  );
}

/* ───────── playful layer: scroll velocity wobbles stickers, scroll turns badges, reveals bounce in ───────── */
export function Playful() {
  useEffect(() => {
    if (reducedNow()) return;
    const stk = [...document.querySelectorAll<HTMLElement>('.km-stk')];
    const bdg = [...document.querySelectorAll<HTMLElement>('.km-badge')];
    let last = window.scrollY, v = 0, raf = 0, alive = true;
    const frame = () => {
      if (!alive) return;
      const y = window.scrollY;
      v += ((y - last) - v) * 0.18;
      last = y;
      const w = clamp(v * 0.5, -14, 14);
      for (const el of stk) {
        const base = Number(el.dataset.r || 0);
        el.style.transform = `rotate(${(base + w * (base < 0 ? -1 : 1)).toFixed(2)}deg) translateY(${(w * -0.6).toFixed(2)}px)`;
      }
      for (const el of bdg) el.style.setProperty('--turn', `${(y * 0.12).toFixed(1)}deg`);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // bouncy reveals for the big section titles and short intros that start below the fold
    const sel = '.km-h2, .km-svc-intro, .km-num-intro, .km-studio-lead, .km-contact-h, .km-contact-intro, .km-stats li, .km-hook-foot';
    const els = [...document.querySelectorAll<HTMLElement>(`.km ${sel}`)].filter((e) => e.getBoundingClientRect().top > window.innerHeight * 0.95);
    els.forEach((e, i) => { e.classList.add('km-rv'); e.style.setProperty('--rd', `${(i % 4) * 70}ms`); });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    els.forEach((e) => io.observe(e));
    return () => { alive = false; cancelAnimationFrame(raf); io.disconnect(); els.forEach((e) => e.classList.remove('km-rv', 'is-in')); };
  }, []);
  return null;
}

/** Text-only sticker label: rotated pill that wobbles with scroll velocity (driven by <Playful />). */
export function Sticker({ children, r = -6, tone = 'red', className = '' }: { children: string; r?: number; tone?: 'red' | 'ink' | 'paper'; className?: string }) {
  return <span className={`km-stk km-lab is-${tone} ${className}`} data-r={r} style={{ transform: `rotate(${r}deg)` } as CSSProperties} aria-hidden>{children}</span>;
}

/** Small circular text badge that turns with the page. */
export function Badge({ text, className = '' }: { text: string; className?: string }) {
  const id = `km-bp-${useId().replace(/:/g, '')}`;
  return (
    <svg className={`km-badge ${className}`} viewBox="0 0 120 120" aria-hidden>
      <defs><path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
      <circle cx="60" cy="60" r="58" className="km-badge-bg" />
      <g className="km-badge-ring"><text className="km-badge-t"><textPath href={`#${id}`} startOffset="0" textLength="272" lengthAdjust="spacing">{text}</textPath></text></g>
      <path className="km-badge-ar" d="M46 74 74 46M54 46h20v20" fill="none" strokeWidth="3" />
    </svg>
  );
}

/* ───────── rolling type: letters ride a wave and bulge toward the edges as the band scrolls past ───────── */
export function RollType({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ls = [...el.querySelectorAll<HTMLElement>('.km-rl')];
    const n = ls.length;
    const still = reducedNow();
    let raf = 0;
    const fn = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -60 || r.top > vh + 60) return;
      const p = still ? 0.5 : clamp((vh - r.top) / (vh + r.height), 0, 1);
      const roll = (p - 0.5) * 2;
      ls.forEach((l, j) => {
        const x = n > 1 ? (j / (n - 1)) * 2 - 1 : 0;
        const ph = p * Math.PI * 2.4 + j * 0.42;
        const s = Math.sin(ph);
        const sy = 1 + 0.32 * x * x;
        l.style.transform = `translateY(${(s * 0.09).toFixed(3)}em) rotate(${(s * -5 + x * roll * 6).toFixed(2)}deg) scale(${(1 - 0.06 * x * x).toFixed(3)}, ${sy.toFixed(3)})`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(fn); };
    fn();
    if (!still) { window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on); }
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [text]);
  const words = text.split(' ');
  return (
    <p ref={ref} className={`km-roll ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="km-rw" aria-hidden>{[...w].map((c, j) => <span key={j} className="km-rl">{c}</span>)}</span>
      ))}
    </p>
  );
}

/* ───────── brand glyphs (lucide has none) ───────── */
const G = { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': true } as const;
const SOCIALS = [
  { n: 'Instagram', href: 'https://instagram.com/krumm.studio', g: (
    <svg {...G} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>) },
  { n: 'Behance', href: 'https://behance.net/krummstudio', g: (
    <svg {...G} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5h5.2a2.8 2.8 0 0 1 0 5.6H2.5zM2.5 12.1h6a3 3 0 0 1 0 6H2.5z" /><path d="M14.5 7h6" /><path d="M21.2 14.4h-6.8c0 3.6 5.4 3.8 6.3.7" /><path d="M14.4 14.4a3.4 3.4 0 0 1 6.8 0" /></svg>) },
  { n: 'Vimeo', href: 'https://vimeo.com/krummstudio', g: (
    <svg {...G} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.500 7.500c-.2 2.200-1.600 5-4.200 8.200-2.600 3.300-4.800 4.900-6.300 4.900-1 0-1.800-.9-2.400-2.800L7.100 12.600C6.600 10.800 6.100 9.800 5.500 9.800c-.2 0-.8.400-1.700 1.100L2.800 9.600 5.600 7.100c1.200-1.100 2.200-1.600 2.900-1.700 1.600-.2 2.600.9 2.900 3.300.4 2.600.6 4.200.8 4.800.4 1.800.9 2.700 1.500 2.700.5 0 1.100-.7 2-2 .9-1.300 1.300-2.400 1.400-3 .1-1.100-.3-1.600-1.400-1.600-.5 0-1.100.1-1.700.4 1.100-3.700 3.300-5.500 6.500-5.400 2.400.1 3.500 1.600 3.200 4.500z" /></svg>) },
  { n: 'LinkedIn', href: 'https://linkedin.com/company/krumm-studio', g: (
    <svg {...G} fill="currentColor"><rect x="3.5" y="9.5" width="3.6" height="11" /><circle cx="5.3" cy="5.4" r="2.1" /><path d="M10 9.5h3.4v1.6c.6-1.1 1.900-1.900 3.600-1.900 3.200 0 3.900 2.100 3.900 4.900v6.400h-3.600v-5.600c0-1.400-.1-2.700-1.700-2.700s-2 1.200-2 2.600v5.700H10z" /></svg>) },
];

const COLS: { h: string; links: { l: string; href: string }[] }[] = [
  { h: 'Explore', links: NAV.map((n) => ({ l: n.l, href: `#${n.id}` })) },
  { h: 'Studio', links: [
    { l: 'Careers', href: `mailto:${STUDIO.jobs}` },
    { l: 'Press kit', href: 'mailto:press@krumm.example?subject=Press%20kit' },
    { l: 'Visit us', href: 'https://maps.google.com/?q=Gumpendorfer+Stra%C3%9Fe+81+Wien' },
  ] },
];

export function Footer() {
  const [em, setEm] = useState('');
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', hour: '2-digit', minute: '2-digit', hour12: false });
    const t = () => setTime(f.format(new Date()));
    t();
    const id = window.setInterval(t, 20000);
    return () => window.clearInterval(id);
  }, []);
  const sub = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.trim())) { setBad(true); return; }
    setBad(false);
    setDone(true);
  };
  return (
    <footer className="km-foot" data-tone="light">
      <div className="km-foot-top">
        <div className="km-foot-mail">
          <p className="km-lab">New work, new ideas</p>
          <a className="km-foot-big" href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
          <div className="km-foot-soc" role="list" aria-label="Social media">
            {SOCIALS.map((s) => (
              <a key={s.n} role="listitem" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.n} title={s.n}>{s.g}</a>
            ))}
          </div>
        </div>
        <div className="km-foot-news">
          <p className="km-lab">Studio letter</p>
          <p className="km-foot-newst">One email a month: new films, type experiments and what we are reading. No spam, ever.</p>
          {done ? (
            <p className="km-foot-thanks" role="status"><b>Thank you.</b> The next letter goes to {em.trim()}.</p>
          ) : (
            <form onSubmit={sub} noValidate className={bad ? 'is-bad' : ''}>
              <label className="km-sr" htmlFor="km-news">Email address</label>
              <input id="km-news" type="email" value={em} onChange={(e) => { setEm(e.target.value); setBad(false); }} placeholder="you@studio.com" autoComplete="email" aria-invalid={bad} />
              <button type="submit" className="km-lab">Subscribe</button>
              {bad && <em className="km-err">Please enter a valid email address.</em>}
            </form>
          )}
        </div>
      </div>

      <div className="km-foot-cols">
        {COLS.map((c) => (
          <nav key={c.h} aria-label={c.h}>
            <p className="km-lab">{c.h}</p>
            <ul>{c.links.map((l) => <li key={l.l}><a href={l.href}>{l.l}</a></li>)}</ul>
          </nav>
        ))}
        <div><p className="km-lab">Studio</p><address>{STUDIO.street}<br />{STUDIO.city}<br /><a href={`tel:${STUDIO.phoneHref}`}>{STUDIO.phone}</a></address></div>
        <div><p className="km-lab">Hours</p><p>Mon–Fri, 9:30–18:30<br />Vienna now: {time}<br />Friday crit, 16:00</p></div>
      </div>

      <div className="km-foot-bar km-lab">
        <span>© 2026 Krumm Studio GmbH</span>
        <nav aria-label="Legal"><a href="#" onClick={(e) => e.preventDefault()}>Imprint</a><a href="#" onClick={(e) => e.preventDefault()}>Privacy</a><a href="#" onClick={(e) => e.preventDefault()}>Terms</a><a href="#" onClick={(e) => e.preventDefault()}>Cookies</a></nav>
        <span className="km-foot-mid">Bent on motion since {STUDIO.est}</span>
      </div>
    </footer>
  );
}
