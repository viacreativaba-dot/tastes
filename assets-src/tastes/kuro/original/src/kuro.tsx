'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BAR, BAR_TABS, CAFES, COFFEES, DAY_NAMES, DRINKS, FAQ, FREE_FROM, FREQ, GRINDS, GUIDES, HERO_PROPS, QUOTES, ROASTS, ROAST_COLOR, SHIP, SIZES, TASTES,
  type Coffee, type Taste,
} from './data';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const IMG = '/images/kuro';
const CUT = '/images/kuro/cut';
const eur = (n: number) => `€${n.toFixed(2)}`;
const priceOf = (c: Coffee, size: string) => Math.round(c.price * SIZES.find((s) => s.id === size)!.mult * 2) / 2;
const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
const beansFor = (c: Coffee) => (c.roast <= 1 ? 'beans-light' : c.roast <= 3 ? 'beans-mid' : 'beans-dark');

const NAV = [
  { id: 'process', l: 'Process' },
  { id: 'coffees', l: 'Coffees' },
  { id: 'bar', l: 'Bar' },
  { id: 'subscribe', l: 'Subscribe' },
  { id: 'cafes', l: 'Cafés' },
  { id: 'brew', l: 'Guides' },
];

type Line = { id: string; size: string; qty: number };

/* ───────── atoms ───────── */
function SecHead({ no, label }: { no: string; label: string }) {
  return (
    <div className="kr-sh" data-rv>
      <span>{no} /</span>
      <span>{label}</span>
    </div>
  );
}

