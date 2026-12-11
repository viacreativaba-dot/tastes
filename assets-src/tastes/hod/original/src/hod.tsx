'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AWARDS, BUDGETS, FIRM, IMG, KINDS, NAV, PARTNERS, PROJECTS, QUOTE, ROSTER, SERVICES, SOCIALS, STATS, SUBJECTS,
  TIMELINE, VALUES, VALUE_IMG, VALUE_WORD,
  type Kind, type Project, type SectionId, type Subject,
} from './data';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
const src = (f: string) => `${IMG}/${f}`;

/* ───────── small atoms ───────── */
const Words = ({ text, className }: { text: string; className?: string }) => (
  <span className={className} aria-label={text}>
    {text.split(' ').map((w, i) => (<span key={i} className="hd-w" aria-hidden>{w}{' '}</span>))}
  </span>
);

const Pill = ({ href, children, onClick, tone = 'paper' }: { href?: string; children: ReactNode; onClick?: () => void; tone?: 'paper' | 'white' }) =>
  href ? <a className={`hd-pill is-${tone}`} href={href} onClick={onClick}>{children}</a> : <button type="button" className={`hd-pill is-${tone}`} onClick={onClick}>{children}</button>;

function SecHead({ no, label }: { no: string; label: string }) {
  return (
    <div className="hd-sh" data-rv>
      <span>{no} /</span>
      <span>{label}</span>
    </div>
  );
}

