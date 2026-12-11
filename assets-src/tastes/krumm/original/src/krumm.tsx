'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from 'react';
import { BUDGETS, CLIENTS, HERO_ROWS, IMG, INDEX, NAV, NEEDS, SERVICES, STATEMENT, STATS, STUDIO, TAGS, TEAM, WHEN, WORK, type Entry, type Tag } from './data';
import { Badge, Footer, Playful, RollType, ScrollUI, Sticker } from './extras';

/* ───────── helpers ───────── */
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const expo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(n).padStart(2, '0');
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const MOBILE = '(max-width: 760px)';

function useMedia(q: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const set = () => setM(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, [q]);
  return m;
}
const useReduced = () => useMedia('(prefers-reduced-motion: reduce)');

/** Runs fn now and on every scroll / resize, at most once per frame. Returns the cleanup. */
function scrollLoop(fn: () => void) {
  let raf = 0;
  const on = () => {
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; fn(); });
  };
  fn();
  window.addEventListener('scroll', on, { passive: true });
  window.addEventListener('resize', on);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', on);
    window.removeEventListener('resize', on);
  };
}

function useViennaTime() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return t || '--:--:--';
}

/** Black-and-white photo on a neutral grey block, so a missing file never shows as a broken image. */
function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [state, setState] = useState<'wait' | 'in' | 'gone'>('wait');
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth ? 'in' : 'gone');
  }, []);
  return (
    <span className={`km-photo ${className ?? ''}`}>
      {state !== 'gone' && (
        <img ref={ref} src={`${IMG}/${src}`} alt={alt} draggable={false} className={state === 'in' ? 'is-in' : ''} onLoad={() => setState('in')} onError={() => setState('gone')} />
      )}
    </span>
  );
}