function Social({ id }: { id: string }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (id === 'instagram') return <svg {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>;
  if (id === 'facebook') return <svg {...p}><path d="M14 8.5h2V5.5h-2.4C11.6 5.5 10.5 6.8 10.5 8.7V11H8.5v3h2v5.5h3V14h2.2l.5-3h-2.7V9c0-.3.2-.5.5-.5Z" /></svg>;
  if (id === 'youtube') return <svg {...p}><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5v-5Z" /></svg>;
  return <svg {...p}><path d="M14 4v10.2a3 3 0 1 1-3-3M14 4c.3 2.2 1.8 3.7 4 4" /></svg>;
}

function Tint({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img className={className} src={`${IMG}/${src}`} alt={alt} loading="lazy" decoding="async" />;
}

/* a floating cut-out; parallax and a slow bob are added in the page effect */
function Fl({ src, w, x, y, r = 0, sp = 1, z = 1 }: { src: string; w: number; x: number; y: number; r?: number; sp?: number; z?: number }) {
  return (
    <span className="kr-fl" data-sp={sp} style={{ left: `${x}%`, top: `${y}%`, width: `${w}vw`, zIndex: z }} aria-hidden>
      <img src={`${CUT}/${src}.webp`} alt="" loading="lazy" decoding="async" style={{ rotate: `${r}deg` }} />
    </span>
  );
}

/* ───────── header, menu, drawers ───────── */
function Header({ active, count, openBag, openMenu }: { active: string; count: number; openBag: () => void; openMenu: () => void }) {
  return (
    <header className="kr-head">
      <a href="#top" className="kr-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); }}>KURO <span>Coffee Roasters</span></a>
      <nav className="kr-head-c" aria-label="Sections">
        {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-on' : ''} onClick={(e) => { e.preventDefault(); go(n.id); }}>{n.l}</a>)}
      </nav>
      <div className="kr-head-r">
        <button type="button" className="kr-bagbtn" onClick={openBag} aria-label={`Open bag, ${count} items`}>Bag <b>{count}</b></button>
        <button type="button" className="kr-burger" onClick={openMenu} aria-label="Open menu"><i /><i /></button>
      </div>
    </header>
  );
}

function Menu({ open, close }: { open: boolean; close: () => void }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, close]);
  return (
    <div className={`kr-menu ${open ? 'is-on' : ''}`} aria-hidden={!open} role="dialog" aria-label="Menu">
      <div className="kr-menu-bar"><span>KURO Coffee Roasters</span><button type="button" onClick={close} tabIndex={open ? 0 : -1}>Close</button></div>
      <nav>
        {NAV.map((n, i) => <button key={n.id} type="button" tabIndex={open ? 0 : -1} onClick={() => { close(); setTimeout(() => go(n.id), 60); }}><small>0{i + 1}</small>{n.l}</button>)}
      </nav>
      <div className="kr-menu-foot"><p>Mula Mustafe Bašeskije 21, Sarajevo</p><p>hello@kuro.example · +387 33 444 210</p></div>
    </div>
  );
}

function BagDrawer({ lines, setLines, open, setOpen }: { lines: Line[]; setLines: (l: Line[]) => void; open: boolean; setOpen: (o: boolean) => void }) {
  const sub = lines.reduce((a, l) => a + priceOf(COFFEES.find((c) => c.id === l.id)!, l.size) * l.qty, 0);
  const ship = sub === 0 || sub >= FREE_FROM ? 0 : SHIP;
  const [done, setDone] = useState(false);
  const upd = (i: number, d: number) => setLines(lines.map((l, j) => (j === i ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0));
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [open, setOpen]);
  useEffect(() => { if (open) setDone(false); }, [open]);
  return (
    <>
      <div className={`kr-scrim ${open ? 'is-on' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`kr-drawer ${open ? 'is-on' : ''}`} aria-hidden={!open} aria-label="Your bag">
        <div className="kr-d-head"><h3>Your bag</h3><button type="button" onClick={() => setOpen(false)} aria-label="Close bag" tabIndex={open ? 0 : -1}>Close</button></div>
        {done ? <p className="kr-empty">Order placed. We roast on Tuesday and Friday and ship the day after. Thank you.</p> : lines.length === 0 ? <p className="kr-empty">Nothing here yet. Pick a coffee and add a bag.</p> : (
          <ul className="kr-d-list">
            {lines.map((l, i) => {
              const c = COFFEES.find((x) => x.id === l.id)!;
              return (
                <li key={l.id + l.size}>
                  <Tint src={`${beansFor(c)}.jpg`} alt="" className="kr-d-img" />
                  <div><b>{c.name}</b><span>{c.origin} · {SIZES.find((s) => s.id === l.size)!.label} · whole bean</span>
                    <div className="kr-qty"><button type="button" onClick={() => upd(i, -1)} aria-label="Less" tabIndex={open ? 0 : -1}>−</button><em>{l.qty}</em><button type="button" onClick={() => upd(i, 1)} aria-label="More" tabIndex={open ? 0 : -1}>+</button></div></div>
                  <strong>{eur(priceOf(c, l.size) * l.qty)}</strong>
                </li>
              );
            })}
          </ul>
        )}
        <div className="kr-d-foot">
          <dl><div><dt>Subtotal</dt><dd>{eur(sub)}</dd></div><div><dt>Shipping</dt><dd>{sub === 0 ? '–' : ship === 0 ? 'Free' : eur(ship)}</dd></div><div className="t"><dt>Total</dt><dd>{eur(sub + ship)}</dd></div></dl>
          {sub > 0 && sub < FREE_FROM && <p className="kr-hint">Add {eur(FREE_FROM - sub)} for free shipping.</p>}
          <button type="button" className="kr-pill" disabled={lines.length === 0} tabIndex={open ? 0 : -1} onClick={() => { setLines([]); setDone(true); }}>Check out</button>
        </div>
      </aside>
    </>
  );
}

function SubSheet({ open, setOpen, coffeeId, setCoffeeId }: { open: boolean; setOpen: (o: boolean) => void; coffeeId: string; setCoffeeId: (id: string) => void }) {
  const [size, setSize] = useState('500');
  const [grind, setGrind] = useState('filter');
  const [freq, setFreq] = useState('b');
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const c = COFFEES.find((x) => x.id === coffeeId)!;
  const f = FREQ.find((x) => x.id === freq)!;
  const g = GRINDS.find((x) => x.id === grind)!;
  const list = priceOf(c, size);
  const per = Math.round(list * (1 - f.off) * 100) / 100;
  const ship = per >= FREE_FROM ? 0 : SHIP;
  const month = ((per + ship) * 28) / f.days;
  const valid = /^\S+@\S+\.\S+$/.test(email);
  const first = new Date(Date.now() + 3 * 864e5).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const t = open ? 0 : -1;
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [open, setOpen]);
  const chg = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setDone(false); };
  return (
    <>
      <div className={`kr-scrim ${open ? 'is-on' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`kr-drawer kr-sheet ${open ? 'is-on' : ''}`} aria-hidden={!open} aria-label="Subscription builder">
        <div className="kr-d-head"><h3>Build your subscription</h3><button type="button" onClick={() => setOpen(false)} aria-label="Close" tabIndex={t}>Close</button></div>
        <div className="kr-sheet-body">
          <fieldset><legend><span>1</span>Coffee</legend>
            <ul className="kr-opts">{COFFEES.map((x) => <li key={x.id}><button type="button" tabIndex={t} className={coffeeId === x.id ? 'is-on' : ''} onClick={() => chg(setCoffeeId)(x.id)}><b>{x.name}</b><span>{x.origin} · {ROASTS[x.roast]}</span></button></li>)}</ul></fieldset>
          <fieldset><legend><span>2</span>Grind</legend>
            <ul className="kr-chipsrow">{GRINDS.map((x) => <li key={x.id}><button type="button" tabIndex={t} title={x.hint} className={grind === x.id ? 'is-on' : ''} onClick={() => chg(setGrind)(x.id)}>{x.label}</button></li>)}</ul></fieldset>
          <fieldset><legend><span>3</span>Bag size</legend>
            <ul className="kr-chipsrow">{SIZES.map((x) => <li key={x.id}><button type="button" tabIndex={t} className={size === x.id ? 'is-on' : ''} onClick={() => chg(setSize)(x.id)}>{x.label} <small>{eur(priceOf(c, x.id))}</small></button></li>)}</ul></fieldset>
          <fieldset><legend><span>4</span>How often</legend>
            <ul className="kr-chipsrow">{FREQ.map((x) => <li key={x.id}><button type="button" tabIndex={t} className={freq === x.id ? 'is-on' : ''} onClick={() => chg(setFreq)(x.id)}>{x.label} <small>save {Math.round(x.off * 100)}%</small></button></li>)}</ul></fieldset>
        </div>
        <div className="kr-sum" aria-live="polite">
          <p className="kr-sum-t"><b>{c.name}, {SIZES.find((s) => s.id === size)!.label}</b><span>{g.label} · {f.label.toLowerCase()}</span></p>
          <dl>
            <div><dt>List price</dt><dd className="kr-strike">{eur(list)}</dd></div>
            <div><dt>Subscriber price</dt><dd>{eur(per)}</dd></div>
            <div><dt>Shipping</dt><dd>{ship === 0 ? 'Free' : eur(ship)}</dd></div>
            <div className="t"><dt>Per delivery</dt><dd>{eur(per + ship)}</dd></div>
          </dl>
          <p className="kr-sum-m">About {eur(month)} a month. First box ships {first}.</p>
          {done ? <p className="kr-ok">You are in. We sent the details to {email}.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); if (valid) setDone(true); }}>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email" tabIndex={t} />
              <button type="submit" className="kr-pill" disabled={!valid} tabIndex={t}>Start subscription</button>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}

function ScrollUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      const foot = document.querySelector('footer');
      setShow(foot ? foot.getBoundingClientRect().top < window.innerHeight : false);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const C = 2 * Math.PI * 26;
  return (
    <>
      <div className="kr-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`kr-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' })}>
        <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="none" stroke="#d6d2ca" strokeWidth="2" /><circle cx="30" cy="30" r="26" fill="none" stroke="#151311" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 30 30)" /></svg>
        <span><ArrowUp size={18} strokeWidth={1.8} /></span>
      </button>
    </>
  );
}

