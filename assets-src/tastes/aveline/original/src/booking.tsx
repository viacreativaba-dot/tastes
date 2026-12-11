'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Minus, Plus, Star, X } from 'lucide-react';
import { BREAKFAST_PP, PROPERTIES, TAX_PER_ADULT_NIGHT, type Property, type RoomType } from './data';

export type BookInit = {
  view: 'property' | 'room' | 'book';
  propId?: string;
  roomId?: string;
  checkin?: string;
  checkout?: string;
  adults?: number;
};

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmt = (s: string) => (s ? new Date(`${s}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '');
const nightsBetween = (a: string, b: string) => (a && b ? Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86400000) : 0);
export const nightly = (p: Property, r: RoomType) => Math.round((p.from * r.mult) / 5) * 5;
const eur = (n: number) => `€${Math.round(n).toLocaleString('en-GB')}`;

const STEPS = ['Stay', 'Dates', 'Guests', 'Review'];

export function BookingDialog({ init, onClose }: { init: BookInit | null; onClose: () => void }) {
  const [view, setView] = useState<BookInit['view']>('property');
  const [propId, setPropId] = useState('jezero');
  const [roomId, setRoomId] = useState('');
  const [step, setStep] = useState(0);
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [breakfast, setBreakfast] = useState(true);
  const [dog, setDog] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const [ref, setRef] = useState('');
  const [gi, setGi] = useState(0);
  const [today, setToday] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  const prop = PROPERTIES.find((p) => p.id === propId) || PROPERTIES[0];
  const room = prop.rooms.find((r) => r.id === roomId) || null;

  useEffect(() => {
    if (!init) return;
    prevFocus.current = document.activeElement as HTMLElement;
    const t = new Date();
    setToday(iso(t));
    const p = PROPERTIES.find((x) => x.id === init.propId) || PROPERTIES[0];
    setPropId(p.id);
    setRoomId(init.roomId && p.rooms.some((r) => r.id === init.roomId) ? init.roomId : '');
    setView(init.view);
    setStep(init.view === 'book' && init.propId && init.roomId ? 1 : 0);
    setCheckin(init.checkin || '');
    setCheckout(init.checkout || '');
    setAdults(init.adults || 2);
    setChildren(0); setBreakfast(true); setDog(false); setErr(''); setRef(''); setGi(0);
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    requestAnimationFrame(() => box.current?.focus());
    return () => {
      window.removeEventListener('keydown', k);
      document.documentElement.style.overflow = '';
      prevFocus.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [init]);

  useEffect(() => { box.current?.querySelector('.vd-dlg-scroll')?.scrollTo({ top: 0 }); }, [view, step, roomId, ref]);

  const nights = nightsBetween(checkin, checkout);
  const maxGuests = room ? room.sleeps : 2;
  const adultsOnly = prop.id === 'krosnja';
  const price = room ? nightly(prop, room) : 0;
  const roomTotal = price * nights;
  const bfTotal = breakfast ? BREAKFAST_PP * adults * nights : 0;
  const taxTotal = TAX_PER_ADULT_NIGHT * adults * nights;
  const total = roomTotal + bfTotal + taxTotal;

  const pickProp = (id: string) => { setPropId(id); setRoomId(''); setGi(0); };
  const goBook = (r?: RoomType, p?: Property) => {
    if (p) setPropId(p.id);
    setRoomId(r ? r.id : '');
    if (r) { setAdults((a) => Math.min(a, r.sleeps)); setChildren(0); }
    setView('book'); setStep(r ? 1 : 0); setErr('');
  };

  const next = () => {
    setErr('');
    if (step === 0 && !room) return setErr('Choose a room type to continue.');
    if (step === 1) {
      if (!checkin || !checkout) return setErr('Pick your arrival and departure dates.');
      if (nights < 1) return setErr('Departure must be after arrival.');
      if (checkin < today) return setErr('Arrival cannot be in the past.');
    }
    if (step === 2 && adults + children > maxGuests) return setErr(`This room sleeps ${maxGuests}.`);
    setStep((s) => s + 1);
  };
  const confirm = () => {
    if (!name.trim()) return setErr('Please add the name on the booking.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Please add a valid email for the confirmation.');
    setErr('');
    const code = Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');
    setRef(`VD-${code}`);
  };

  const gal = room ? room.gallery : [prop.img];
  const g = Math.min(gi, gal.length - 1);

  const side = useMemo(() => (
    <aside className="vd-sum" aria-label="Your stay">
      <div className="vd-sum-img" style={{ backgroundImage: `url(${room ? room.gallery[0] : prop.img})` }} />
      <b>{prop.name}</b>
      <span>{prop.place}, {prop.country}</span>
      {room && <span className="vd-sum-r">{room.name} · {eur(price)} / night</span>}
      {nights > 0 && <span>{fmt(checkin)} to {fmt(checkout)} · {nights} night{nights > 1 ? 's' : ''}</span>}
      {step >= 2 && <span>{adults} adult{adults > 1 ? 's' : ''}{children ? `, ${children} child${children > 1 ? 'ren' : ''}` : ''}</span>}
    </aside>
  ), [prop, room, price, nights, checkin, checkout, step, adults, children]);

  if (!init) return null;

  return (
    <div className="vd-dlg" role="dialog" aria-modal="true" aria-label={view === 'book' ? 'Book your stay' : prop.name} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="vd-dlg-box" ref={box} tabIndex={-1}>
        <button type="button" className="vd-dlg-x" aria-label="Close" onClick={onClose}><X size={18} /></button>

        {view === 'property' && (
          <div className="vd-dlg-scroll">
            <div className="vd-pd-hero" style={{ backgroundImage: `url(${prop.img})` }} role="img" aria-label={prop.alt}>
              <div><span className="vd-pill-w"><Star size={12} fill="currentColor" /> {prop.rating} · {prop.reviews} reviews</span></div>
            </div>
            <div className="vd-pd-body">
              <p className="vd-eyebrow">{prop.place}, {prop.country}</p>
              <h3 className="vd-dlg-h">{prop.name}</h3>
              <p className="vd-pd-pitch">{prop.pitch}</p>
              <div className="vd-tags">{prop.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <h4 className="vd-pd-h4">Choose a room</h4>
              <ul className="vd-rooms">
                {prop.rooms.map((r) => (
                  <li key={r.id} className="vd-room">
                    <button type="button" className="vd-room-img" style={{ backgroundImage: `url(${r.gallery[1]})` }} aria-label={`View ${r.name}`} onClick={() => { setRoomId(r.id); setGi(0); setView('room'); }} />
                    <div className="vd-room-t">
                      <b>{r.name}</b>
                      <span>{r.size} m² · sleeps {r.sleeps} · {r.bed}</span>
                      <p>{r.blurb}</p>
                    </div>
                    <div className="vd-room-b">
                      <strong>{eur(nightly(prop, r))}<small> / night</small></strong>
                      <button type="button" className="vd-link" onClick={() => { setRoomId(r.id); setGi(0); setView('room'); }}>View room</button>
                      <button type="button" className="vd-btn vd-btn-acc" onClick={() => goBook(r)}>Book</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {view === 'room' && room && (
          <div className="vd-dlg-scroll">
            <div className="vd-gal">
              <div className="vd-gal-main" style={{ backgroundImage: `url(${gal[g]})` }} role="img" aria-label={`${room.name} at ${prop.name}, photo ${g + 1} of ${gal.length}`}>
                <button type="button" aria-label="Previous photo" onClick={() => setGi((g + gal.length - 1) % gal.length)}><ChevronLeft size={20} /></button>
                <button type="button" aria-label="Next photo" onClick={() => setGi((g + 1) % gal.length)}><ChevronRight size={20} /></button>
              </div>
              <div className="vd-gal-th">
                {gal.map((s, i) => <button key={i} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === g} className={i === g ? 'is-on' : ''} style={{ backgroundImage: `url(${s})` }} onClick={() => setGi(i)} />)}
              </div>
            </div>
            <div className="vd-pd-body">
              <button type="button" className="vd-back" onClick={() => setView('property')}><ArrowLeft size={14} /> {prop.name}</button>
              <h3 className="vd-dlg-h">{room.name}</h3>
              <p className="vd-pd-pitch">{room.blurb}</p>
              <dl className="vd-facts">
                <div><dt>Size</dt><dd>{room.size} m²</dd></div>
                <div><dt>Sleeps</dt><dd>{room.sleeps}</dd></div>
                <div><dt>Bed</dt><dd>{room.bed}</dd></div>
              </dl>
              <ul className="vd-am">{room.amenities.map((a) => <li key={a}><Check size={14} /> {a}</li>)}</ul>
              <div className="vd-room-cta">
                <strong>{eur(nightly(prop, room))}<small> / night</small></strong>
                <button type="button" className="vd-btn vd-btn-acc" onClick={() => goBook(room)}>Book this room <ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
        )}

        {view === 'book' && !ref && (
          <div className="vd-dlg-scroll">
            <div className="vd-bk">
              <div className="vd-bk-main">
                <ol className="vd-steps" aria-label="Booking steps">
                  {STEPS.map((s, i) => <li key={s} className={i === step ? 'is-on' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}><i>{i < step ? <Check size={12} /> : i + 1}</i>{s}</li>)}
                </ol>

                {step === 0 && (
                  <div>
                    <h3 className="vd-dlg-h">Where would you like to stay?</h3>
                    <div className="vd-chips" role="radiogroup" aria-label="Property">
                      {PROPERTIES.map((p) => <button key={p.id} type="button" role="radio" aria-checked={p.id === prop.id} className={p.id === prop.id ? 'is-on' : ''} onClick={() => pickProp(p.id)}>{p.name}</button>)}
                    </div>
                    <p className="vd-muted">{prop.place}, {prop.country}. {prop.pitch}</p>
                    <div className="vd-rt" role="radiogroup" aria-label="Room type">
                      {prop.rooms.map((r) => (
                        <button key={r.id} type="button" role="radio" aria-checked={room?.id === r.id} className={`vd-rt-i ${room?.id === r.id ? 'is-on' : ''}`} onClick={() => { setRoomId(r.id); setAdults((a) => Math.min(a, r.sleeps)); }}>
                          <span className="vd-rt-img" style={{ backgroundImage: `url(${r.gallery[1]})` }} />
                          <span className="vd-rt-t"><b>{r.name}</b><small>{r.size} m² · sleeps {r.sleeps} · {r.bed}</small></span>
                          <span className="vd-rt-p">{eur(nightly(prop, r))}<small>/ night</small></span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h3 className="vd-dlg-h">When are you coming?</h3>
                    <div className="vd-dates">
                      <label>Arrival<input type="date" value={checkin} min={today} onChange={(e) => { setCheckin(e.target.value); if (checkout && e.target.value >= checkout) setCheckout(''); }} /></label>
                      <label>Departure<input type="date" value={checkout} min={checkin || today} onChange={(e) => setCheckout(e.target.value)} /></label>
                    </div>
                    <div className="vd-quick">
                      {[2, 3, 5, 7].map((n) => (
                        <button key={n} type="button" onClick={() => {
                          const a = checkin || iso(new Date(Date.now() + 14 * 86400000));
                          const d = new Date(`${a}T12:00:00`); d.setDate(d.getDate() + n);
                          setCheckin(a); setCheckout(iso(d));
                        }}>{n} nights</button>
                      ))}
                    </div>
                    {nights > 0 && <p className="vd-muted">{fmt(checkin)} to {fmt(checkout)}, {nights} night{nights > 1 ? 's' : ''}.</p>}
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="vd-dlg-h">Who is travelling?</h3>
                    <div className="vd-cnt"><div><b>Adults</b><small>Age 13 and up</small></div>
                      <div className="vd-step"><button type="button" aria-label="Fewer adults" disabled={adults <= 1} onClick={() => setAdults(adults - 1)}><Minus size={14} /></button><output aria-live="polite">{adults}</output><button type="button" aria-label="More adults" disabled={adults + children >= maxGuests} onClick={() => setAdults(adults + 1)}><Plus size={14} /></button></div></div>
                    <div className="vd-cnt"><div><b>Children</b><small>{adultsOnly ? 'This property is adults only' : 'Age 0 to 12, stay free'}</small></div>
                      <div className="vd-step"><button type="button" aria-label="Fewer children" disabled={children <= 0} onClick={() => setChildren(children - 1)}><Minus size={14} /></button><output aria-live="polite">{children}</output><button type="button" aria-label="More children" disabled={adultsOnly || adults + children >= maxGuests} onClick={() => setChildren(children + 1)}><Plus size={14} /></button></div></div>
                    <p className="vd-muted">{room?.name} sleeps up to {maxGuests}.</p>
                    <label className="vd-chk"><input type="checkbox" checked={breakfast} onChange={(e) => setBreakfast(e.target.checked)} /> Add local breakfast, {eur(BREAKFAST_PP)} per adult per night</label>
                    <label className="vd-chk"><input type="checkbox" checked={dog} onChange={(e) => setDog(e.target.checked)} /> Bringing a dog (free)</label>
                  </div>
                )}

                {step === 3 && room && (
                  <div>
                    <h3 className="vd-dlg-h">Review and confirm</h3>
                    <table className="vd-tbl"><tbody>
                      <tr><td>{room.name}, {eur(price)} × {nights} night{nights > 1 ? 's' : ''}</td><td>{eur(roomTotal)}</td></tr>
                      {breakfast && <tr><td>Breakfast, {adults} × {nights}</td><td>{eur(bfTotal)}</td></tr>}
                      <tr><td>Local tax, {adults} × {nights}</td><td>{eur(taxTotal)}</td></tr>
                      <tr className="vd-tot"><td>Total, pay at the property</td><td>{eur(total)}</td></tr>
                    </tbody></table>
                    <div className="vd-form">
                      <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" /></label>
                      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" /></label>
                      <label className="vd-wide">Note to the host (optional)<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Late arrival, allergies, an anniversary…" /></label>
                    </div>
                    <p className="vd-muted">Free cancellation until {nights > 0 ? fmt(iso(new Date(new Date(`${checkin}T12:00:00`).getTime() - 7 * 86400000))) : '7 days before arrival'}.</p>
                  </div>
                )}

                {err && <p className="vd-err" role="alert">{err}</p>}
                <div className="vd-bk-nav">
                  {step > 0 ? <button type="button" className="vd-back" onClick={() => { setErr(''); setStep(step - 1); }}><ArrowLeft size={14} /> Back</button> : <button type="button" className="vd-back" onClick={() => setView('property')}><ArrowLeft size={14} /> {prop.name}</button>}
                  {step < 3 ? <button type="button" className="vd-btn vd-btn-acc" onClick={next}>Continue <ArrowRight size={16} /></button> : <button type="button" className="vd-btn vd-btn-acc" onClick={confirm}>Confirm booking <Check size={16} /></button>}
                </div>
              </div>
              {side}
            </div>
          </div>
        )}

        {view === 'book' && ref && room && (
          <div className="vd-dlg-scroll">
            <div className="vd-done">
              <i><Check size={26} /></i>
              <h3 className="vd-dlg-h">You are booked, {name.split(' ')[0]}.</h3>
              <p>{prop.name}, {room.name}. {fmt(checkin)} to {fmt(checkout)} · {adults + children} guest{adults + children > 1 ? 's' : ''}.</p>
              <div className="vd-ref">Reference <b>{ref}</b></div>
              <p className="vd-muted">A confirmation is on its way to {email}. Total {eur(total)}, paid at the property.</p>
              <button type="button" className="vd-btn vd-btn-acc" onClick={onClose}>Back to the site</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