function Arrow({ dir = 'r' }: { dir?: 'r' | 'l' | 'u' | 'd' | 'ne' }) {
  const rot = { r: 0, d: 90, l: 180, u: 270, ne: -45 }[dir];
  return (
    <svg className="km-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

/* ───────── bent type ─────────
   Every letter sits on the inside of a vertical cylinder and the camera sits on its axis,
   so letters near the screen edges come closer and grow, the ones in the middle shrink:
   the barrel-warp of the poster, but live text. Scroll spins the cylinder (rows in opposite directions). */
type WarpProps = {
  rows: string[];
  sep?: string;
  /** cylinder radius (= perspective) as a share of the box width, at progress 0 and 1 */
  depth: [number, number];
  /** how far the rows travel over the whole progress, in box widths */
  spin: number;
  track: RefObject<HTMLElement | null>;
  /** pin: progress through a tall pinned section; pass: progress while the band crosses the viewport */
  mode: 'pin' | 'pass';
  intro?: boolean;
  className?: string;
};
const REPS = 5;
const GROW = 0.035;

function WarpType({ rows, sep = '  ', depth, spin, track, mode, intro, className }: WarpProps) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const [ready, setReady] = useState(false);
  const units = rows.map((r) => `${r}${sep}`);
  const sig = units.join('|');
  const [d0, d1] = depth;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const letters = [...el.querySelectorAll<HTMLElement>('.km-wl')];
    const meas = [...el.querySelectorAll<HTMLElement>('.km-wm')];
    const n = letters.length;
    const base = new Float64Array(n);
    const row = new Int16Array(n);
    const hidden = new Uint8Array(n);
    let L: number[] = [];
    let W = 1, fs = 1;
    let t = 0, k = intro && !reduced ? 0 : 1, start = 0, raf = 0, alive = true, laid = false;

    const layout = () => {
      W = el.clientWidth;
      const H = el.clientHeight;
      fs = parseFloat(getComputedStyle(el).fontSize) || 100;
      const per = meas.map((m) => {
        const kids = [...m.children] as HTMLElement[];
        return { pos: kids.map((c) => [c.offsetLeft, c.offsetWidth] as const), U: m.offsetWidth || 1 };
      });
      L = per.map((p) => p.U * REPS);
      const lh = meas[0]?.offsetHeight || fs * 0.8;
      const rc = rows.length;
      letters.forEach((l, j) => {
        const r = Number(l.dataset.r), rep = Number(l.dataset.k), i = Number(l.dataset.i);
        const [x, w] = per[r].pos[i];
        row[j] = r;
        base[j] = rep * per[r].U + x + w / 2 - per[r].U * (0.5 + 0.27 * r);
        // letters are drawn at 2x and scaled down, so Chrome rasterizes them sharp even where the bend magnifies them
        l.style.left = `${(W / 2 - l.offsetWidth / 2).toFixed(1)}px`;
        l.style.top = `${(H / 2 + (r - (rc - 1) / 2) * lh - l.offsetHeight / 2).toFixed(1)}px`;
      });
      laid = true;
    };

    const progress = () => {
      const tr = track.current;
      if (!tr) return 0;
      const r = tr.getBoundingClientRect();
      const vh = window.innerHeight;
      if (mode === 'pin') {
        const span = r.height - vh;
        return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
      }
      return clamp((vh - r.top) / (vh + r.height), 0, 1);
    };

    const draw = () => {
      if (!laid) return;
      const b = el.getBoundingClientRect();
      if (b.bottom < -40 || b.top > window.innerHeight + 40) return;
      const e = expo(k);
      const target = W * lerp(d0, d1, reduced ? 0 : t);
      const P = lerp(W * 5, target, e);
      const sp = (reduced ? 0 : t * spin * W) + (1 - e) * W * 0.45;
      el.style.perspective = `${P.toFixed(1)}px`;
      const lim = W / 2 + fs * 1.8;
      for (let j = 0; j < n; j++) {
        const r = row[j];
        const Lr = L[r];
        let a = base[j] + (r % 2 ? -sp : sp);
        a = ((a % Lr) + Lr) % Lr;
        if (a > Lr / 2) a -= Lr;
        // screen x: flat spacing plus a little growth toward the edges
        const q = a / P;
        const X = a * (1 + GROW * q * q);
        const l = letters[j];
        if (Math.abs(X) > lim) {
          if (!hidden[j]) { l.style.visibility = 'hidden'; hidden[j] = 1; }
          continue;
        }
        if (hidden[j]) { l.style.visibility = ''; hidden[j] = 0; }
        const th = Math.atan(X / P);
        const c = Math.cos(th);
        // the cylinder stretches a letter by 1/cos² sideways and 1/cos upward; pre-squeeze x so mostly the height bulges
        const sx = (1 + 3 * GROW * q * q) * c * c * 0.5;
        l.style.transform = `translateZ(${P.toFixed(1)}px) rotateY(${(-th).toFixed(4)}rad) translateZ(${(-P).toFixed(1)}px) scale(${sx.toFixed(4)}, 0.5)`;
      }
    };

    const tick = (now: number) => {
      if (!alive) return;
      if (!start) start = now;
      k = clamp((now - start) / 1900, 0, 1);
      t = progress();
      draw();
      raf = k < 1 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; t = progress(); draw(); });
    };

    const go = () => {
      if (!alive) return;
      layout();
      t = progress();
      setReady(true);
      if (k < 1) raf = requestAnimationFrame(tick);
      else draw();
    };
    if (document.fonts?.status === 'loaded') go();
    else document.fonts.ready.then(go);

    const ro = new ResizeObserver(() => { if (laid) { layout(); draw(); } });
    ro.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
    // rows are captured through `sig`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig, d0, d1, spin, mode, intro, reduced, track]);

  const ch = (c: string) => (c === ' ' ? ' ' : c);
  return (
    <div ref={box} className={`km-warp ${ready ? 'is-ready' : ''} ${className ?? ''}`} aria-hidden>
      {units.map((u, r) => (
        <span key={`m-${r}-${u}`} className="km-wm">
          {[...u].map((c, i) => <span key={i}>{ch(c)}</span>)}
        </span>
      ))}
      {units.map((u, r) =>
        Array.from({ length: REPS }, (_, rep) =>
          [...u].map((c, i) => (c === ' ' ? null : (
            <span key={`${u}-${r}-${rep}-${i}`} className="km-wl" data-r={r} data-k={rep} data-i={i}>{c}</span>
          ))),
        ),
      )}
    </div>
  );
}

