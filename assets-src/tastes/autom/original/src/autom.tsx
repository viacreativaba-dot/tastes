'use client';

import { useCallback, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { BRAND, FAQ, NAV } from './data';
import { LogoMarquee, Sheet } from './parts';
import { Calculator } from './calc';
import { Consult, Pricing } from './pricing';
import { DotField, HeroStat } from './hero';
import { Workflows } from './workflows';
import { Process } from './process';
import { Results } from './results';
import { Hook, HookA, HookB } from './hook';
import { Footer } from './footer';
import { ScrollUI } from './scrollui';
import { Loader } from './loader';
import { RevealFX } from './reveal';

export function Autom() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState('Not sure yet');
  const [faq, setFaq] = useState(0);
  const [menu, setMenu] = useState(false);
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <main className={`au ${ready ? 'is-ready' : ''}`}>
      <Loader onDone={onDone} />
      <ScrollUI />
      <RevealFX />
      <header className="au-nav">
        <a href="#top" className="au-logo">{BRAND.name}</a>
        <nav className={menu ? 'is-open' : ''}>{NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setMenu(false)}>{n.label}</a>)}</nav>
        <a href="#book" className="au-btn is-sm" onClick={() => setOpen(true)}>Book a call</a>
        <button type="button" className="au-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /></button>
      </header>

      <section id="top" className="au-sheet au-hero">
        <DotField />
        <div className="au-hero-main">
        <div className="au-hero-copy">
          <h1 className="au-hero-h"><span>Hand your busiest hours</span><br />to software.</h1>
          <p className="au-sub">We build AI workflows for small companies: inbox triage, invoice processing, CRM sync and support chatbots, live in three weeks.</p>
          <div className="au-cta-row">
            <a href="#book" className="au-btn is-grey" onClick={() => setOpen(true)}>Book a free consultation <ArrowRight size={14} /></a>
            <a href="#pricing" className="au-btn is-line">See pricing</a>
          </div>
        </div>
        <ul className="au-hero-stats">
          <HeroStat to={1284} label="Emails triaged" go={ready} />
          <HeroStat to={317} label="Invoices posted" go={ready} />
          <HeroStat to={2096} label="Chats resolved" go={ready} />
          <HeroStat to={412} label="Hours returned" go={ready} />
        </ul>
        </div>
        <LogoMarquee />
      </section>

      <Workflows />

      <HookA />
      <Process />

      <Results />

      <HookB />
      <Sheet cloud="right" id="roi" n="005" label="ROI CALCULATOR" title="What is the manual work costing you?" sub="Move the sliders. The estimate updates instantly, with setup and plan cost included.">
        <Calculator />
      </Sheet>

      <Sheet cloud="left" id="pricing" n="006" label="PRICING" title="Built for Growth at Every Stage" sub="Whether you’re starting small or scaling fast, we have an automation plan that fits.">
        <Pricing onPick={(t) => { setTopic(t); setOpen(true); }} />
        <Consult open={open} setOpen={setOpen} topic={topic} setTopic={setTopic} />
      </Sheet>

      <Sheet cloud="right" id="faq" n="007" label="FAQ" title="Questions small teams ask first">
        <div className="au-tray au-faq">
          {FAQ.map((f, i) => (
            <div key={f.q} className={`au-card au-q ${faq === i ? 'is-open' : ''}`}>
              <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}<Plus size={16} strokeWidth={1.6} /></button>
              <div className="au-a"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </Sheet>

      <Hook onBook={() => setOpen(true)} />
      <Footer />
    </main>
  );
}
