'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Menu, MapPin, Quote, Star, X } from 'lucide-react';
import { BRAND, FAQ, FEATURED, FOOT, NAV, PARTNERS, PHOTOS, PROPERTIES, QUOTES, STORY, STRIP, img, type Property } from './data';
import { BookingDialog, type BookInit } from './booking';
import { ScrollUI } from './scrollui';

const eur = (n: number) => `€${n.toLocaleString('en-GB')}`;

function Dot() {
  return <i className="vd-dot" aria-hidden="true"><ArrowUpRight size={13} strokeWidth={2} /></i>;
}

function PropCard({ p, onOpen, cls = '' }: { p: Property; onOpen: (p: Property) => void; cls?: string }) {
  return (
    <button type="button" className={`vd-pc ${cls}`} onClick={() => onOpen(p)} aria-label={`${p.name}, ${p.place}. Rated ${p.rating}. From ${eur(p.from)} a night`}>
      <span className="vd-par"><img src={p.img} alt={p.alt} loading="lazy" decoding="async" /></span>
      <span className="vd-pc-shade" />
      <span className="vd-pc-rate"><Star size={12} fill="currentColor" /> {p.rating}</span>
      <span className="vd-pc-meta">
        <b>{p.name}</b>
        <span><MapPin size={12} /> {p.place}, {p.country}</span>
      </span>
    </button>
  );
}