/* ───────── header ───────── */
type Tone = 'hero' | 'light';
function Header() {
  const [tone, setTone] = useState<Tone>('hero');
  const [open, setOpen] = useState(false);
  const time = useViennaTime();
  useEffect(() => scrollLoop(() => {
    let t: Tone = 'light';
    document.querySelectorAll<HTMLElement>('.km [data-tone]').forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top <= 28 && r.bottom > 28) t = s.dataset.tone as Tone;
    });
    setTone(t);
  }), []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open]);
  return (
    <header className={`km-head is-${tone} ${open ? 'is-open' : ''}`}>
      <a href="#top" className="km-head-brand km-lab" onClick={() => setOpen(false)}>
        <b>Krumm Studio</b>
        <span>Motion &amp; identity</span>
      </a>
      <nav className="km-head-nav km-lab" aria-label="Sections">
        {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.l}</a>)}
      </nav>
      <p className="km-head-time km-lab">
        <span>Vienna {time}</span>
        <span>{STUDIO.coords}</span>
      </p>
      <button type="button" className="km-head-menu km-lab" aria-expanded={open} aria-controls="km-menu" onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <div id="km-menu" className="km-menu" aria-hidden={!open}>
        <nav aria-label="Menu">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <small className="km-lab">{pad(i + 1)}</small>{n.l}
            </a>
          ))}
        </nav>
        <p className="km-lab">{STUDIO.email}<br />{STUDIO.phone}<br />Vienna {time}</p>
      </div>
    </header>
  );
}

/* ───────── hero ───────── */
function Hero() {
  const sec = useRef<HTMLElement>(null);
  const fig = useRef<HTMLElement>(null);
  const tall = useMedia(MOBILE);
  useEffect(() => scrollLoop(() => {
    const s = sec.current, f = fig.current;
    if (!s || !f) return;
    const r = s.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    f.style.setProperty('--t', (span > 0 ? clamp(-r.top / span, 0, 1) : 0).toFixed(4));
  }), []);
  return (
    <section ref={sec} id="top" className="km-hero" data-tone="hero">
      <div className="km-hero-stick">
        <h1 className="km-sr">Krumm, a motion and identity studio in Vienna. Bent on motion.</h1>
        <WarpType
          rows={tall ? HERO_ROWS.tall : HERO_ROWS.wide}
          depth={tall ? [0.42, 0.33] : [0.28, 0.22]}
          spin={tall ? 1.5 : 0.85}
          track={sec}
          mode="pin"
          intro
          className="km-hero-type"
        />
        <figure ref={fig} className="km-hero-photo">
          <Photo src="hero.jpg" alt="Lea Hofbauer, founder of Krumm, sitting in the studio and laughing" />
        </figure>
        <div className="km-hero-foot km-lab">
          <p><span className="km-wide-only">Pictured: </span>Lea Hofbauer, founder<br /><span className="km-wide-only">In the studio, </span>October 2026</p>
          <a href="#work">Scroll to bend <Arrow dir="d" /></a>
          <p><span className="km-wide-only">{STUDIO.street}<br /></span>{STUDIO.city}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── statement ───────── */
function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = useMemo(() => STATEMENT.split(' ').map((w) => ({ t: w.replace(/\*/g, ''), acc: w.includes('*') })), []);
  useEffect(() => scrollLoop(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    el.style.setProperty('--p', clamp((vh * 0.9 - r.top) / (r.height + vh * 0.35), 0, 1).toFixed(4));
  }), []);
  return (
    <section className="km-intro" data-tone="light" aria-label="About the studio">
      <Sticker r={-6} className="km-pos-in">{`Since ${STUDIO.est}`}</Sticker>
      <div className="km-intro-side">
        <p className="km-lab">(01) Studio</p>
        <dl className="km-facts">
          <div><dt className="km-lab">Founded</dt><dd>{STUDIO.est}, Vienna</dd></div>
          <div><dt className="km-lab">People</dt><dd>{STUDIO.people}, nine languages</dd></div>
          <div><dt className="km-lab">Working</dt><dd>Europe, mostly by train</dd></div>
        </dl>
      </div>
      <p ref={ref} className="km-intro-text" style={vars({ '--n': words.length })}>
        {words.map((w, i) => (
          <span key={i} className={w.acc ? 'is-acc' : ''} style={vars({ '--i': i })}>{w.t}{' '}</span>
        ))}
      </p>
    </section>
  );
}

