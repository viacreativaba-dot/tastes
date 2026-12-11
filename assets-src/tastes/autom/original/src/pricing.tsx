'use client';

import { useState } from 'react';
import { Check, ArrowRight, Phone } from 'lucide-react';
import { PLANS, SLOTS, TOPICS } from './data';
import { Img } from './parts';

function Price({ v }: { v: number }) {
  const [i, d] = v.toFixed(2).split('.');
  return <p className="au-price"><b>${Number(i).toLocaleString('en-US')}</b><em>.{d}</em><span>/Month</span></p>;
}

export function Pricing({ onPick }: { onPick: (t: string) => void }) {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="au-toggle">
        <span className={yearly ? '' : 'is-on'}>Monthly</span>
        <button type="button" role="switch" aria-checked={yearly} aria-label="Bill annually" className={yearly ? 'is-on' : ''} onClick={() => setYearly(!yearly)}><i /></button>
        <span className={yearly ? 'is-on' : ''}>Annually (save 10%)</span>
      </div>
      <div className="au-tray au-plans">
        {PLANS.map((p) => (
          <article key={p.key} className={`au-card au-plan ${p.popular ? 'is-pop' : 'is-grey'}`}>
            <div className="au-plan-top">
              <span className={`au-tile ${p.popular ? 'is-iri' : ''}`}><i /></span>
              {p.popular && <span className="au-pop">Most Popular</span>}
            </div>
            <h3>{p.name}</h3>
            <p className="au-tag">{p.tag}</p>
            <Price v={yearly ? p.price * 0.9 : p.price} />
            <p className="au-bill">{yearly ? `Billed ${'$' + Math.round(p.price * 0.9 * 12).toLocaleString('en-US')} per year` : 'Billed monthly, cancel any time'} · setup ${p.setup.toLocaleString('en-US')}</p>
            <hr />
            <p className="au-lead">{p.lead}</p>
            <ul>{p.items.map((t) => <li key={t}><Check size={13} strokeWidth={2} />{t}</li>)}</ul>
            <a href="#book" className="au-btn is-block" onClick={() => onPick(p.key === 'starter' ? 'Inbox triage' : 'Not sure yet')}>{p.cta}</a>
          </article>
        ))}
      </div>
    </>
  );
}

export function Consult({ open, setOpen, topic, setTopic }: { open: boolean; setOpen: (b: boolean) => void; topic: string; setTopic: (t: string) => void }) {
  const [slot, setSlot] = useState(SLOTS[1]);
  const [done, setDone] = useState<null | { name: string; email: string; day: string }>(null);
  const [err, setErr] = useState('');
  const days = ['Mon, Nov 2', 'Tue, Nov 3', 'Wed, Nov 4', 'Thu, Nov 5', 'Fri, Nov 6'];
  const [day, setDay] = useState(days[1]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    const email = String(f.get('email') || '').trim();
    if (!name) return setErr('Please add your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Please enter a valid work email.');
    setErr('');
    setDone({ name, email, day });
  }

  return (
    <div id="book" className="au-iri">
      <div className="au-iri-head">
        <span className="au-avatar"><Img src="/images/autom/consultant.jpg" alt="Maya Okafor, automation lead" /></span>
        <span className="au-phone"><Phone size={18} strokeWidth={1.6} /></span>
      </div>
      <h3>Not sure which plan is right for you?</h3>
      <p>Book a free 30-minute AI strategy session with Maya Okafor, our automation lead.</p>
      {!open && <button type="button" className="au-btn" onClick={() => setOpen(true)}>Book a Free Consultation <ArrowRight size={14} className="au-arr" /></button>}
      {open && !done && (
        <form className="au-form" onSubmit={submit} noValidate>
          <div className="au-fields">
            <label>Name<input name="name" autoComplete="name" placeholder="Jane Cooper" /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" placeholder="jane@company.com" /></label>
            <label>Company<input name="company" autoComplete="organization" placeholder="Company name" /></label>
            <label>What to automate
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
          </div>
          <div className="au-pick" role="group" aria-label="Day">{days.map((d) => <button key={d} type="button" className={d === day ? 'is-on' : ''} onClick={() => setDay(d)}>{d}</button>)}</div>
          <div className="au-pick" role="group" aria-label="Time">{SLOTS.map((s) => <button key={s} type="button" className={s === slot ? 'is-on' : ''} onClick={() => setSlot(s)}>{s}</button>)}</div>
          {err && <p className="au-err" role="alert">{err}</p>}
          <button type="submit" className="au-btn">Confirm {day}, {slot}</button>
        </form>
      )}
      {done && (
        <div className="au-done" role="status">
          <b>You are booked, {done.name.split(' ')[0]}.</b>
          <span>{done.day} at {slot} (Pacific). A calendar invite and a short prep note are on their way to {done.email}.</span>
          <button type="button" className="au-link" onClick={() => { setDone(null); setOpen(false); }}>Close</button>
        </div>
      )}
    </div>
  );
}
