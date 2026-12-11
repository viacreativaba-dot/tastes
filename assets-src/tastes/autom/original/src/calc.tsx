'use client';

import { useState } from 'react';
import { PLANS, type PlanKey } from './data';
import { usd } from './parts';

const SHARE = 0.7; // share of the hours AUTOM removes

export function Calculator() {
  const [hours, setHours] = useState(30);
  const [rate, setRate] = useState(35);
  const [plan, setPlan] = useState<PlanKey>('starter');
  const p = PLANS.find((x) => x.key === plan)!;
  const saved = hours * 4.33 * rate * SHARE;
  const net = saved - p.price;
  const payback = net > 0 ? p.setup / net : null;
  const year = net * 12 - p.setup;

  return (
    <div className="au-tray au-calc">
      <div className="au-card au-calc-in">
        <label className="au-range">
          <span><b>Manual hours per week</b><output>{hours} h</output></span>
          <input type="range" min={2} max={120} value={hours} onChange={(e) => setHours(+e.target.value)} aria-label="Manual hours per week" />
        </label>
        <label className="au-range">
          <span><b>Average hourly cost</b><output>{usd(rate)}</output></span>
          <input type="range" min={12} max={120} value={rate} onChange={(e) => setRate(+e.target.value)} aria-label="Average hourly cost" />
        </label>
        <div className="au-seg" role="group" aria-label="Plan">
          {PLANS.map((x) => (
            <button key={x.key} type="button" aria-pressed={plan === x.key} className={plan === x.key ? 'is-on' : ''} onClick={() => setPlan(x.key)}>
              {x.key === 'starter' ? 'Starter' : 'Growth'} <small>{usd(x.price)}/mo</small>
            </button>
          ))}
        </div>
        <p className="au-note">We assume AUTOM removes {SHARE * 100}% of those hours, the average across our client workflows.</p>
      </div>
      <div className="au-card au-calc-out">
        <p className="au-mini">Estimated monthly savings</p>
        <p className="au-big" data-testid="savings">{usd(saved)}<span>.00</span></p>
        <dl>
          <div><dt>Plan cost</dt><dd>{usd(p.price)} / mo</dd></div>
          <div><dt>Net per month</dt><dd data-testid="net">{net >= 0 ? usd(net) : '-' + usd(-net)}</dd></div>
          <div><dt>One-off setup</dt><dd>{usd(p.setup)}</dd></div>
          <div><dt>Payback</dt><dd data-testid="payback">{payback ? (payback < 1 ? 'Under 1 month' : payback.toFixed(1) + ' months') : 'Not at this volume'}</dd></div>
          <div><dt>First-year result</dt><dd>{payback ? usd(year) : '-'}</dd></div>
        </dl>
        <a href="#book" className="au-btn">Book a Free Consultation</a>
      </div>
    </div>
  );
}