/* ───────── work drum ───────── */
function Work() {
  const [tag, setTag] = useState<Tag | 'All'>('All');
  const list = useMemo(() => WORK.filter((w) => tag === 'All' || w.tags.includes(tag)), [tag]);
  const n = list.length;
  const sec = useRef<HTMLElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(0);
  const reduced = useReduced();
  const cur = list[Math.min(act, n - 1)];

  useEffect(() => {
    const rows = [...(drum.current?.querySelectorAll<HTMLElement>('.km-row') ?? [])];
    return scrollLoop(() => {
      const s = sec.current, d = drum.current;
      if (!s || !d) return;
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -40 || r.top > vh + 40) return;
      const span = r.height - vh;
      const t = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
      const p = t * (n - 1);
      const W = d.clientWidth;
      const wide = !window.matchMedia(MOBILE).matches;
      const rowH = rows[0]?.offsetHeight || 100;
      const step = wide ? 0.42 : 0.46;
      const R = rowH / step;
      const gMin = wide ? W * 0.03 : 0, gMax = wide ? W * 0.25 : 0;
      const a = clamp(Math.round(p), 0, n - 1);
      const loop = n >= 5;
      rows.forEach((el, i) => {
        let dl = i - p;
        if (loop) dl = ((((dl + n / 2) % n) + n) % n) - n / 2;
        const phi = dl * step;
        const fade = loop ? clamp((n / 2 - Math.abs(dl)) / 1.1, 0, 1) : 1;
        if (Math.abs(phi) > 1.5 || fade <= 0) { el.style.visibility = 'hidden'; return; }
        el.style.visibility = '';
        el.style.transform = `translateZ(${(-R).toFixed(1)}px) rotateX(${(-phi).toFixed(4)}rad) translateZ(${R.toFixed(1)}px)`;
        const o = smooth(clamp(1 - Math.abs(dl), 0, 1));
        el.style.setProperty('--gap', `${(gMin + (gMax - gMin) * o).toFixed(1)}px`);
        el.style.opacity = (clamp(1.12 - Math.abs(phi) * 0.5, 0.25, 1) * fade).toFixed(3);
        el.classList.toggle('is-on', i === a);
      });
      if (strip.current) strip.current.style.transform = `translateY(${((-p * 100) / n).toFixed(3)}%)`;
      setAct(a);
    });
  }, [n, tag]);

  const pos = (i: number) => {
    const s = sec.current;
    if (!s) return 0;
    const top = s.getBoundingClientRect().top + window.scrollY;
    return top + (n > 1 ? (i / (n - 1)) * (s.offsetHeight - window.innerHeight) : 0);
  };
  const goTo = (i: number) => window.scrollTo({ top: pos(clamp(i, 0, n - 1)) + 1, behavior: reduced ? 'auto' : 'smooth' });
  const pick = (t: Tag | 'All') => {
    if (t === tag) return;
    window.scrollTo({ top: pos(0) + 1, behavior: 'instant' });
    setAct(0);
    setTag(t);
  };

  return (
    <section ref={sec} id="work" className="km-work" data-tone="light" style={vars({ '--n': n })}>
      <div className="km-work-stick">
        <div className="km-work-top">
          <p className="km-lab">(02) Selected work <span className="km-grey">{pad(n)} of {pad(WORK.length)}</span></p>
          <div className="km-filter" role="group" aria-label="Filter work by discipline">
            {(['All', ...TAGS] as const).map((t) => (
              <button key={t} type="button" className="km-lab" aria-pressed={tag === t} onClick={() => pick(t)}>
                {t}<sup>{t === 'All' ? WORK.length : WORK.filter((w) => w.tags.includes(t)).length}</sup>
              </button>
            ))}
          </div>
        </div>

        <div className="km-work-win" aria-hidden>
          <div ref={strip} className="km-work-strip">
            {list.map((w) => <Photo key={`${tag}-${w.id}`} src={w.img} alt="" />)}
          </div>
        </div>

        <div ref={drum} className="km-drum">
          {list.map((w, i) => (
            <button key={`${tag}-${w.id}`} type="button" className="km-row" style={vars({ '--d': i })} onClick={() => goTo(i)} aria-label={`${w.a} ${w.b}: ${w.client}, ${w.year}`}>
              <span className="km-row-a">{w.a}</span>
              <span className="km-row-img"><Photo src={w.img} alt={w.alt} /></span>
              <span className="km-row-b">{w.b}</span>
            </button>
          ))}
        </div>

        <div className="km-work-meta">
          <div className="km-work-info" key={`${tag}-${cur.id}`} aria-live="polite">
            <p className="km-lab"><b>{cur.client}</b> <span className="km-grey">{cur.year}</span></p>
            <p className="km-work-text">{cur.text}</p>
          </div>
          <div className="km-work-ctl">
            <p className="km-lab km-work-tags">{cur.tags.join(' / ')}</p>
            <p className="km-work-count"><b>{pad(Math.min(act, n - 1) + 1)}</b>/{pad(n)}</p>
            <button type="button" className="km-sq" aria-label="Previous project" disabled={act <= 0} onClick={() => goTo(act - 1)}><Arrow dir="u" /></button>
            <button type="button" className="km-sq" aria-label="Next project" disabled={act >= n - 1} onClick={() => goTo(act + 1)}><Arrow dir="d" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── services ───────── */
function Services() {
  const [act, setAct] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="services" className="km-svc" data-tone="light">
      <div className="km-svc-head">
        <p className="km-lab">(03) Services</p>
        <h2 className="km-h2">What we bend</h2>
        <Sticker r={5} tone="ink" className="km-pos-sv">Mixed, never matched</Sticker>
        <p className="km-svc-intro">Six disciplines under one roof, usually mixed. Most projects start as an identity and end up moving.</p>
      </div>
      <div className="km-svc-grid">
        <div className="km-svc-drum" aria-hidden>
          <div className="km-svc-words">
            {SERVICES.map((s, i) => (
              <span key={s.key} className={i === act ? 'is-on' : ''}><span>{s.key}</span></span>
            ))}
          </div>
          <p className="km-lab km-svc-num">{pad(act + 1)} / {pad(SERVICES.length)}</p>
        </div>
        <ul className="km-svc-list" onPointerLeave={() => setAct((a) => (open ?? a))}>
          {SERVICES.map((s, i) => (
            <li key={s.key} className={open === i ? 'is-open' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setAct(i); }}>
              <button type="button" aria-expanded={open === i} aria-controls={`km-svc-${i}`} onFocus={() => setAct(i)} onClick={() => { setOpen((o) => (o === i ? null : i)); setAct(i); }}>
                <span className="km-lab">{pad(i + 1)}</span>
                <b>{s.name}</b>
                <i aria-hidden />
              </button>
              <div id={`km-svc-${i}`} className="km-svc-panel" role="region" aria-label={s.name}>
                <div>
                  <p className="km-svc-line">{s.line}</p>
                  <ul className="km-svc-items">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="km-lab km-svc-meta"><span>Typical timeline {s.time}</span><span>{s.from}</span></p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── numbers + clients ───────── */
function Count({ n }: { n: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.textContent = '0';
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = clamp((now - t0) / 1500, 0, 1);
        el.textContent = String(Math.round(n * expo(k)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = String(n); };
  }, [n]);
  return <b ref={ref}>{n}</b>;
}

function Numbers() {
  return (
    <section className="km-num" data-tone="light" aria-label="Numbers and clients">
      <div className="km-num-head">
        <p className="km-lab">(04) In numbers</p>
        <Badge text="BENT ON MOTION · SINCE 2013 · VIENNA ·" className="km-pos-bd" />
        <p className="km-num-intro">Independent since {STUDIO.est}. No holding company, no outsourcing: everything is designed, animated and drawn in one room in Mariahilf.</p>
      </div>
      <ul className="km-stats">
        {STATS.map((s) => (
          <li key={s.l}>
            <Count n={s.n} />
            <span>{s.l}</span>
          </li>
        ))}
      </ul>
      <div className="km-clients-head">
        <p className="km-lab">Clients, a selection</p>
        <p className="km-lab km-grey">{CLIENTS.length} of 96</p>
      </div>
      <ul className="km-clients">
        {CLIENTS.map((c) => (
          <li key={c.name}><b>{c.name}</b><span className="km-lab">{c.s}</span></li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── studio ───────── */
function Studio() {
  const fig = useRef<HTMLElement>(null);
  useEffect(() => scrollLoop(() => {
    const f = fig.current;
    if (!f) return;
    const r = f.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    f.style.setProperty('--y', clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1).toFixed(4));
  }), []);
  return (
    <section id="studio" className="km-studio" data-tone="light">
      <div className="km-studio-head">
        <p className="km-lab">(05) The studio</p>
        <h2 className="km-h2">Fourteen people<br />in one long room</h2>
        <Sticker r={-5} className="km-pos-st">Friday crit, 16:00</Sticker>
      </div>
      <div className="km-studio-grid">
        <figure ref={fig} className="km-studio-fig">
          <p className="km-lab km-studio-cap"><span>{STUDIO.street}, 2nd floor</span><span>Friday crit, 16:00</span></p>
          <Photo src="studio.jpg" alt="The Krumm team around a long table covered in printouts, tall windows behind" className="km-studio-photo" />
          <p className="km-lab km-studio-cap"><span>Former piano factory, Mariahilf</span><span>Photo: Tomás Ferreira</span></p>
        </figure>
        <div className="km-studio-copy">
          <p className="km-studio-lead">We work in one room on the second floor of an old piano factory. Designers sit next to animators, the type desk is at the back, and every Friday at four the whole studio crits the week on the big screen.</p>
          <ul className="km-team" aria-label="Team">
            {TEAM.map((t) => (
              <li key={t.name}><b>{t.name}</b><span>{t.role}</span><em className="km-lab">Since {t.since}</em></li>
            ))}
          </ul>
          <p className="km-team-more">And eight designers, animators and producers.</p>
          <a className="km-hire" href={`mailto:${STUDIO.jobs}?subject=Senior%20motion%20designer`}>
            <span><span className="km-lab">Hiring</span>Senior motion designer, full-time, Vienna</span>
            <Arrow dir="ne" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── index ───────── */
type SortKey = 'year' | 'project' | 'disc';
const SORTS: { k: SortKey; l: string }[] = [{ k: 'year', l: 'Year' }, { k: 'project', l: 'Name' }, { k: 'disc', l: 'Discipline' }];

function Index() {
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: 'year', dir: -1 });
  const [open, setOpen] = useState<number | null>(null);
  const rows = useMemo(() => [...INDEX].sort((a: Entry, b: Entry) => {
    const x = a[sort.k], y = b[sort.k];
    const c = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
    return c * sort.dir || a.no - b.no;
  }), [sort]);
  const by = (k: SortKey) => setSort((s) => (s.k === k ? { k, dir: s.dir === 1 ? -1 : 1 } : { k, dir: k === 'year' ? -1 : 1 }));
  return (
    <section id="index" className="km-index" data-tone="light">
      <div className="km-index-head">
        <h2 className="km-h2 km-index-h">Index</h2>
        <Sticker r={4} tone="ink" className="km-pos-ix">96 and counting</Sticker>
        <div className="km-index-ctl">
          <p className="km-lab">(06) Every project, 2019–2026</p>
          <div className="km-sort" role="group" aria-label="Sort projects">
            {SORTS.map((s) => (
              <button key={s.k} type="button" className="km-lab" aria-pressed={sort.k === s.k} onClick={() => by(s.k)}>
                {s.l}
                {sort.k === s.k && <Arrow dir={sort.dir === 1 ? 'u' : 'd'} />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <ul className="km-rows">
        <li className="km-rows-head km-lab" aria-hidden>
          <span>No.</span><span>Project</span><span>Client</span><span>Discipline</span><span>City</span><span>Year</span><span />
        </li>
        {rows.map((e) => (
          <li key={e.no} className={open === e.no ? 'is-open' : ''}>
            <button type="button" aria-expanded={open === e.no} aria-controls={`km-ix-${e.no}`} onClick={() => setOpen((o) => (o === e.no ? null : e.no))}>
              <span className="km-lab">{pad(e.no)}</span>
              <b>{e.project}</b>
              <span className="km-rows-client">{e.client}</span>
              <span>{e.disc}</span>
              <span className="km-rows-city">{e.city}</span>
              <span className="km-rows-year">{e.year}</span>
              <i aria-hidden />
            </button>
            <div id={`km-ix-${e.no}`} className="km-rows-panel" role="region" aria-label={e.project}>
              <div>
                <p>{e.text}</p>
                <p className="km-lab"><span className="km-grey">Credits</span> {e.credits}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── contact ───────── */
type Brief = { name: string; email: string; company: string; needs: string[]; budget: string; when: string; msg: string };
const EMPTY: Brief = { name: '', email: '', company: '', needs: [], budget: BUDGETS[1], when: WHEN[1], msg: '' };

function Contact() {
  const band = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef(0);
  const tall = useMedia(MOBILE);
  const [f, setF] = useState<Brief>(EMPTY);
  const [err, setErr] = useState<Partial<Record<keyof Brief, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const set = <K extends keyof Brief>(k: K, v: Brief[K]) => {
    setF((o) => ({ ...o, [k]: v }));
    if (err[k]) setErr((e) => ({ ...e, [k]: undefined }));
  };
  const toggle = (x: string) => set('needs', f.needs.includes(x) ? f.needs.filter((y) => y !== x) : [...f.needs, x]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Partial<Record<keyof Brief, string>> = {};
    if (!f.name.trim()) x.name = 'Tell us who you are.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) x.email = 'We need an email address we can answer.';
    if (!f.needs.length) x.needs = 'Pick at least one discipline.';
    if (f.msg.trim().length < 20) x.msg = 'A couple of sentences, please (20 characters or more).';
    setErr(x);
    const first = (Object.keys(x) as (keyof Brief)[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-f="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    timer.current = window.setTimeout(() => setState('done'), 1100);
  };
  const reset = () => { setF(EMPTY); setErr({}); setState('idle'); };

  return (
    <section id="contact" className="km-contact" data-tone="light">
      <div ref={band} className="km-contact-band">
        <p className="km-sr">Let’s bend something.</p>
        <WarpType rows={tall ? ['Let’s bend', 'something'] : ['Let’s bend something']} depth={tall ? [0.34, 0.26] : [0.3, 0.22]} spin={tall ? 1.4 : 0.9} track={band} mode="pass" className="km-contact-type" />
      </div>
      <div className="km-contact-grid">
        <div className="km-contact-side">
          <p className="km-lab">(07) Contact</p>
          <h2 className="km-contact-h">Start a project</h2>
          <Sticker r={-4} tone="ink" className="km-pos-ct">Reply in 2 days</Sticker>
          <p className="km-contact-intro">Tell us what you are making. We answer every brief within two working days, usually with questions and a rough timeline.</p>
          <dl className="km-contact-dl">
            <div><dt className="km-lab">New work</dt><dd><a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a></dd></div>
            <div><dt className="km-lab">Phone</dt><dd><a href={`tel:${STUDIO.phoneHref}`}>{STUDIO.phone}</a></dd></div>
            <div><dt className="km-lab">Studio</dt><dd>{STUDIO.street}<br />{STUDIO.city}</dd></div>
            <div><dt className="km-lab">Jobs</dt><dd><a href={`mailto:${STUDIO.jobs}`}>{STUDIO.jobs}</a></dd></div>
          </dl>
        </div>

        {state === 'done' ? (
          <div className="km-done" role="status">
            <p className="km-lab">Brief received</p>
            <p className="km-done-h">Thanks, {f.name.trim().split(' ')[0]}.</p>
            <p className="km-done-t">Lea or Jonas will reply to <b>{f.email.trim()}</b> within two working days.</p>
            <dl className="km-done-dl">
              <div><dt className="km-lab">Disciplines</dt><dd>{f.needs.join(', ')}</dd></div>
              <div><dt className="km-lab">Budget</dt><dd>{f.budget}</dd></div>
              <div><dt className="km-lab">Timing</dt><dd>{f.when}</dd></div>
              {f.company.trim() && <div><dt className="km-lab">Company</dt><dd>{f.company.trim()}</dd></div>}
            </dl>
            <button type="button" className="km-ghost km-lab" onClick={reset}>Send another brief</button>
          </div>
        ) : (
          <form ref={form} className="km-form" onSubmit={submit} noValidate>
            <label className={`km-field ${err.name ? 'is-bad' : ''}`}>
              <span className="km-lab">Name *</span>
              <input data-f="name" value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" aria-invalid={!!err.name} />
              {err.name && <em className="km-err">{err.name}</em>}
            </label>
            <label className={`km-field ${err.email ? 'is-bad' : ''}`}>
              <span className="km-lab">Email *</span>
              <input data-f="email" type="email" value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" aria-invalid={!!err.email} />
              {err.email && <em className="km-err">{err.email}</em>}
            </label>
            <label className="km-field">
              <span className="km-lab">Company</span>
              <input value={f.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" />
            </label>
            <label className="km-field">
              <span className="km-lab">Timing</span>
              <select value={f.when} onChange={(e) => set('when', e.target.value)}>
                {WHEN.map((w) => <option key={w}>{w}</option>)}
              </select>
            </label>
            <fieldset className={`km-field km-wide ${err.needs ? 'is-bad' : ''}`}>
              <legend className="km-lab">What do you need? *</legend>
              <div className="km-chips">
                {NEEDS.map((x, i) => (
                  <button key={x} type="button" data-f={i === 0 ? 'needs' : undefined} aria-pressed={f.needs.includes(x)} onClick={() => toggle(x)}>{x}</button>
                ))}
              </div>
              {err.needs && <em className="km-err">{err.needs}</em>}
            </fieldset>
            <fieldset className="km-field km-wide">
              <legend className="km-lab">Budget</legend>
              <div className="km-chips" role="radiogroup" aria-label="Budget">
                {BUDGETS.map((b) => (
                  <button key={b} type="button" role="radio" aria-checked={f.budget === b} onClick={() => set('budget', b)}>{b}</button>
                ))}
              </div>
            </fieldset>
            <label className={`km-field km-wide ${err.msg ? 'is-bad' : ''}`}>
              <span className="km-lab">About the project * <span className="km-grey">{f.msg.trim().length} / 20+</span></span>
              <textarea data-f="msg" rows={4} value={f.msg} onChange={(e) => set('msg', e.target.value)} aria-invalid={!!err.msg} placeholder="What it is, who it is for, and when it needs to be out." />
              {err.msg && <em className="km-err">{err.msg}</em>}
            </label>
            <button type="submit" className="km-submit km-wide" disabled={state === 'sending'}>
              <span>{state === 'sending' ? 'Sending…' : 'Send the brief'}</span>
              <Arrow dir="ne" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ───────── hooks: short statement + CTA between sections ───────── */
function HookRoll() {
  return (
    <section className="km-hook km-hook-paper" data-tone="light" aria-label="Call to action">
      <Sticker r={-7} tone="ink" className="km-pos-hk1">Fresh frames</Sticker>
      <RollType text="Stills are just slow films." />
      <div className="km-hook-foot">
        <p>Send us a logo that sits still. We send back one that doesn’t.</p>
        <a className="km-cta" href="#contact">Get it moving <Arrow dir="ne" /></a>
      </div>
    </section>
  );
}

function HookWarp() {
  const band = useRef<HTMLDivElement>(null);
  const tall = useMedia(MOBILE);
  return (
    <section className="km-hook km-hook-ink" data-tone="light" aria-label="Call to action">
      <Sticker r={6} tone="red" className="km-pos-hk2">Six weeks, usually</Sticker>
      <div ref={band} className="km-hook-band">
        <p className="km-sr">Make it move.</p>
        <WarpType rows={tall ? ['Make it', 'move'] : ['Make it move']} depth={tall ? [0.34, 0.26] : [0.3, 0.22]} spin={tall ? 1.3 : 0.9} track={band} mode="pass" className="km-hook-type" />
      </div>
      <div className="km-hook-foot">
        <p>Identity, titles, social packs, one team. Tell us what is standing still.</p>
        <a className="km-cta is-paper" href="#contact">Start a project <Arrow dir="ne" /></a>
      </div>
    </section>
  );
}

function HookJoin() {
  return (
    <section className="km-hook km-hook-red" data-tone="light" aria-label="Join the studio">
      <Sticker r={-5} tone="paper" className="km-pos-hk3">Type desk, at the back</Sticker>
      <RollType text="Pull up a chair." />
      <div className="km-hook-foot">
        <p>Fourteen people, one long room, a crit every Friday at four. We are hiring a senior motion designer.</p>
        <a className="km-cta is-paper" href={`mailto:${STUDIO.jobs}?subject=Senior%20motion%20designer`}>See the role <Arrow dir="ne" /></a>
      </div>
    </section>
  );
}

export function Krumm() {
  return (
    <div className="km">
      <ScrollUI />
      <Playful />
      <Header />
      <main>
        <Hero />
        <Statement />
        <HookRoll />
        <Work />
        <Services />
        <HookWarp />
        <Numbers />
        <Studio />
        <HookJoin />
        <Index />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