/* ───────── hero: five coffees, split screen ───────── */
function Hero({ idx, setIdx, add, jump }: { idx: number; setIdx: (i: number) => void; add: (id: string, size: string) => void; jump: (i: number) => void }) {
  const [added, setAdded] = useState('');
  return (
    <section id="top" className="kr-hero" aria-label="Five KURO coffees">
      <h1 className="kr-sr">KURO Coffee Roasters, Sarajevo</h1>
      <div className="kr-hero-in">
        <div className="kr-hl" style={{ backgroundColor: DRINKS[0].tint }}>
          <p className="kr-hl-tag">KURO <span>Roasters</span></p>
          <div className="kr-props" aria-hidden>
            {HERO_PROPS.map((p) => <img key={p.src} className="kr-prop" data-p={p.src} src={`${CUT}/${p.src}.webp`} alt="" style={{ width: `${p.w}%`, left: `${p.pos[0][0]}%`, top: `${p.pos[0][1]}%` }} />)}
          </div>
          <div className="kr-cupbox">
            {DRINKS.map((d, i) => <img key={d.id} className="kr-cup" src={`${CUT}/${d.cup}.webp`} alt={i === idx ? `${d.name}, seen from above` : ''} aria-hidden={i !== idx} style={{ ['--cs' as string]: d.scale, opacity: i === 0 ? 1 : 0 }} />)}
          </div>
          <p className="kr-hl-credit" aria-hidden>43.8563° N, 18.4131° E</p>
        </div>
        <div className="kr-dots" role="tablist" aria-label="Coffees">
          {DRINKS.map((d, i) => <button key={d.id} type="button" role="tab" aria-selected={i === idx} aria-label={d.name} className={i === idx ? 'is-on' : ''} style={{ background: d.dot }} onClick={() => { setIdx(i); jump(i); }} />)}
        </div>
        <div className="kr-hr">
          <div className="kr-tx-stack">
            {DRINKS.map((d, i) => {
              const c = COFFEES.find((x) => x.id === d.coffee)!;
              return (
                <div key={d.id} className={`kr-tx ${i === idx ? 'is-cur' : ''}`} aria-hidden={i !== idx}>
                  <p className="kr-no"><b>0{i + 1}</b> / 0{DRINKS.length}</p>
                  <h2 className="kr-name">{d.name}</h2>
                  <p className="kr-txt">{d.text}</p>
                  <p className="kr-brewed">Brewed with {c.name}, {c.origin}. {ROASTS[c.roast]} roast.</p>
                  <p className="kr-price"><span>On the bar {eur(d.bar)}</span><span>250 g bag {eur(priceOf(c, '250'))}</span></p>
                  <button type="button" className="kr-tan" tabIndex={i === idx ? 0 : -1} onClick={() => { add(c.id, '250'); setAdded(d.id); setTimeout(() => setAdded(''), 1500); }}>{added === d.id ? 'Added' : 'Add to bag'}</button>
                </div>
              );
            })}
          </div>
          <button type="button" className="kr-down" onClick={() => go('process')} aria-label="Scroll to process"><span>Scroll</span><i /></button>
        </div>
      </div>
    </section>
  );
}

/* ───────── sliding words ───────── */
const WORDS = [
  { w: 'Roast →', k: '01', t: 'Roast', img: 'roast-man.jpg', p: 'Tuesday and Friday, on a Probat from 1974, 12 kg at a time. We drop the beans by colour, smell and sound, not by a timer.' },
  { w: 'Rest →', k: '02', t: 'Rest', img: 'beans-mid.jpg', p: 'The beans degas for four to six days, then go into the bag. Every bag carries its roast date and nothing ships after 21 days.' },
  { w: 'Grind →', k: '03', t: 'Grind', img: 'beans-dark.jpg', p: 'Whole bean, or ground for your brewer the day we pack it: espresso, moka and džezva, filter or French press.' },
  { w: 'Brew', k: '04', t: 'Brew', img: 'brew-v60.jpg', p: 'Ratios, temperatures and timings for four methods are in the guides below. Start at 1 : 16 and adjust by taste.' },
];