function Social({ id }: { id: string }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (id === 'instagram') return <svg {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>;
  if (id === 'linkedin') return <svg {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="2.5" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.5 1-2 2-2s2 .7 2 2.2V16" /></svg>;
  if (id === 'pinterest') return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M11 9.5c1.8-.8 3.6.4 3.3 2.2-.3 1.9-1.6 3-2.6 2.6-.9-.4-.8-1.6-.3-3.3L10 17.5" /></svg>;
  return <svg {...p}><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" /></svg>;
}

/* ───────── scroll progress + back to top ───────── */
function ScrollUI() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      const foot = document.querySelector('.hd footer');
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
      <div className="hd-prog" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>
      <button type="button" className={`hd-top ${show ? 'is-on' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#d6d3cc" strokeWidth="2" />
          <circle cx="30" cy="30" r="26" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 30 30)" />
        </svg>
        <span><ArrowUp size={18} strokeWidth={1.6} /></span>
      </button>
    </>
  );
}

/* ───────── header + mobile menu ───────── */
function Header({ active, onMenu }: { active: SectionId | ''; onMenu: () => void }) {
  return (
    <header className="hd-head">
      <a href="#top" className="hd-head-l" aria-label="hod architects, top">HOD ARCHITECTS&copy;</a>
      <nav className="hd-head-c" aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-on' : ''} aria-current={active === n.id ? 'true' : undefined}>{n.label}</a>
        ))}
      </nav>
      <a href="#contact" className="hd-head-r">START A PROJECT</a>
      <button type="button" className="hd-head-btn" onClick={onMenu} aria-haspopup="dialog">MENU</button>
    </header>
  );
}

function Menu({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener('keydown', k); };
  }, [onClose]);
  const jump = (id: string) => { onClose(); setTimeout(() => go(id), 30); };
  return (
    <div className="hd-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="hd-menu-bar">
        <span>HOD ARCHITECTS&copy;</span>
        <button type="button" onClick={onClose} autoFocus>CLOSE</button>
      </div>
      <nav>
        {NAV.map((n, i) => (
          <button key={n.id} type="button" onClick={() => jump(n.id)}><small>{String(i + 1).padStart(2, '0')}</small>{n.label}</button>
        ))}
      </nav>
      <div className="hd-menu-foot">
        <a href={`tel:${FIRM.tel}`}>{FIRM.phone}</a>
        <a href={`mailto:${FIRM.studio}`}>{FIRM.studio}</a>
        <span>{FIRM.street}, {FIRM.floor}<br />{FIRM.city}</span>
      </div>
    </div>
  );
}

/* ───────── works: circle list ───────── */
function Works({ onOpen }: { onOpen: (id: string) => void }) {
  const [filter, setFilter] = useState<Kind | 'All'>('All');
  const list = useMemo(() => PROJECTS.filter((p) => filter === 'All' || p.kind === filter), [filter]);
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const hover = useRef(false);
  const ul = useRef<HTMLUListElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const cur = list.find((p) => p.id === activeId) ?? list[0];

  // move the circle to the active row
  useEffect(() => {
    const c = circle.current; const u = ul.current;
    if (!c || !u || !cur) return;
    const row = u.querySelector<HTMLElement>(`[data-id="${cur.id}"]`);
    if (!row) return;
    const y = row.offsetTop + row.offsetHeight / 2 - c.offsetHeight / 2;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) gsap.set(c, { y }); else gsap.to(c, { y, duration: 0.7, ease: 'power3.out', overwrite: true });
  }, [cur, list]);

  // scroll chooses the active row when the pointer isn't over the list
  useEffect(() => {
    const u = ul.current; if (!u) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hd-wrow-li').forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => { if (s.isActive && !hover.current) setActiveId(li.dataset.id!); } });
      });
    }, u);
    const t = setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => { ctx.revert(); clearTimeout(t); };
  }, [list]);

  return (
    <section id="works" className="hd-works">
      <SecHead no="02" label="SELECTED WORKS" />
      <div className="hd-works-top" data-rv>
        <h2 className="hd-h2">Six buildings we would<br />show you first.</h2>
        <div className="hd-chips" role="group" aria-label="Filter works by type">
          {(['All', ...KINDS] as const).map((k) => (
            <button key={k} type="button" aria-pressed={filter === k} className={filter === k ? 'is-on' : ''} onClick={() => { setFilter(k); setActiveId((PROJECTS.find((p) => k === 'All' || p.kind === k) ?? PROJECTS[0]).id); }}>
              {k}<sup>{k === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.kind === k).length}</sup>
            </button>
          ))}
        </div>
      </div>
      <div className="hd-wlist" onMouseLeave={() => { hover.current = false; }}>
        <div className="hd-circle" ref={circle} aria-hidden>
          {PROJECTS.map((p) => (<img key={p.id} src={src(p.img)} alt="" loading="lazy" className={cur?.id === p.id ? 'is-on' : ''} style={{ objectPosition: p.pos }} />))}
        </div>
        <ul ref={ul} aria-live="polite">
          {list.map((p) => (
            <li key={p.id} data-id={p.id} className={`hd-wrow-li ${cur?.id === p.id ? 'is-on' : ''}`}>
              <button type="button" className="hd-wrow" onMouseEnter={() => { hover.current = true; setActiveId(p.id); }} onFocus={() => setActiveId(p.id)} onClick={() => onOpen(p.id)} aria-label={`Open project: ${p.name}`}>
                <span className="hd-wrow-no">{p.no}</span>
                <span className="hd-wrow-nm">{p.name}</span>
                <span className="hd-wrow-pl">{p.place}</span>
                <span className="hd-wrow-ky">{p.kind}, {p.year}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="hd-wcount">Showing {list.length} of {PROJECTS.length}. Click a title to open the project.</p>
      </div>
    </section>
  );
}

/* ───────── project view (panel with sliding name row) ───────── */
function ProjectView({ id, tick, onClose, onStep, onContact }: { id: string; tick: number; onClose: () => void; onStep: (d: 1 | -1) => void; onContact: () => void }) {
  const [shown, setShown] = useState<string | null>(null);
  const sweep = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const target = PROJECTS[idx];
  const p = PROJECTS.find((x) => x.id === shown) ?? target;

  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener('keydown', k); };
  }, [onClose]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) { setShown(id); panel.current?.scrollTo(0, 0); return; }
    const s = sweep.current; const r = row.current;
    if (!s || !r) return;
    const tl = gsap.timeline();
    gsap.set(s, { autoAlpha: 1, clipPath: 'inset(100% 0 0 0)' });
    gsap.set(r, { x: () => window.innerWidth * 0.55 });
    tl.to(s, { clipPath: 'inset(0% 0 0 0)', duration: 0.65, ease: 'power4.inOut' })
      .to(r, { x: () => -r.scrollWidth * 0.5, duration: 1.5, ease: 'none' }, 0)
      .call(() => { setShown(id); panel.current?.scrollTo(0, 0); }, undefined, 0.7)
      .to(s, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power4.inOut' }, 0.8)
      .set(s, { autoAlpha: 0 });
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const rowText = Array.from({ length: 4 }, () => target.name).join('  /  ');
  return (
    <div className="hd-pv-wrap" role="dialog" aria-modal="true" aria-label={`Project: ${p.name}`}>
      <div className="hd-pv" ref={panel} data-ready={shown ? '1' : undefined}>
        <div className="hd-pv-bar">
          <span>{p.no} / {String(PROJECTS.length).padStart(2, '0')}</span>
          <span className="hd-pv-bar-n">{p.name}</span>
          <button type="button" onClick={onClose} autoFocus>CLOSE</button>
        </div>
        <div className="hd-pv-hero"><img src={src(p.img)} alt={`${p.name}, ${p.place}`} style={{ objectPosition: p.pos }} /></div>
        <div className="hd-pv-body">
          <div className="hd-pv-title">
            <p className="hd-pv-kind">{p.kind} &middot; {p.year}</p>
            <h2>{p.name}</h2>
            <p className="hd-pv-sum">{p.summary}</p>
          </div>
          <dl className="hd-pv-meta">
            {([['Place', p.place], ['Client', p.client], ['Area', p.area], ['Status', p.status], ['Lead', p.lead]] as const).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <div className="hd-pv-text">
            {p.body.map((t, i) => <p key={i}>{t}</p>)}
            <p className="hd-pv-scope"><b>Scope</b> {p.scope.join(', ')}</p>
            <p className="hd-pv-scope"><b>Team</b> {p.team}</p>
          </div>
        </div>
        <div className="hd-pv-foot">
          <button type="button" className="hd-pv-next" onClick={() => onStep(1)}>
            <small>NEXT PROJECT</small><span>{next.name}</span>
          </button>
          <div className="hd-pv-foot-r">
            <button type="button" className="hd-link" onClick={() => onStep(-1)}>Previous</button>
            <Pill onClick={onContact}>Start a similar project</Pill>
          </div>
        </div>
      </div>
      <div className="hd-sweep" ref={sweep} aria-hidden>
        <div className="hd-sweep-row" ref={row}>{rowText}</div>
      </div>
    </div>
  );
}

/* ───────── enquiry form ───────── */
function Enquiry() {
  const [subject, setSubject] = useState<Subject>('New building');
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') ?? '').trim(); const email = String(f.get('email') ?? '').trim(); const msg = String(f.get('msg') ?? '').trim();
    const er: Record<string, string> = {};
    if (name.length < 2) er.name = 'Please add your name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) er.email = 'Please enter a valid email.';
    if (msg.length < 10) er.msg = 'Tell us a little more, at least a sentence.';
    setErr(er);
    if (Object.keys(er).length === 0) setDone(name.split(' ')[0]);
  };
  const to = subject === 'Press' ? FIRM.press : subject === 'Careers' ? FIRM.jobs : FIRM.budget;
  return (
    <section id="contact" className="hd-contact">
      <SecHead no="08" label="PROJECT ENQUIRY" />
      <div className="hd-contact-grid">
        <div className="hd-contact-l" data-rv>
          <h2 className="hd-h2">Tell us about<br />the site.</h2>
          <p className="hd-p">Partners read every enquiry within two working days. Send a street address and one sentence, that is enough to begin.</p>
          <ul className="hd-addr">
            <li><small>STUDIO</small>{FIRM.street}, {FIRM.floor}<br />{FIRM.city}</li>
            <li><small>CALL</small><a href={`tel:${FIRM.tel}`}>{FIRM.phone}</a><br />{FIRM.hours}</li>
            <li><small>WRITE</small><a href={`mailto:${to}`}>{to}</a></li>
          </ul>
        </div>
        {done ? (
          <div className="hd-done" role="status" data-rv>
            <h3>Thank you, {done}.</h3>
            <p>Your enquiry ({subject.toLowerCase()}) is with the partners. Expect a reply from {to} within two working days.</p>
            <button type="button" className="hd-link" onClick={() => { setDone(null); setErr({}); }}>Send another</button>
          </div>
        ) : (
          <form className="hd-form" onSubmit={submit} noValidate data-rv>
            <fieldset>
              <legend>I would like to talk about</legend>
              <div className="hd-chips">
                {SUBJECTS.map((s) => (<button key={s} type="button" aria-pressed={subject === s} className={subject === s ? 'is-on' : ''} onClick={() => setSubject(s)}>{s}</button>))}
              </div>
            </fieldset>
            <div className="hd-f2">
              <label>Name<input name="name" autoComplete="name" aria-invalid={!!err.name} placeholder="Your name" />{err.name && <em role="alert">{err.name}</em>}</label>
              <label>Email<input name="email" type="email" autoComplete="email" aria-invalid={!!err.email} placeholder="you@example.com" />{err.email && <em role="alert">{err.email}</em>}</label>
            </div>
            <label>Budget
              <select name="budget" defaultValue={BUDGETS[4]}>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
            </label>
            <label>About the project
              <textarea name="msg" rows={4} aria-invalid={!!err.msg} placeholder="Where is the site, what is there now, what would you like?" />{err.msg && <em role="alert">{err.msg}</em>}
            </label>
            <div className="hd-form-end">
              <button type="submit" className="hd-pill is-paper">Send enquiry</button>
              <span>We never share your details.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

/* ───────── page ───────── */
export function Hod() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<SectionId | ''>('');
  const [menu, setMenu] = useState(false);
  const [view, setView] = useState<{ id: string; tick: number } | null>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [moreAwards, setMoreAwards] = useState(false);
  const [moreTeam, setMoreTeam] = useState(false);

  const openProject = useCallback((id: string) => setView((v) => ({ id, tick: (v?.tick ?? 0) + 1 })), []);
  const closeProject = useCallback(() => {
    const el = document.querySelector('.hd-pv-wrap');
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.to(el, { autoAlpha: 0, duration: 0.3, onComplete: () => setView(null) });
    else setView(null);
  }, []);
  const step = useCallback((d: 1 | -1) => setView((v) => {
    if (!v) return v;
    const i = PROJECTS.findIndex((p) => p.id === v.id);
    return { id: PROJECTS[(i + d + PROJECTS.length) % PROJECTS.length].id, tick: v.tick + 1 };
  }), []);
  const toContact = useCallback(() => { setView(null); setTimeout(() => go('contact'), 40); }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current; if (!el) return;
    const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s, el);
    const mm = gsap.matchMedia();

    // active section (always on)

    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)' }, (c) => {
      const { motion, wide } = c.conditions as { motion: boolean; wide: boolean };
      if (!motion) return;
      el.classList.add('is-anim');
      if (wide) el.classList.add('is-pin');
      const vw = () => window.innerWidth;

      // hero intro and scroll drift
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro.from('.hd-hl-in', { yPercent: 115, duration: 1.3, stagger: 0.12 })
        .from('.hd-hnote, .hd-hrow', { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.08 }, 0.5)
        .fromTo('.hd-hphoto', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.5, ease: 'power3.inOut' }, 0.35);
      gsap.fromTo('.hd-hphoto img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.hd-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hd-hl-a', { x: () => -vw() * 0.05, ease: 'none', scrollTrigger: { trigger: '.hd-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hd-hl-b', { x: () => vw() * 0.05, ease: 'none', scrollTrigger: { trigger: '.hd-hero', start: 'top top', end: 'bottom top', scrub: true } });

      // generic reveals
      q('[data-rv]').forEach((n) => gsap.from(n, { autoAlpha: 0, y: 28, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%', once: true } }));

      // statement and quote: words darken on scroll (vid1 line fill, vid5 quote)
      q('.hd-fill').forEach((f) => {
        gsap.fromTo(f.querySelectorAll('.hd-w'), { color: '#cbc8c1' }, { color: '#111', stagger: 0.08, ease: 'none', scrollTrigger: { trigger: f, start: 'top 82%', end: 'bottom 48%', scrub: true } });
      });

      // collage at two speeds
      gsap.fromTo('.hd-col-a', { yPercent: 14 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hd-collage', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.hd-col-b', { yPercent: -16 }, { yPercent: 34, ease: 'none', scrollTrigger: { trigger: '.hd-collage', start: 'top bottom', end: 'bottom top', scrub: true } });
      q('.hd-col-a img, .hd-col-b img').forEach((i) => gsap.fromTo(i, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: i, start: 'top bottom', end: 'bottom 30%', scrub: true } }));

      // hook band: image drifts, statement lifts
      q('.hd-band-img').forEach((b) => gsap.fromTo(b, { yPercent: -10, scale: 1.12 }, { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

      // values: sliding word row while the picture swaps (vid2)
      if (wide) {
        const items = q('.hd-vitem');
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.hd-val', start: 'top top', end: '+=300%', pin: true, scrub: 0.6, anticipatePin: 1 } });
        items.forEach((it, i) => {
          const r = it.querySelector('.hd-vrow') as HTMLElement; const fig = it.querySelector('.hd-vfig') as HTMLElement; const tx = it.querySelector('.hd-vtxt') as HTMLElement;
          if (i > 0) { gsap.set(fig, { clipPath: 'inset(100% 0 0 0)' }); gsap.set(tx, { autoAlpha: 0, y: 24 }); }
          // rows run strictly one after the other: the next enters only once the previous has fully left
          tl.fromTo(r, { x: () => (i === 0 ? vw() * 0.06 : vw()) }, { x: () => -r.scrollWidth, ease: 'none', duration: 1 }, i);
          if (i > 0) {
            tl.to(items[i - 1].querySelector('.hd-vtxt'), { autoAlpha: 0, y: -16, duration: 0.08, ease: 'none' }, i - 0.12);
            tl.to(fig, { clipPath: 'inset(0% 0 0 0)', duration: 0.12, ease: 'power2.inOut' }, i - 0.08);
            tl.to(tx, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'none' }, i + 0.02);
          }
        });
        tl.to({}, { duration: 0.01 });
      } else {
        q('.hd-vitem').forEach((it) => gsap.fromTo(it.querySelector('.hd-vrow'), { x: vw() * 0.2 }, { x: -vw() * 0.2, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: true } }));
      }

      // giant red letters sliding across (vid4)
      const track = el.querySelector<HTMLElement>('.hd-lt-track');
      if (track) {
        const dist = () => track.scrollWidth + vw();
        gsap.fromTo(track, { x: () => vw() }, {
          x: () => -track.scrollWidth, ease: 'none',
          scrollTrigger: wide
            ? { trigger: '.hd-letters', start: 'top top', end: () => `+=${dist() * 0.9}`, pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true }
            : { trigger: '.hd-letters', start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true },
        });
      }

      // services: words slide, small photos between (vid5)
      q('.hd-srow').forEach((r, i) => {
        const inn = r.querySelector('.hd-srow-in') as HTMLElement;
        const span = () => Math.max(0, inn.scrollWidth - r.clientWidth);
        gsap.fromTo(inn, { x: () => (i % 2 ? -span() : 0) }, { x: () => (i % 2 ? 0 : -span()), ease: 'none', scrollTrigger: { trigger: r, start: 'top 95%', end: 'bottom 5%', scrub: 0.6, invalidateOnRefresh: true } });
      });

      // team portraits
      q('.hd-pt img').forEach((i) => gsap.fromTo(i, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: i, start: 'top bottom', end: 'bottom 40%', scrub: true } }));

      // quote photos
      gsap.fromTo('.hd-qphotos', { x: () => vw() * 0.1 }, { x: () => -vw() * 0.1, ease: 'none', scrollTrigger: { trigger: '.hd-qphotos', start: 'top bottom', end: 'bottom top', scrub: true } });

      return () => { el.classList.remove('is-anim', 'is-pin'); };
    });

    const navST = NAV.map((n) => ScrollTrigger.create({ trigger: `#${n.id}`, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) setActive(n.id); } }));
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { window.removeEventListener('load', onLoad); navST.forEach((s) => s.kill()); mm.revert(); };
  }, []);

  const t = TIMELINE;
  const row1 = SERVICES.slice(0, 3); const row2 = SERVICES.slice(3);
  return (
    <div className="hd" ref={root} id="top">
      <ScrollUI />
      <Header active={active} onMenu={() => setMenu(true)} />
      {menu && <Menu onClose={() => setMenu(false)} />}

      {/* HERO */}
      <section className="hd-hero">
        <div className="hd-hrow"><span>CHICAGO, ILLINOIS</span><span>ARCHITECTURE &amp; INTERIORS</span><span>SINCE 1971</span></div>
        <h1 className="hd-title">
          <span className="hd-hl hd-hl-a"><span className="hd-hl-in">HOD</span></span>
          <span className="hd-hl hd-hl-b"><span className="hd-hl-in">ARCHITECTS<sup>&copy;</sup></span></span>
          <span className="hd-hnote">architecture &amp;<br />interior design</span>
        </h1>
        <div className="hd-hphoto"><img src={src('hero-house.jpg')} alt="White concrete house with pines and grass" fetchPriority="high" /></div>
      </section>

      {/* 01 STUDIO */}
      <section id="studio" className="hd-about">
        <SecHead no="01" label="ABOUT THE STUDIO" />
        <div className="hd-cols" data-rv>
          <div>
            <h3>Introduction</h3>
            <p>Brick, oak, lime plaster and steel. hod has drawn libraries, houses, foundries and bathhouses in Chicago since 1971, from one floor of a former printworks on Fulton Market. Today 24 architects, interior designers and model makers work in the same building.</p>
          </div>
          <div>
            <h3>Our approach</h3>
            <p>We take on eleven projects a year, so the partner at your first meeting is the one on site at handover. Every building starts with a week on the site, not a week at a desk.</p>
          </div>
        </div>
        <p className="hd-statement hd-fill">
          <Words text="Architecture is verified on site, not on paper. We measure the light, count the trees worth keeping and knock on the neighbours’ doors before we draw a line." />
        </p>
        <dl className="hd-stats" data-rv>
          {STATS.map((s) => (<div key={s.l}><dt>{s.v}</dt><dd>{s.l}</dd></div>))}
        </dl>
        <div className="hd-collage" aria-hidden={false}>
          <figure className="hd-col-a"><img src={src('pines-house.jpg')} alt="House among pines, detail of white wall" loading="lazy" /><figcaption>(A) House among pines</figcaption></figure>
          <figure className="hd-col-b"><img src={src('white-house-dark.jpg')} alt="White house with dark vertical siding" loading="lazy" /><figcaption>(B) Siding study</figcaption></figure>
        </div>
      </section>

      {/* 02 WORKS */}
      <Works onOpen={openProject} />

      {/* HOOK BAND A */}
      <section className="hd-band" aria-label="Start with a site walk">
        <img className="hd-band-img" src={src('shed-night.jpg')} alt="" loading="lazy" />
        <div className="hd-band-in" data-rv>
          <small>OPEN TO NEW SITES</small>
          <h2>Have a site?<br />Let us walk it first.</h2>
          <Pill href="#contact" tone="white">Start a project</Pill>
        </div>
      </section>

      {/* 03 VALUES */}
      <section id="values" className="hd-val">
        <div className="hd-val-head">
          <SecHead no="03" label="HOW WE WORK" />
        </div>
        <div className="hd-val-stage">
          {VALUES.map((v, i) => (
            <article key={v.k} className="hd-vitem">
              <div className="hd-vrow" aria-hidden>{Array.from({ length: 3 }, () => VALUE_WORD[i]).join('  /  ')}</div>
              <figure className="hd-vfig"><img src={src(VALUE_IMG[i])} alt="" loading="lazy" /></figure>
              <div className="hd-vtxt">
                <small>{String(i + 1).padStart(2, '0')} / {String(VALUES.length).padStart(2, '0')} &nbsp; {VALUE_WORD[i].toUpperCase()}</small>
                <h3>{v.lead}</h3>
                <p>{v.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GIANT RED LETTERS */}
      <section className="hd-letters" aria-label="hod, Chicago, 1971">
        <div className="hd-lt-grid" aria-hidden>
          <span className="c1">(A) {FIRM.street}</span>
          <span className="c2">(B) 41.886&deg; N, 87.652&deg; W</span>
          <span className="c3">EST. 1971<br />212 BUILDINGS</span>
          <span className="c4">CHICAGO,<br />ILLINOIS</span>
          <span className="c5">ARCHITECTURE &amp;<br />INTERIORS</span>
          <i className="dot" />
        </div>
        <div className="hd-lt-track" aria-hidden>
          {'HOD 1971'.split('').map((ch, i) => (<span key={i} className={ch === ' ' ? 'sp' : undefined}>{ch}</span>))}
        </div>
      </section>

      {/* 04 HISTORY */}
      <section id="history" className="hd-hist">
        <SecHead no="04" label="THE STUDIO, DECADE BY DECADE" />
        <div className="hd-hist-grid">
          <div className="hd-hist-l" data-rv>
            <h2 className="hd-h2">Fifty-five years,<br />one block of<br />Fulton Market.</h2>
            <figure><img src={src('skyline.jpg')} alt="Chicago skyline across Lake Michigan" loading="lazy" /></figure>
          </div>
          <ol className="hd-tl" data-rv>
            {t.map((r, i) => (
              <li key={r.y} className={open === i ? 'is-open' : ''}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span className="hd-tl-y">{r.y}</span>
                  <span className="hd-tl-pm" aria-hidden />
                </button>
                <div className="hd-tl-b"><p>{r.t}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 SERVICES */}
      <section id="services" className="hd-serv">
        <SecHead no="05" label="WHAT WE DO" />
        {[row1, row2].map((r, ri) => (
          <div key={ri} className="hd-srow" aria-hidden>
            <div className="hd-srow-in">
              {r.map((s, i) => (
                <span key={s.n} className="hd-sw">
                  <span>{s.n.toUpperCase()}</span>
                  {i < r.length - 1 && <img src={src(s.img)} alt="" loading="lazy" />}
                </span>
              ))}
            </div>
          </div>
        ))}
        <ul className="hd-slist" data-rv>
          {SERVICES.map((s) => (<li key={s.n}><h3>{s.n}</h3><p>{s.t}</p></li>))}
        </ul>
        <div className="hd-tease" data-rv>
          {['lakeview', 'kimbark', 'foundry'].map((id) => {
            const p = PROJECTS.find((x) => x.id === id)!;
            return (
              <button key={id} type="button" onClick={() => openProject(id)} aria-label={`Open project: ${p.name}`}>
                <img src={src(p.img)} alt="" loading="lazy" style={{ objectPosition: p.pos }} />
                <span>{p.name}</span><small>{p.kind}, {p.year}</small>
              </button>
            );
          })}
        </div>
      </section>

      {/* 06 TEAM */}
      <section id="team" className="hd-team">
        <SecHead no="06" label="THE PEOPLE" />
        <h2 className="hd-h2" data-rv>The partners you will meet<br />at the first meeting.</h2>
        <div className="hd-partners">
          {PARTNERS.map((p) => (
            <article key={p.name} className="hd-pt" data-rv>
              <div className="hd-pt-img"><img src={src(p.img)} alt={`${p.name}, ${p.role}`} loading="lazy" /></div>
              <h3>{p.name}</h3>
              <p className="hd-pt-role">{p.role}<br />{p.since}</p>
              <p className="hd-pt-note">{p.note}</p>
              <a href={`mailto:${p.mail}`} className="hd-link">{p.mail}</a>
            </article>
          ))}
        </div>
        <div className="hd-roster">
          <button type="button" className="hd-link" aria-expanded={moreTeam} onClick={() => setMoreTeam(!moreTeam)}>{moreTeam ? 'Hide the rest of the studio' : `Meet the rest of the studio (${ROSTER.length})`}</button>
          <div className={`hd-roster-b ${moreTeam ? 'is-open' : ''}`}><ul>{ROSTER.map((r) => (<li key={r.name}>{r.name}<small>{r.role}</small></li>))}</ul></div>
        </div>
      </section>

      {/* 07 RECOGNITION */}
      <section className="hd-aw">
        <SecHead no="07" label="RECOGNITION" />
        <div className="hd-aw-grid" data-rv>
          <p className="hd-aw-big">9 AIA Chicago<br />design awards</p>
          <div>
            <ul>
              {AWARDS.slice(0, moreAwards ? AWARDS.length : 3).map((a) => (<li key={a.a + a.p}><small>{a.y}</small><span>{a.a}</span><em>{a.p}</em></li>))}
            </ul>
            <button type="button" className="hd-link" onClick={() => setMoreAwards(!moreAwards)}>{moreAwards ? 'Show fewer' : `Show all ${AWARDS.length}`}</button>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="hd-quote">
        <blockquote>
          <p className="hd-fill hd-qtext"><Words text={`“${QUOTE.text}”`} /></p>
          <footer data-rv>{QUOTE.who}</footer>
        </blockquote>
        <div className="hd-qphotos" aria-hidden>
          {['kimbark.jpg', 'astor.jpg', 'cabin.jpg', 'pilsen.jpg', 'foundry.jpg', 'library.jpg'].map((f) => (<img key={f} src={src(f)} alt="" loading="lazy" />))}
        </div>
      </section>

      {/* HOOK BAND B */}
      <section className="hd-hook" data-rv>
        <small>ELEVEN PROJECTS A YEAR</small>
        <h2>Yours could be<br />one of them.</h2>
        <Pill href="#contact">Send an enquiry</Pill>
      </section>

      {/* 08 CONTACT */}
      <Enquiry />

      {/* FOOTER */}
      <footer className="hd-foot">
        <div className="hd-foot-top">
          <div className="hd-foot-b">
            <p className="hd-foot-name">HOD ARCHITECTS&copy;</p>
            <p>Architecture and interiors, Chicago since 1971.<br />{FIRM.street}, {FIRM.floor}<br />{FIRM.city}</p>
            <div className="hd-soc">
              {SOCIALS.map((s) => (<a key={s.id} href={s.href} aria-label={s.label}><Social id={s.id} /></a>))}
            </div>
          </div>
          <nav aria-label="Footer"><h4>Studio</h4>{NAV.map((n) => (<a key={n.id} href={`#${n.id}`}>{n.label}</a>))}</nav>
          <div><h4>Work</h4>{KINDS.map((k) => (<a key={k} href="#works">{k}</a>))}</div>
          <div><h4>Write</h4><a href={`mailto:${FIRM.budget}`}>{FIRM.budget}</a><a href={`mailto:${FIRM.press}`}>{FIRM.press}</a><a href={`mailto:${FIRM.jobs}`}>{FIRM.jobs}</a><a href={`tel:${FIRM.tel}`}>{FIRM.phone}</a></div>
        </div>
        <div className="hd-foot-bot">
          <span>&copy; 2026 {FIRM.full}. Illinois design firm license 184-004211.</span>
          <span>{FIRM.hours}</span>
          <span>Privacy &nbsp; Terms &nbsp; Accessibility</span>
        </div>
      </footer>

      {view && <ProjectView id={view.id} tick={view.tick} onClose={closeProject} onStep={step} onContact={toContact} />}
    </div>
  );
}

export type { Project };
