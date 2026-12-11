'use client';

import { useEffect, useRef, useState } from 'react';
import { WORKFLOWS } from './data';

type K = 'mail' | 'doc' | 'sheet' | 'chat' | 'cloud' | 'cal' | 'user' | 'folder';
const GL: Record<K, React.ReactNode> = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></>,
  doc: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  sheet: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M4 15h16M10 4v16" /></>,
  chat: <path d="M4 5h16v11H10l-4 4v-4H4z" />,
  cloud: <path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17 18z" />,
  cal: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  folder: <path d="M3 7h6l2 2h10v10H3z" />,
};
const JOBS: { label: string; icons: K[] }[] = [
  { label: 'Inbox triage', icons: ['mail', 'cal', 'chat'] },
  { label: 'Invoice processing', icons: ['doc', 'sheet', 'cloud', 'folder'] },
  { label: 'CRM sync', icons: ['user', 'sheet', 'cloud'] },
  { label: 'Support chat', icons: ['chat', 'mail', 'doc'] },
];
const Glyph = ({ k, x, y, s = 0.75 }: { k: K; x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#9a9a9f" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{GL[k]}</g>
);

const BARS = [40, 62, 50, 84, 70, 102, 92, 120];
function Dash({ m = false }: { m?: boolean }) {
  const f = m ? 1.15 : 1;
  return (
    <g>
      <rect width="420" height="340" rx="16" fill="#fff" stroke="#e2e2e5" />
      {[24, 38, 52].map((x) => <circle key={x} cx={x} cy="20" r="4" fill="#d4d4d8" />)}
      <text x="210" y="24" textAnchor="middle" fontSize={12 * f} fill="#8a8a8e">Your team</text>
      <rect x="20" y="52" width="250" height="170" rx="10" fill="#fafafa" stroke="#ececee" />
      <text x="36" y="76" fontSize={11 * f} fill="#8a8a8e">Hours saved per week</text>
      {BARS.map((h, i) => <rect key={i} className="au-bar" style={{ transitionDelay: `${0.5 + i * 0.07}s` }} x={40 + i * 28.5} y={205 - h} width="18" height={h} rx="4" fill={i === 7 ? '#3a3a3d' : '#d2d2d6'} />)}
      <rect x="282" y="52" width="118" height="170" rx="10" fill="#fafafa" stroke="#ececee" />
      <g transform="translate(341 134) rotate(-90)">
        <circle r="36" fill="none" stroke="#e6e6e8" strokeWidth="14" />
        <circle className="au-arc" r="36" fill="none" stroke="#3a3a3d" strokeWidth="14" />
      </g>
      <text x="341" y="139" textAnchor="middle" fontSize={15 * f} fontWeight="500" fill="#111">72%</text>
      <text x="341" y="204" textAnchor="middle" fontSize={11 * f} fill="#8a8a8e">Automated</text>
      {[['1,284', 'Emails triaged'], ['317', 'Invoices posted'], ['412 h', 'Hours returned']].map(([n, l], i) => (
        <g key={l} transform={`translate(${20 + i * 130} 236)`}>
          <rect width="120" height="84" rx="10" fill="#fafafa" stroke="#ececee" />
          <text x="14" y="38" fontSize={21 * f} fontWeight="500" fill="#111" letterSpacing="-0.5">{n}</text>
          <text x="14" y="58" fontSize={10.5 * f} fill="#8a8a8e">{l}</text>
          <rect x="14" y="68" width={30 + i * 14} height="4" rx="2" fill="#d2d2d6" />
        </g>
      ))}
    </g>
  );
}
const Mark = () => (
  <g transform="translate(0 3)" fill="none" stroke="#3a3a3d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="-18" y="-9" width="36" height="28" rx="10" />
    <path d="M0 -9V-19" />
    <circle cx="0" cy="-22" r="2.8" fill="#3a3a3d" />
    <path d="M-23 2v9M23 2v9" />
    <path d="M-7 6v.1M7 6v.1" strokeWidth="5.4" />
    <path d="M-6 13q6 4 12 0" strokeWidth="2.6" />
  </g>
);

function Dots({ ids, dur = 3.4 }: { ids: string[]; dur?: number }) {
  return <>{ids.map((id, i) => (
    <circle key={id} r="3" fill="#3a3a3d">
      <animateMotion dur={`${dur}s`} begin={`${i * 0.55}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href={`#${id}`} /></animateMotion>
    </circle>
  ))}</>;
}

export function Workflows() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduce(r);
    const el = ref.current;
    if (!el) return;
    if (r) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dy = [80, 180, 280, 380];
  const dPaths = dy.map((y) => `M345 ${y} C 430 ${y}, 430 230, 500 230`);
  const my = [30, 92, 154, 216];
  const lane = [352, 340, 328, 316];
  const mPaths = my.map((y, i) => `M300 ${y} H${lane[i] - 14} Q${lane[i]} ${y} ${lane[i]} ${y + 14} V282 C ${lane[i]} 318, 180 308, 180 340`);

  const lines = (paths: string[], pre: string, extra: string[]) => (
    <>
      <mask id={`${pre}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="800">
        {[...paths, ...extra].map((d, i) => <path key={i} className="au-draw" style={{ transitionDelay: `${i * 0.12}s` }} d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth="8" />)}
      </mask>
      <g mask={`url(#${pre}-m)`} fill="none" stroke="#b9b9bf" strokeWidth="1.3" strokeDasharray="3 5" strokeLinecap="round">
        {[...paths, ...extra].map((d, i) => <path key={i} id={`${pre}-p${i}`} d={d} />)}
      </g>
    </>
  );

  return (
    <section id="workflows" className="au-sheet au-wfsec">
      <p className="au-count">002 <i /> WORKFLOWS</p>
      <h2 className="au-h2">Four jobs your team should stop doing</h2>
      <p className="au-sub">The repetitive work that eats whole days. We automate it end to end and keep a human in the loop where it matters.</p>

      <div ref={ref} className={`au-wfd ${on ? 'is-in' : ''}`}>
        <svg className="au-wfd-d" viewBox="0 0 1200 460" role="img" aria-label="Your tools feed one AUTOM workflow engine, which reports to your team dashboard">
          {lines(dPaths, 'd', ['M630 230 H760'])}
          {JOBS.map((j, i) => (
            <g key={j.label}>
              <rect x="20" y={dy[i] - 26} width="140" height="52" rx="14" fill="#fff" stroke="#e2e2e5" />
              {j.icons.map((k, n) => <Glyph key={n} k={k} x={34 + n * 30} y={dy[i] - 9} />)}
              <text x="178" y={dy[i] + 5} fontSize="15" fontWeight="500" fill="#111">{j.label}</text>
            </g>
          ))}
          <rect x="500" y="150" width="130" height="160" rx="40" fill="#fff" stroke="#e2e2e5" />
          <g transform="translate(565 230)"><Mark /></g>
          <g transform="translate(760 60)"><Dash /></g>
          {!reduce && on && <Dots ids={['d-p0', 'd-p1', 'd-p2', 'd-p3', 'd-p4']} />}
        </svg>

        <svg className="au-wfd-m" viewBox="0 0 360 780" role="img" aria-label="Your tools feed one AUTOM workflow engine, which reports to your team dashboard">
          {lines(mPaths, 'm', ['M180 420 V470'])}
          {JOBS.map((j, i) => (
            <g key={j.label}>
              <rect x="0.5" y={my[i] - 26} width="299" height="52" rx="14" fill="#fff" stroke="#e2e2e5" />
              {j.icons.map((k, n) => <Glyph key={n} k={k} x={16 + n * 28} y={my[i] - 9} />)}
              <text x="140" y={my[i] + 5} fontSize="15" fontWeight="500" fill="#111">{j.label}</text>
            </g>
          ))}
          <rect x="140" y="340" width="80" height="80" rx="26" fill="#fff" stroke="#e2e2e5" />
          <g transform="translate(180 380) scale(.8)"><Mark /></g>
          <g transform="translate(0 470) scale(.857)"><Dash m /></g>
          {!reduce && on && <Dots ids={['m-p0', 'm-p1', 'm-p2', 'm-p3', 'm-p4']} dur={2.8} />}
        </svg>
      </div>

      <ul className="au-wf4">
        {WORKFLOWS.map((wf) => (
          <li key={wf.title}>
            <h3>{wf.title}</h3>
            <p>{wf.text}</p>
            <p className="au-wf4-s"><span>Typically saves</span><b>{wf.saves}</b></p>
          </li>
        ))}
      </ul>
    </section>
  );
}
