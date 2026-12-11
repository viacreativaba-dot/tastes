'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from './data';

const COLS: { h: string; l: [string, string][] }[] = [
  { h: 'Product', l: [['Workflows', '#workflows'], ['Process', '#process'], ['Results', '#results'], ['ROI', '#roi'], ['Pricing', '#pricing']] },
  { h: 'Company', l: [['About', '#'], ['Careers', '#'], ['Contact', `mailto:${BRAND.email}`]] },
  { h: 'Resources', l: [['FAQ', '#faq'], ['Case studies', '#results'], ['Docs', '#']] },
  { h: 'Legal', l: [['Terms of use', '#'], ['Privacy policy', '#'], ['Cookie policy', '#'], ['Imprint', '#']] },
];

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const SOCIAL: { n: string; svg: React.ReactNode }[] = [
  { n: 'LinkedIn', svg: <g {...S}><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v1.5A6 6 0 0 1 16 8z" /></g> },
  { n: 'X', svg: <g {...S}><path d="M4 4l11.7 16H20L8.3 4z" /><path d="M4 20l6.8-6.8M13.2 10.8L20 4" /></g> },
  { n: 'Instagram', svg: <g {...S}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></g> },
  { n: 'YouTube', svg: <g {...S}><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5z" /></g> },
  { n: 'GitHub', svg: <g {...S}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></g> },
];

export function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="au-foot">
      <div className="au-foot-top">
        <div className="au-foot-brand">
          <a href="#top" className="au-logo">{BRAND.name}</a>
          <p>AI workflows that take the repetitive work off small teams.</p>
          <form className="au-news" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
            <input type="email" required placeholder={done ? 'Thanks, you are on the list.' : 'Get the monthly automation memo'} aria-label="Email address" disabled={done} />
            <button type="submit" aria-label="Subscribe" disabled={done}><ArrowRight size={16} strokeWidth={1.8} /></button>
          </form>
          <div className="au-soc">
            {SOCIAL.map((s) => <a key={s.n} href="#" aria-label={s.n}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">{s.svg}</svg></a>)}
          </div>
        </div>
        <nav className="au-foot-cols" aria-label="Footer">
          {COLS.map((c) => (
            <div key={c.h}>
              <h4>{c.h}</h4>
              <ul>{c.l.map(([t, href]) => <li key={t}><a href={href}>{t}</a></li>)}</ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="au-foot-bot">
        <p>© 2026 AUTOM Systems Inc.</p>
        <p>Made in San Francisco, {BRAND.address.split(',')[0]}</p>
        <p className="au-stat"><i />All systems operational</p>
      </div>
    </footer>
  );
}