export function Vedra() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [dlg, setDlg] = useState<BookInit | null>(null);
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(0);
  const [qi, setQi] = useState(0);
  const [rs, setRs] = useState({ l: true, r: false });
  const [bar, setBar] = useState({ dest: '', in: '', out: '', adults: '2' });
  const [today, setToday] = useState('');
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const openProp = (p: Property) => setDlg({ view: 'property', propId: p.id });
  const openBook = (extra: Partial<BookInit> = {}) => { setMenu(false); setDlg({ view: 'book', ...extra }); };

  useEffect(() => { setToday(new Date().toISOString().slice(0, 10)); }, []);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.82);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { document.documentElement.style.overflow = menu ? 'hidden' : ''; return () => { document.documentElement.style.overflow = ''; }; }, [menu]);

  const railUpd = () => {
    const el = rail.current; if (!el) return;
    setRs({ l: el.scrollLeft < 6, r: el.scrollLeft > el.scrollWidth - el.clientWidth - 6 });
  };
  const railGo = (d: number) => {
    const el = rail.current; if (!el) return;
    const c = el.querySelector<HTMLElement>('.vd-rc');
    el.scrollBy({ left: d * ((c?.offsetWidth || 320) + 20), behavior: 'smooth' });
  };
  useEffect(() => { railUpd(); }, []);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (dead || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ctx = gsap.context(() => {
        if (reduce) {
          gsap.set('.vd-fill .w', { color: 'var(--ink)' });
          return;
        }
        // hero intro
        gsap.from('.vd-hero-copy > *', { y: 36, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.15 });
        gsap.from('.vd-bar', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.55 });
        gsap.fromTo('.vd-hero-img', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' });
        // hero shrinks while the white panel slides up over it
        gsap.timeline({ scrollTrigger: { trigger: '.vd-panel', start: 'top bottom', end: 'top top', scrub: true } })
          .to('.vd-hero-media', { clipPath: 'inset(5% 7% 0% 7% round 34px)', ease: 'none' }, 0)
          .to('.vd-hero-img', { scale: 1.16, ease: 'none' }, 0)
          .to('.vd-hero-copy', { yPercent: -22, opacity: 0, ease: 'none' }, 0)
          .to('.vd-bar', { yPercent: -60, opacity: 0, ease: 'none' }, 0);
        // scroll-fill statement
        gsap.to('.vd-fill .w.dim', {
          color: 'var(--ink)', ease: 'none', duration: 0.3, stagger: 0.1,
          scrollTrigger: { trigger: '.vd-fill', start: 'top 78%', end: 'bottom 52%', scrub: true },
        });
        // image parallax inside destination cards
        gsap.utils.toArray<HTMLElement>('.vd-par img').forEach((im) => {
          gsap.fromTo(im, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        // floating community cards drift at different speeds
        gsap.utils.toArray<HTMLElement>('.vd-fl').forEach((el) => {
          const s = parseFloat(el.dataset.s || '10');
          const x = parseFloat(el.dataset.x || '0');
          gsap.fromTo(el, { yPercent: -s, xPercent: -x }, { yPercent: s, xPercent: x, ease: 'none', scrollTrigger: { trigger: '.vd-comm', start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        gsap.fromTo('.vd-faq-img img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.vd-faq-img', start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.fromTo('.vd-final-bg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.vd-final', start: 'top bottom', end: 'bottom bottom', scrub: true } });
        // staggered reveals
        gsap.set('[data-rv]', { opacity: 0, y: 34 });
        ScrollTrigger.batch('[data-rv]', {
          start: 'top 90%', once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
        });
      }, root.current);
    })();
    return () => { dead = true; ctx?.revert(); };
  }, []);

  const words = (parts: typeof STORY.statement) =>
    parts.flatMap((p, pi) => p.t.split(' ').map((w, wi) => <span key={`${pi}-${wi}`} className={`w ${p.dim ? 'dim' : ''}`}>{w} </span>));

  const feat = FEATURED.map((id) => PROPERTIES.find((p) => p.id === id)!);

  return (
    <main className="vd" ref={root}>
      <a className="vd-skip" href="#stays">Skip to stays</a>

      {/* nav */}
      <nav className={`vd-nav ${solid ? 'is-solid' : ''}`} aria-label="Main">
        <ul className="vd-nav-l">
          {NAV.map((n) => <li key={n.label}><a href={n.href}>{n.label}</a></li>)}
        </ul>
        <a className="vd-brand" href="#top" aria-label={`${BRAND.name} home`}>{BRAND.name}<i /></a>
        <div className="vd-nav-r">
          <button type="button" className="vd-navbtn" onClick={() => openBook()}>Book a stay</button>
          <button type="button" className="vd-burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      <div className={`vd-menu ${menu ? 'is-on' : ''}`} aria-hidden={!menu}>
        <ul>
          {NAV.map((n) => <li key={n.label}><a href={n.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>{n.label}</a></li>)}
        </ul>
        <button type="button" className="vd-btn vd-btn-w" tabIndex={menu ? 0 : -1} onClick={() => openBook()}>Book a stay</button>
      </div>

      {/* hero */}
      <header className="vd-hero" id="top">
        <div className="vd-hero-media">
          <img className="vd-hero-img" src={PHOTOS.hero} alt="A timber lodge lit from within beside a still mountain lake at night" fetchPriority="high" />
          <div className="vd-hero-shade" />
        </div>
        <div className="vd-hero-copy">
          <p className="vd-hero-eye">Lodges, cabins and rooms</p>
          <h1>Sleep where the night is dark and the lake is still</h1>
          <p className="vd-hero-sub">Seven small properties from the Julian Alps to the Adriatic. Book direct, cancel free up to a week before.</p>
        </div>
        <form className="vd-bar" aria-label="Find a stay" onSubmit={(e) => { e.preventDefault(); openBook({ propId: bar.dest || undefined, checkin: bar.in, checkout: bar.out, adults: Number(bar.adults) }); }}>
          <label><span>Where</span>
            <select value={bar.dest} onChange={(e) => setBar({ ...bar, dest: e.target.value })}>
              <option value="">Anywhere</option>
              {PROPERTIES.map((p) => <option key={p.id} value={p.id}>{p.name}, {p.place}</option>)}
            </select>
          </label>
          <label><span>Check in</span><input type="date" min={today} value={bar.in} onChange={(e) => setBar({ ...bar, in: e.target.value, out: bar.out && bar.out <= e.target.value ? '' : bar.out })} /></label>
          <label><span>Check out</span><input type="date" min={bar.in || today} value={bar.out} onChange={(e) => setBar({ ...bar, out: e.target.value })} /></label>
          <label><span>Guests</span>
            <select value={bar.adults} onChange={(e) => setBar({ ...bar, adults: e.target.value })}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>)}
            </select>
          </label>
          <button type="submit" className="vd-btn vd-btn-w">Search <ArrowRight size={16} /></button>
        </form>
      </header>

      <div className="vd-panel">
        {/* story */}
        <section className="vd-story" id="story">
          <p className="vd-label" data-rv>{STORY.label}</p>
          <div className="vd-story-r">
            <h2 className="vd-fill">{words(STORY.statement)}</h2>
            <div className="vd-story-b" data-rv>
              <a className="vd-learn" href="#stays">Learn more <Dot /></a>
            </div>
          </div>
          <div className="vd-story-l" data-rv>
            <p dangerouslySetInnerHTML={{ __html: STORY.body }} />
            <ul className="vd-stats">{STORY.stats.map((s) => <li key={s.l}><b>{s.v}</b><span>{s.l}</span></li>)}</ul>
          </div>
        </section>

        {/* most amazing destinations */}
        <section className="vd-sec vd-dest" id="stays">
          <div className="vd-sec-h">
            <h2 data-rv>Our most amazing<br />destinations</h2>
            <a className="vd-learn" href="#rail" data-rv>See all stays <Dot /></a>
          </div>
          <div className="vd-dg">
            <PropCard p={feat[0]} onOpen={openProp} cls="is-big" />
            <PropCard p={feat[1]} onOpen={openProp} />
            <PropCard p={feat[2]} onOpen={openProp} />
          </div>
        </section>

        {/* property carousel */}
        <section className="vd-sec vd-railsec" id="rail">
          <div className="vd-sec-h">
            <h2 data-rv>Discover your<br />ideal stay</h2>
            <div className="vd-arrows" data-rv>
              <button type="button" aria-label="Previous stays" disabled={rs.l} onClick={() => railGo(-1)}><ChevronLeft size={18} /></button>
              <button type="button" aria-label="Next stays" disabled={rs.r} onClick={() => railGo(1)}><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="vd-rail" ref={rail} onScroll={railUpd} tabIndex={0} aria-label="Properties, scroll sideways">
            {PROPERTIES.map((p) => (
              <button key={p.id} type="button" className="vd-rc" onClick={() => openProp(p)}>
                <span className="vd-rc-img"><img src={p.img} alt={p.alt} loading="lazy" decoding="async" /><em><Star size={11} fill="currentColor" /> {p.rating}</em></span>
                <span className="vd-rc-t"><b>{p.name}</b><span>{p.place}, {p.country}</span></span>
                <span className="vd-rc-p">From <b>{eur(p.from)}</b> / night</span>
              </button>
            ))}
          </div>
        </section>

        {/* hook band 1: strip */}
        <div className="vd-strip" aria-label="What you get with every booking">
          <div className="vd-strip-t">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1}>
                {STRIP.map((s) => <li key={s}><i />{s}</li>)}
              </ul>
            ))}
          </div>
        </div>

        {/* trusted stays */}
        <section className="vd-trust" id="community">
          <p className="vd-label vd-c" data-rv>Explore stays</p>
          <h2 className="vd-trust-h" data-rv>Trusted stays, seamless<br />booking. Explore now!</h2>
          <p className="vd-trust-p" data-rv>Pick a lodge, a room and your dates in under a minute, with no fees and a person who answers the phone.</p>
          <div className="vd-trust-cta" data-rv>
            <button type="button" className="vd-pill" onClick={() => openBook()}>Get started <i className="vd-dot"><ArrowUpRight size={14} /></i></button>
            <span>Free cancellation up to 7 days before</span>
          </div>
          <ul className="vd-logos" data-rv aria-label="Travel partners">
            {PARTNERS.map((p, i) => <li key={p} className={`l${i % 3}`}>{p}</li>)}
          </ul>

          <div className="vd-comm">
            <span className="vd-fl vd-sl vd-sl-l" data-s="6" data-x="0"><img src={PHOTOS.fjord} alt="" loading="lazy" /></span>
            <span className="vd-fl vd-ph vd-ph-l" data-s="14" data-x="3"><img src={img('house')} alt="A lit cabin among reeds beside a river" loading="lazy" /></span>
            <div className="vd-fl vd-join" data-s="5" data-x="0">
              {joined ? (
                <p className="vd-join-ok">Welcome aboard. The first letter is on its way to {email}.</p>
              ) : (
                <>
                  <p>Join our community of travellers and hear first about new lodges and quiet-season rates.</p>
                  <form onSubmit={(e) => { e.preventDefault(); if (/^\S+@\S+\.\S+$/.test(email)) setJoined(true); }}>
                    <input type="email" placeholder={BRAND.email} aria-label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <button type="submit" aria-label="Join"><ArrowUpRight size={18} /></button>
                  </form>
                </>
              )}
            </div>
            <span className="vd-fl vd-ph vd-ph-r" data-s="18" data-x="-3"><img src={PHOTOS.cabin} alt="A glass cabin glowing on a dark lake" loading="lazy" /></span>
            <span className="vd-fl vd-sl vd-sl-r" data-s="8" data-x="0"><img src={PHOTOS.island} alt="" loading="lazy" /></span>
          </div>
        </section>

        {/* hook band 2 */}
        <section className="vd-hook">
          <div className="vd-hook-t" data-rv>
            <p className="vd-label vd-lw">Book direct</p>
            <h2>Book direct and the first breakfast is on us.</h2>
            <ul>
              <li>Free late check-out on stays of 3 nights or more</li>
              <li>Local breakfast basket at the door on your first morning</li>
              <li>Lowest price, guaranteed. Find it cheaper and we match it</li>
            </ul>
            <button type="button" className="vd-btn vd-btn-w" onClick={() => openBook()}>Book a stay <ArrowRight size={16} /></button>
          </div>
          <div className="vd-hook-i" data-rv><img src={PHOTOS.hiker} alt="Two hikers walking along a green ridge above the valley" loading="lazy" /></div>
        </section>

        {/* testimonials */}
        <section className="vd-sec vd-test">
          <p className="vd-label" data-rv>Testimonials</p>
          <div className="vd-test-r" data-rv>
            <Quote className="vd-qm" size={54} strokeWidth={1.2} aria-hidden="true" />
            <div className="vd-test-c" key={qi}>
              <h2>{QUOTES[qi].q}</h2>
              <p>{QUOTES[qi].body}</p>
              <div className="vd-who"><span className="vd-av">{QUOTES[qi].ini}</span><span><b>{QUOTES[qi].name}</b><small>{QUOTES[qi].where}</small></span></div>
            </div>
          </div>
          <div className="vd-dots" role="tablist" aria-label="Guest stories">
            {QUOTES.map((q, i) => <button key={q.name} type="button" role="tab" aria-selected={i === qi} aria-label={`Story ${i + 1}: ${q.name}`} className={i === qi ? 'is-on' : ''} onClick={() => setQi(i)} />)}
          </div>
        </section>

        {/* faq */}
        <section className="vd-sec vd-faq" id="faq">
          <div className="vd-faq-h">
            <div>
              <p className="vd-label" data-rv>FAQs</p>
              <h2 data-rv>Got questions?<br />We are here to help.</h2>
            </div>
            <p data-rv>Quick answers on booking, cancelling, payment and getting there, so you can travel with confidence.</p>
          </div>
          <div className="vd-faq-g">
            <ul className="vd-acc" data-rv>
              {FAQ.map((f, i) => (
                <li key={f.q} className={open === i ? 'is-on' : ''}>
                  <h3><button type="button" aria-expanded={open === i} aria-controls={`vd-a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}<ChevronDown size={18} /></button></h3>
                  <div id={`vd-a${i}`} role="region" className="vd-acc-b"><p>{f.a}</p></div>
                </li>
              ))}
            </ul>
            <div className="vd-faq-img" data-rv><img src={PHOTOS.infinity} alt="A woman in an infinity pool looking at a pink sunset over the sea" loading="lazy" /></div>
          </div>
        </section>

        {/* final + footer */}
        <section className="vd-final">
          <img className="vd-final-bg" src={PHOTOS.night} alt="" loading="lazy" />
          <div className="vd-final-shade" />
          <div className="vd-final-c">
            <h2 data-rv>Discover places you will<br />never want to leave</h2>
            <p data-rv>Seven small properties, one booking page. Your next quiet week starts with a date.</p>
            <button type="button" className="vd-btn vd-btn-w" data-rv onClick={() => openBook()}>Book your stay <ArrowRight size={16} /></button>
          </div>
          <footer className="vd-foot">
            <div className="vd-foot-c">
              <p className="vd-foot-b">{BRAND.name}</p>
              <address>
                {BRAND.address}<br />
                <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a><br />
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </address>
            </div>
            <div className="vd-foot-cols">
              {FOOT.cols.map((c) => (
                <div key={c.h}>
                  <h4>{c.h}</h4>
                  <ul>{c.l.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
                </div>
              ))}
            </div>
            <p className="vd-foot-bot">© 2026 {BRAND.name} Stays d.o.o. All rights reserved. Photography via Unsplash.</p>
          </footer>
        </section>
      </div>

      <ScrollUI />
      <BookingDialog init={dlg} onClose={() => setDlg(null)} />
    </main>
  );
}