function Words() {
  return (
    <section id="process" className="kr-val">
      <div className="kr-val-head"><SecHead no="01" label="Process" /></div>
      <div className="kr-val-stage">
        {WORDS.map((w) => (
          <div key={w.k} className="kr-vitem">
            <div className="kr-vrow" aria-label={w.t}><span aria-hidden>{w.w}</span></div>
            <figure className="kr-vfig"><Tint src={w.img} alt={`${w.t}: ${w.p.slice(0, 40)}`} /></figure>
            <div className="kr-vtxt"><small>{w.k} / 04</small><h3>{w.t}</h3><p>{w.p}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── shop ───────── */
function Shop({ add, openSub }: { add: (id: string, size: string) => void; openSub: (id: string) => void }) {
  const [roasts, setRoasts] = useState<number[]>([]);
  const [tastes, setTastes] = useState<Taste[]>([]);
  const [proc, setProc] = useState('All');
  const [sort, setSort] = useState('roast');
  const [all, setAll] = useState(false);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [added, setAdded] = useState('');
  const list = useMemo(() => {
    const l = COFFEES.filter((c) => (roasts.length === 0 || roasts.includes(c.roast)) && (tastes.length === 0 || tastes.some((t) => c.tastes.includes(t))) && (proc === 'All' || c.process === proc));
    return [...l].sort((a, b) => (sort === 'price' ? a.price - b.price : sort === 'name' ? a.name.localeCompare(b.name) : a.roast - b.roast));
  }, [roasts, tastes, proc, sort]);
  const tog = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const reset = () => { setRoasts([]); setTastes([]); setProc('All'); };
  const dirty = roasts.length + tastes.length > 0 || proc !== 'All';
  const shown = all ? list : list.slice(0, 4);
  return (
    <section id="coffees" className="kr-sec">
      <SecHead no="02" label="Coffees" />
      <div className="kr-shop-top" data-rv>
        <h2 className="kr-h2">Eight coffees,<br />roasted this week.</h2>
        <div className="kr-filters">
          <div className="kr-f">
            <p className="kr-lab">Roast</p>
            <ul role="group" aria-label="Roast level" className="kr-chips">
              {ROASTS.map((r, i) => <li key={r}><button type="button" aria-pressed={roasts.includes(i)} className={roasts.includes(i) ? 'is-on' : ''} onClick={() => setRoasts(tog(roasts, i))}><i style={{ background: ROAST_COLOR[i] }} />{r}</button></li>)}
            </ul>
          </div>
          <div className="kr-f">
            <p className="kr-lab">Taste</p>
            <ul role="group" aria-label="Taste" className="kr-chips">
              {TASTES.map((t) => <li key={t}><button type="button" aria-pressed={tastes.includes(t)} className={tastes.includes(t) ? 'is-on' : ''} onClick={() => setTastes(tog(tastes, t))}>{t}</button></li>)}
            </ul>
          </div>
          <div className="kr-f kr-f-sel">
            <label><span className="kr-lab">Process</span><select value={proc} onChange={(e) => setProc(e.target.value)}><option>All</option><option>Washed</option><option>Natural</option><option>Honey</option></select></label>
            <label><span className="kr-lab">Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="roast">Light to dark</option><option value="price">Price</option><option value="name">Name</option></select></label>
          </div>
        </div>
      </div>
      <div className="kr-count"><p>{list.length} of {COFFEES.length} coffees</p>{dirty && <button type="button" onClick={reset}>Clear filters</button>}</div>
      {list.length === 0 ? <p className="kr-none">No coffee matches those filters. <button type="button" onClick={reset}>Clear filters</button></p> : (
        <ul className="kr-grid">
          {shown.map((c) => {
            const size = sizes[c.id] ?? '250';
            const key = c.id + size;
            const n = COFFEES.indexOf(c);
            return (
              <li key={c.id} className="kr-card">
                <div className="kr-card-img">
                  <img src={`${IMG}/${beansFor(c)}.jpg`} alt={`${c.name} beans, ${ROASTS[c.roast].toLowerCase()} roast`} loading="lazy" style={{ objectPosition: `${(n * 37) % 100}% ${(n * 53) % 100}%`, transform: `scale(${1.3 + (n % 3) * 0.2})` }} />
                  <i className="kr-dotr" style={{ background: ROAST_COLOR[c.roast] }} aria-hidden />
                  {c.tag && <em>{c.tag}</em>}
                </div>
                <div className="kr-card-h"><h3>{c.name}</h3><strong>{eur(priceOf(c, size))}</strong></div>
                <p className="kr-card-o">{c.origin} · {c.process} · {c.alt}</p>
                <p className="kr-card-n">{c.notes}</p>
                <div className="kr-card-f">
                  <div className="kr-seg" role="group" aria-label="Bag size">{SIZES.map((s) => <button key={s.id} type="button" className={size === s.id ? 'is-on' : ''} onClick={() => setSizes({ ...sizes, [c.id]: s.id })}>{s.label}</button>)}</div>
                  <button type="button" className="kr-pill kr-pill-sm" onClick={() => { add(c.id, size); setAdded(key); setTimeout(() => setAdded(''), 1400); }}>{added === key ? 'Added' : 'Add to bag'}</button>
                </div>
                <button type="button" className="kr-link" onClick={() => openSub(c.id)}>Subscribe to this coffee →</button>
              </li>
            );
          })}
        </ul>
      )}
      {list.length > 4 && <div className="kr-more"><button type="button" className="kr-pill" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `All coffees (${list.length})`}</button></div>}
    </section>
  );
}

/* ───────── on our bar ───────── */
function Bar() {
  const [tab, setTab] = useState<(typeof BAR_TABS)[number]>('Espresso');
  const ref = useRef<HTMLUListElement>(null);
  const prev = useRef(tab);
  useEffect(() => {
    if (prev.current === tab) return;
    prev.current = tab;
    if (calm() || !ref.current) return;
    gsap.fromTo(ref.current.children, { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1 });
  }, [tab]);
  return (
    <section id="bar" className="kr-sec kr-bar">
      <Fl src="leaf-green" w={14} x={-3} y={58} r={20} sp={0.7} />
      <Fl src="bean-3" w={5} x={86} y={30} r={80} sp={1.4} />
      <Fl src="cinnamon-b" w={18} x={86} y={72} r={-10} sp={0.9} />
      <Fl src="bean-7" w={4.6} x={8} y={14} r={20} sp={1.2} />
      <SecHead no="03" label="On our bar" />
      <div className="kr-bar-top" data-rv>
        <h2 className="kr-h2 kr-center">What we pour<br />at the counter.</h2>
        <div className="kr-tabs" role="tablist" aria-label="Menu">
          {BAR_TABS.map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : ''} onClick={() => setTab(t)}>{t}</button>)}
        </div>
      </div>
      <ul className="kr-cups3" ref={ref}>
        {BAR[tab].map((b, i) => (
          <li key={tab + b.name} className={`kr-bc kr-bc-${i}`}>
            <img src={`${CUT}/${b.cup}.webp`} alt={`${b.name}, seen from above`} loading="lazy" />
            <h3>{b.name}</h3>
            <p>{b.note}</p>
            <strong>{eur(b.price)}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── subscription CTA ───────── */
function SubBand({ open }: { open: () => void }) {
  return (
    <section id="subscribe" className="kr-sec kr-subband">
      <SecHead no="04" label="Subscribe" />
      <div className="kr-subband-in">
        <div className="kr-subband-l" data-rv>
          <h2 className="kr-h2">Fresh coffee<br />on repeat.</h2>
          <p className="kr-p">Roasted the week it ships, 10 to 15% off every bag, skip or cancel any time from one email. Pick a coffee, a grind and a rhythm, and watch the price change as you go.</p>
          <ul className="kr-perks"><li>Weekly, every 2 or every 4 weeks</li><li>Free shipping from {eur(FREE_FROM)}</li><li>Change the coffee whenever you like</li></ul>
          <button type="button" className="kr-pill" onClick={open}>Build your subscription</button>
        </div>
        <div className="kr-subband-r" aria-hidden>
          <img className="kr-sb-cup" src={`${CUT}/cup-espresso.webp`} alt="" loading="lazy" />
          <Fl src="bean-0" w={6} x={6} y={20} r={30} sp={1.3} />
          <Fl src="bean-4" w={4.6} x={80} y={72} r={140} sp={0.8} />
          <Fl src="cinnamon-a" w={16} x={66} y={4} r={-25} sp={1} />
          <Fl src="ground" w={9} x={2} y={74} sp={0.6} />
        </div>
      </div>
    </section>
  );
}

/* ───────── cafés: circle list ───────── */
const CAFE_IMG: Record<string, string> = { rostery: 'roast-man.jpg', marijin: 'cafe-window.jpg', mostar: 'mostar.jpg' };
function Cafes() {
  const [act, setAct] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [today, setToday] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const circ = useRef<HTMLDivElement>(null);
  useEffect(() => { const d = new Date(); setToday((d.getDay() + 6) % 7); setNow(d.getHours() * 60 + d.getMinutes()); }, []);
  const isOpen = (h: string) => { if (today === null || now === null) return null; const m = h.match(/(\d\d):(\d\d)–(\d\d):(\d\d)/); if (!m) return false; return now >= +m[1] * 60 + +m[2] && now < +m[3] * 60 + +m[4]; };
  const place = useCallback((i: number) => {
    const li = listRef.current?.children[i] as HTMLElement | undefined; const c = circ.current;
    if (!li || !c) return;
    const y = li.offsetTop + li.offsetHeight / 2 - c.offsetHeight / 2;
    if (calm()) gsap.set(c, { y }); else gsap.to(c, { y, duration: 0.7, ease: 'power3.out', overwrite: true });
  }, []);
  useEffect(() => { place(act); }, [act, openId, place]);
  useEffect(() => { const r = () => place(act); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, [act, place]);
  return (
    <section id="cafes" className="kr-sec">
      <SecHead no="05" label="Cafés" />
      <h2 className="kr-h2" data-rv>Three counters,<br />one roast.</h2>
      <div className="kr-wlist" data-rv>
        <ul ref={listRef}>
          {CAFES.map((c, i) => {
            const o = today === null ? null : isOpen(c.hours[today]);
            const open = openId === c.id;
            return (
              <li key={c.id} className={`kr-wrow-li ${act === i ? 'is-on' : ''} ${open ? 'is-open' : ''}`} onMouseEnter={() => setAct(i)}>
                <button type="button" className="kr-wrow" aria-expanded={open} onFocus={() => setAct(i)} onClick={() => { setAct(i); setOpenId(open ? null : c.id); }}>
                  <span className="kr-wrow-no">0{i + 1}</span>
                  <span className="kr-wrow-nm">{c.name}</span>
                  <span className="kr-wrow-pl">{c.area.split(',')[0]}</span>
                  <span className="kr-wrow-ky">{today === null ? c.hours[0] : c.hours[today]}{o !== null && <em className={o ? 'kr-open' : 'kr-closed'}>{o ? 'Open now' : 'Closed now'}</em>}</span>
                </button>
                <div className="kr-wdet" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
                  <div className="kr-wdet-in">
                    <div className="kr-wdet-t">
                      <img className="kr-wdet-img" src={`${IMG}/${CAFE_IMG[c.id]}`} alt={c.name} loading="lazy" />
                      <p>{c.note}</p>
                      <p className="kr-wdet-a">{c.area}<br />{c.phone}</p>
                    </div>
                    <dl className="kr-hours">{DAY_NAMES.map((d, j) => <div key={d} className={today === j ? 'is-today' : ''}><dt>{d.slice(0, 3)}</dt><dd>{c.hours[j]}</dd></div>)}</dl>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="kr-circle" ref={circ} aria-hidden>
          {CAFES.map((c, i) => <img key={c.id} className={act === i ? 'is-on' : ''} src={`${IMG}/${CAFE_IMG[c.id]}`} alt="" loading="lazy" />)}
        </div>
      </div>
    </section>
  );
}

/* ───────── brew guides ───────── */
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const GUIDE_IMG: Record<string, string> = { v60: 'brew-v60.jpg', moka: 'brew-moka.jpg', press: 'brew-press.jpg', dzezva: 'brew-dzezva.jpg' };
function GuideBody({ id }: { id: string }) {
  const g = GUIDES.find((x) => x.id === id)!;
  const [cups, setCups] = useState(2);
  const [secs, setSecs] = useState(0);
  const [run, setRun] = useState(false);
  const water = cups * (id === 'dzezva' ? 70 : id === 'moka' ? 60 : 250);
  const coffee = Math.round((water / g.ratio) * 10) / 10;
  useEffect(() => { if (!run) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [run]);
  return (
    <div className="kr-gb">
      <ol className="kr-gsteps">{g.steps.map((s, i) => <li key={i}><span>{i + 1}</span>{s}</li>)}</ol>
      <div className="kr-calc">
        <p className="kr-lab">Recipe for</p>
        <div className="kr-cups"><button type="button" onClick={() => setCups(Math.max(1, cups - 1))} aria-label="Fewer cups">−</button><b>{cups} {cups === 1 ? 'cup' : 'cups'}</b><button type="button" onClick={() => setCups(Math.min(8, cups + 1))} aria-label="More cups">+</button></div>
        <dl>
          <div><dt>Coffee</dt><dd>{coffee} g</dd></div><div><dt>Water</dt><dd>{water} ml</dd></div><div><dt>Ratio</dt><dd>1 : {g.ratio}</dd></div>
          <div><dt>Temperature</dt><dd>{g.temp}</dd></div><div><dt>Grind</dt><dd>{g.grind}</dd></div><div><dt>Total time</dt><dd>{fmt(g.time)}</dd></div>
        </dl>
        <div className="kr-timer">
          <b className={secs >= g.time ? 'is-done' : ''}>{fmt(secs)}</b>
          <button type="button" className="kr-pill kr-pill-sm" onClick={() => setRun(!run)}>{run ? 'Pause' : secs > 0 ? 'Resume' : 'Start timer'}</button>
          <button type="button" className="kr-pill kr-pill-sm kr-pill-quiet" onClick={() => { setRun(false); setSecs(0); }}>Reset</button>
        </div>
        <div className="kr-bar-p"><i style={{ width: `${Math.min(100, (secs / g.time) * 100)}%` }} /></div>
      </div>
    </div>
  );
}
function Brew() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="brew" className="kr-sec">
      <SecHead no="06" label="Brew guides" />
      <h2 className="kr-h2" data-rv>Four ways to<br />brew it well.</h2>
      <ul className="kr-guides" data-rv>
        {GUIDES.map((g, i) => {
          const o = open === g.id;
          return (
            <li key={g.id} className={`kr-guide ${o ? 'is-open' : ''}`}>
              <button type="button" className="kr-guide-b" aria-expanded={o} onClick={() => setOpen(o ? null : g.id)}>
                <span className="kr-wrow-no">0{i + 1}</span>
                <img src={`${IMG}/${GUIDE_IMG[g.id]}`} alt="" loading="lazy" />
                <span className="kr-guide-n">{g.name}</span>
                <span className="kr-guide-d">{g.blurb}</span>
                <span className="kr-guide-m">1 : {g.ratio} · {fmt(g.time)}</span>
                <span className="kr-plus" aria-hidden />
              </button>
              <div className="kr-wdet" style={{ gridTemplateRows: o ? '1fr' : '0fr' }}><div className="kr-wdet-in">{o && <GuideBody id={g.id} />}</div></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────── testimonial ───────── */
function Testimonial() {
  const [q, setQ] = useState(0);
  const cur = QUOTES[q];
  return (
    <section className="kr-sec kr-testi" aria-label="What customers say">
      <Fl src="cinnamon-a" w={18} x={46} y={-4} r={30} sp={0.8} />
      <Fl src="bean-2" w={5} x={92} y={66} r={50} sp={1.4} />
      <Fl src="leaf-fern" w={11} x={86} y={22} r={10} sp={0.7} />
      <Fl src="bean-9" w={4.4} x={44} y={88} r={180} sp={1.2} />
      <SecHead no="07" label="Said at the counter" />
      <div className="kr-testi-in">
        <img className="kr-testi-cup" src={`${CUT}/cup-big.webp`} alt="A cup of KURO coffee from above" loading="lazy" />
        <div className="kr-testi-r" data-rv>
          <h2 className="kr-h2">Let’s see what<br />others say.</h2>
          <blockquote key={q}><p>“{cur.text}”</p><cite>{cur.who}, {cur.role}</cite></blockquote>
          <div className="kr-avs" role="tablist" aria-label="Customers">
            {QUOTES.map((x, i) => <button key={x.who} type="button" role="tab" aria-selected={i === q} aria-label={x.who} className={i === q ? 'is-on' : ''} onClick={() => setQ(i)}><img src={`${IMG}/${x.av}.jpg`} alt="" loading="lazy" /></button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <section id="faq" className="kr-sec">
      <SecHead no="08" label="Questions" />
      <div className="kr-faq">
        <h2 className="kr-h2" data-rv>Good to know.</h2>
        <ul data-rv>
          {FAQ.map(([q, a], i) => (
            <li key={q} className={o === i ? 'is-open' : ''}>
              <button type="button" aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}><span>{q}</span><i className="kr-plus" aria-hidden /></button>
              <div className="kr-wdet" style={{ gridTemplateRows: o === i ? '1fr' : '0fr' }}><div className="kr-wdet-in"><p>{a}</p></div></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── hook bands ───────── */
function Bands() {
  return (
    <>
      <section className="kr-band" aria-label="Roasted this week">
        <img className="kr-band-img" src={`${IMG}/roast-tray.jpg`} alt="Freshly roasted beans in the cooling tray" loading="lazy" />
        <div className="kr-band-in">
          <small>Roasted Tuesday and Friday</small>
          <h2>This week’s roast,<br />not last year’s.</h2>
          <button type="button" className="kr-pill kr-pill-white" onClick={() => go('coffees')}>Shop coffees</button>
        </div>
      </section>
      <section className="kr-band2" aria-label="Public cupping">
        <div className="kr-band2-l" data-rv>
          <small>Every Saturday, 10:00</small>
          <h2>Come and taste<br />eight coffees.</h2>
          <p>Free public cupping at the roastery. No booking, no need to know anything. Bring a friend and a question.</p>
          <button type="button" className="kr-pill" onClick={() => go('cafes')}>Find a café</button>
        </div>
        <div className="kr-band2-r"><img src={`${IMG}/cafe-warm.jpg`} alt="A warm window table in a Sarajevo café" loading="lazy" /></div>
      </section>
    </>
  );
}

/* ───────── newsletter ───────── */
function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const valid = /^\S+@\S+\.\S+$/.test(email);
  const sub = (e: FormEvent) => { e.preventDefault(); if (valid) setDone(true); };
  return (
    <section className="kr-news" aria-label="Newsletter">
      <Fl src="bean-0" w={6.4} x={8} y={14} r={30} sp={1.5} />
      <Fl src="bean-3" w={5.4} x={20} y={74} r={120} sp={1} />
      <Fl src="leaf-green" w={15} x={-3} y={44} r={-20} sp={0.7} />
      <Fl src="cinnamon-b" w={16} x={74} y={6} r={20} sp={1.1} />
      <Fl src="bean-4" w={5} x={90} y={58} r={60} sp={1.6} />
      <Fl src="leaf-green" w={13} x={84} y={66} r={140} sp={0.6} />
      <Fl src="beans-scatter" w={11} x={44} y={74} r={0} sp={0.5} />
      <Fl src="bean-8" w={4.4} x={62} y={12} r={200} sp={1.3} />
      <Fl src="ground" w={9} x={30} y={-2} r={0} sp={0.8} />
      <div className="kr-news-in" data-rv>
        <h2 className="kr-h2 kr-center">Roast dates and recipes,<br />once a fortnight.</h2>
        <p className="kr-p kr-center">New coffees the day they are roasted, one brew recipe, and the Saturday cupping menu. Nothing else.</p>
        {done ? <p className="kr-ok kr-center">You are on the list. See you in two weeks.</p> : (
          <form onSubmit={sub} className="kr-nform">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email address" />
            <button type="submit" className="kr-pill" disabled={!valid}>Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ───────── footer ───────── */
function Foot() {
  const sh = (h: string[]) => `Mon to Fri ${h[0]} · Sat ${h[5]} · Sun ${h[6]}`;
  return (
    <footer className="kr-foot">
      <div className="kr-foot-grid">
        <div className="kr-foot-brand">
          <p className="kr-foot-logo">KURO <span>Coffee Roasters</span></p>
          <p>Small-batch roastery in Sarajevo. Roasting Tuesday and Friday on a Probat from 1974.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>{[['Coffees', 'coffees'], ['On our bar', 'bar'], ['Subscribe', 'subscribe'], ['Brew guides', 'brew']].map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>{l}</a></li>)}</ul>
        </div>
        <div>
          <h4>Cafés</h4>
          <ul className="kr-foot-cafes">{CAFES.map((c) => <li key={c.id}><b>{c.name}</b><span>{c.area}</span><span>{c.phone}</span></li>)}</ul>
        </div>
        <div>
          <h4>Hours</h4>
          <ul className="kr-foot-cafes">{CAFES.map((c) => <li key={c.id}><b>{c.name.split(',')[0]}</b><span>{sh(c.hours)}</span></li>)}</ul>
        </div>
        <div>
          <h4>Follow</h4>
          <ul className="kr-socials">{['instagram', 'facebook', 'youtube', 'tiktok'].map((s) => <li key={s}><a href="#top" aria-label={s} onClick={(e) => e.preventDefault()}><Social id={s} /></a></li>)}</ul>
          <p className="kr-foot-m">hello@kuro.example</p>
        </div>
      </div>
      <div className="kr-legal">
        <p>© 2026 KURO Coffee Roasters d.o.o., Sarajevo</p>
        <p><a href="#top" onClick={(e) => e.preventDefault()}>Privacy</a><a href="#top" onClick={(e) => e.preventDefault()}>Terms</a><a href="#top" onClick={(e) => e.preventDefault()}>Cookies</a><span>Site by pastetaste</span></p>
      </div>
    </footer>
  );
}

/* ───────── page ───────── */
export function Kuro() {
  const root = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [bag, setBag] = useState(false);
  const [menu, setMenu] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [subId, setSubId] = useState('antigua');
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState('');
  const flat = useRef<((i: number, instant?: boolean) => void) | null>(null);
  const jumpRef = useRef<(i: number) => void>(() => {});
  const add = useCallback((id: string, size: string) => {
    setLines((ls) => { const i = ls.findIndex((l) => l.id === id && l.size === size); return i >= 0 ? ls.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, size, qty: 1 }]; });
    setBag(true);
  }, []);
  const openSub = useCallback((id?: string) => { if (id) setSubId(id); setSubOpen(true); }, []);
  const closeMenu = useCallback(() => setMenu(false), []);
  const count = lines.reduce((a, l) => a + l.qty, 0);

  // hero: in flat mode (mobile, reduced motion) the poses follow idx
  useEffect(() => { flat.current?.(idx); }, [idx]);

  useEffect(() => {
    const el = root.current; if (!el) return;
    const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s, el);
    const mm = gsap.matchMedia();
    const N = DRINKS.length;
    const cups = q<HTMLImageElement>('.kr-cup');
    const props = q<HTMLImageElement>('.kr-prop');
    const hl = el.querySelector('.kr-hl') as HTMLElement;
    const vw = () => window.innerWidth;

    const cupPose = (i: number, cur: number) => (i < cur ? { yPercent: -135, rotation: -55, autoAlpha: 0, scale: 0.9 } : i > cur ? { yPercent: 135, rotation: 55, autoAlpha: 0, scale: 0.9 } : { yPercent: 0, rotation: 0, autoAlpha: 1, scale: 1 });
    const propSet = (i: number) => props.map((p) => { const d = HERO_PROPS.find((h) => h.src === p.dataset.p)!; return { p, v: { left: `${d.pos[i][0]}%`, top: `${d.pos[i][1]}%`, rotation: d.pos[i][2] } }; });
    cups.forEach((c, i) => gsap.set(c, cupPose(i, 0)));
    props.forEach((p) => gsap.set(p, { xPercent: -50, yPercent: -50 }));
    propSet(0).forEach(({ p, v }) => gsap.set(p, v));

    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)' }, (c) => {
      const { motion, wide } = c.conditions as { motion: boolean; wide: boolean };
      const pin = motion && wide;
      if (motion) el.classList.add('is-anim');
      if (pin) el.classList.add('is-pin');

      /* hero */
      if (pin) {
        const dist = () => window.innerHeight * 0.85 * (N - 1);
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        for (let i = 0; i < N - 1; i++) {
          tl.to(cups[i], { yPercent: -135, rotation: -55, scale: 0.9, autoAlpha: 0, duration: 1, ease: 'power2.inOut' }, i);
          tl.fromTo(cups[i + 1], { yPercent: 135, rotation: 55, scale: 0.9, autoAlpha: 0 }, { yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1, ease: 'power2.inOut' }, i);
          tl.to(hl, { backgroundColor: DRINKS[i + 1].tint, duration: 1 }, i);
          propSet(i + 1).forEach(({ p, v }) => tl.to(p, { ...v, duration: 1, ease: 'power1.inOut' }, i));
        }
        ScrollTrigger.create({
          animation: tl, trigger: '.kr-hero', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.5, anticipatePin: 1, id: 'kr-hero',
          snap: { snapTo: 1 / (N - 1), directional: false, inertia: false, duration: { min: 0.2, max: 0.55 }, ease: 'power2.inOut', delay: 0.05 },
          onUpdate: (s) => setIdx(Math.round(s.progress * (N - 1))),
        });
        jumpRef.current = (i: number) => {
          const st = ScrollTrigger.getById('kr-hero'); if (!st) return;
          window.scrollTo({ top: st.start + (i / (N - 1)) * (st.end - st.start), behavior: 'auto' });
        };
      } else {
        const dur = motion ? 1.1 : 0;
        flat.current = (i, instant) => {
          const d = instant ? 0 : dur;
          cups.forEach((cp, j) => gsap.to(cp, { ...cupPose(j, i), duration: d, ease: 'power3.inOut', overwrite: true }));
          gsap.to(hl, { backgroundColor: DRINKS[i].tint, duration: d, ease: 'none', overwrite: true });
          propSet(i).forEach(({ p, v }) => gsap.to(p, { ...v, duration: d ? d * 1.1 : 0, ease: 'power2.inOut', overwrite: true }));
        };
        jumpRef.current = () => {};
      }

      if (!motion) return;

      /* entry */
      gsap.from('.kr-hl-tag, .kr-down', { autoAlpha: 0, duration: 1, delay: 0.3 });

      /* reveals */
      q('[data-rv]').forEach((n) => gsap.from(n, { autoAlpha: 0, y: 28, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%', once: true } }));

      /* process: sliding words while the picture wipes to the next */
      if (wide) {
        const items = q('.kr-vitem');
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.kr-val', start: 'top top', end: '+=300%', pin: true, scrub: 0.6, anticipatePin: 1 } });
        items.forEach((it, i) => {
          const r = it.querySelector('.kr-vrow') as HTMLElement; const fig = it.querySelector('.kr-vfig') as HTMLElement; const tx = it.querySelector('.kr-vtxt') as HTMLElement;
          if (i > 0) { gsap.set(fig, { clipPath: 'inset(100% 0 0 0)' }); gsap.set(tx, { autoAlpha: 0, y: 24 }); }
          tl.fromTo(r, { x: () => (i === 0 ? vw() * 0.06 : vw()) }, { x: () => -r.scrollWidth, ease: 'none', duration: 1 }, i);
          if (i > 0) {
            tl.to(items[i - 1].querySelector('.kr-vtxt'), { autoAlpha: 0, y: -16, duration: 0.08, ease: 'none' }, i - 0.12);
            tl.to(fig, { clipPath: 'inset(0% 0 0 0)', duration: 0.12, ease: 'power2.inOut' }, i - 0.08);
            tl.to(tx, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'none' }, i + 0.02);
          }
        });
        tl.to({}, { duration: 0.01 });
      } else {
        q('.kr-vitem').forEach((it) => gsap.fromTo(it.querySelector('.kr-vrow'), { x: vw() * 0.2 }, { x: -vw() * 0.2, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: true } }));
      }

      /* shop cards and bar cups rise */
      q('.kr-bc').forEach((n, i) => gsap.from(n, { y: 90 + i * 20, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.kr-cups3', start: 'top 85%', once: true } }));
      q('.kr-card').forEach((n, i) => gsap.from(n, { y: 40, autoAlpha: 0, duration: 0.8, delay: (i % 4) * 0.07, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 94%', once: true } }));

      /* big cup + subscription cup move */
      gsap.fromTo('.kr-testi-cup', { xPercent: -14, rotation: -25 }, { xPercent: 4, rotation: 18, ease: 'none', scrollTrigger: { trigger: '.kr-testi', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.kr-sb-cup', { rotation: -30, yPercent: 8 }, { rotation: 25, yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.kr-subband', start: 'top bottom', end: 'bottom top', scrub: true } });

      /* floating pieces: parallax with scroll plus a slow bob */
      q('.kr-fl').forEach((f, i) => {
        const sp = parseFloat(f.dataset.sp || '1');
        const host = (f.closest('section') as HTMLElement) || f;
        gsap.fromTo(f, { y: 90 * sp }, { y: -110 * sp, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
        const im = f.querySelector('img');
        if (im) gsap.to(im, { y: 10 + (i % 3) * 4, x: (i % 2 ? -6 : 6), duration: 3 + (i % 4) * 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });

      /* hook band parallax */
      q('.kr-band-img').forEach((b) => gsap.fromTo(b, { yPercent: -10, scale: 1.12 }, { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      gsap.fromTo('.kr-band2-r img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.kr-band2', start: 'top bottom', end: 'bottom 40%', scrub: true } });
    });

    // active section in the header (always on)
    const navST = NAV.map((n) => ScrollTrigger.create({ trigger: `#${n.id}`, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) setActive(n.id); } }));
    const heroST = ScrollTrigger.create({ trigger: '#top', start: 'top top', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) setActive(''); } });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(t); window.removeEventListener('load', onLoad); navST.forEach((s) => s.kill()); heroST.kill(); mm.revert(); el.classList.remove('is-anim', 'is-pin'); flat.current = null; };
  }, []);

  return (
    <div className="kr" ref={root}>
      <ScrollUI />
      <Header active={active} count={count} openBag={() => setBag(true)} openMenu={() => setMenu(true)} />
      <Menu open={menu} close={closeMenu} />
      <BagDrawer lines={lines} setLines={setLines} open={bag} setOpen={setBag} />
      <SubSheet open={subOpen} setOpen={setSubOpen} coffeeId={subId} setCoffeeId={setSubId} />
      <main>
        <Hero idx={idx} setIdx={setIdx} add={add} jump={(i) => jumpRef.current(i)} />
        <Words />
        <Shop add={add} openSub={(id) => openSub(id)} />
        <Bar />
        <SubBand open={() => openSub()} />
        <Cafes />
        <Brew />
        <Testimonial />
        <Faq />
        <Bands />
        <Newsletter />
      </main>
      <Foot />
    </div>
  );
}
