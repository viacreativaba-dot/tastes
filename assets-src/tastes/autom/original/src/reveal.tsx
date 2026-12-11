'use client';

import { useEffect } from 'react';

/** Selectors revealed on scroll. Children of a group get a stagger index. Tagging happens in JS, so without JS everything stays visible. */
const GROUPS: { sel: string; mode?: 'scale' }[] = [
  { sel: '.au-sheet > .au-count' }, { sel: '.au-sheet > .au-sub' },
  { sel: '.au-wfd' }, { sel: '.au-wf4 > li' },
  { sel: '.au-ps.is-card', mode: 'scale' },
  { sel: '.au-rs-cap' }, { sel: '.au-rc', mode: 'scale' }, { sel: '.au-cs4 > li' },
  { sel: '.au-calc > .au-card' },
  { sel: '.au-toggle' }, { sel: '.au-plan', mode: 'scale' }, { sel: '.au-iri' },
  { sel: '.au-q' },
  { sel: '.au-hook .au-btn' }, { sel: '.au-hook-link' },
  { sel: '.au-foot-brand' }, { sel: '.au-foot-cols > div' }, { sel: '.au-foot-bot' },
];
const HEADS = '.au-sheet > .au-h2, .au-hook-h';

function splitWords(el: HTMLElement) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((ch) => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (ch.textContent || '').split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) frag.appendChild(document.createTextNode(' '));
          else {
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.className = 'wi'; i.textContent = tok;
            w.appendChild(i); frag.appendChild(w);
          }
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1 && (ch as HTMLElement).tagName !== 'BR') walk(ch);
    });
  };
  el.setAttribute('aria-label', el.textContent || '');
  walk(el);
}
function lineDelays(el: HTMLElement) {
  const words = Array.from(el.querySelectorAll<HTMLElement>('.w'));
  let line = -1, top = -999, n = 0;
  words.forEach((w) => {
    const t = Math.round(w.offsetTop / 6);
    if (t !== top) { top = t; line++; n = 0; }
    w.style.setProperty('--wd', `${line * 110 + n * 28}ms`);
    n++;
  });
}

export function RevealFX() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.querySelector('main.au');
    if (!root) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).setAttribute('data-in', '1'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });

    GROUPS.forEach(({ sel, mode }) => {
      root.querySelectorAll<HTMLElement>(sel).forEach((el, i) => {
        if (el.closest('.au-hero')) return;
        const sib = el.parentElement ? Array.from(el.parentElement.querySelectorAll(`:scope > ${sel.split(' ').pop()}`)) : [];
        el.style.setProperty('--ri', String(Math.max(0, sib.indexOf(el))));
        if (!el.hasAttribute('data-r')) el.setAttribute('data-r', mode || '1');
        if (!el.hasAttribute('data-in')) io.observe(el);
      });
    });
    const heads = Array.from(root.querySelectorAll<HTMLElement>(HEADS));
    heads.forEach((h) => { splitWords(h); lineDelays(h); h.setAttribute('data-rh', '1'); if (!h.hasAttribute('data-in')) io.observe(h); });
    let rt = 0;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => heads.forEach(lineDelays), 150); };
    window.addEventListener('resize', onResize);

    // gentle parallax on the big process numerals (about 10% slower than scroll)
    const nums = Array.from(root.querySelectorAll<HTMLElement>('.au-psn'));
    let raf = 0;
    const par = () => {
      raf = 0;
      const vh = window.innerHeight;
      nums.forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const c = r.top + r.height / 2 - vh / 2;
        n.style.transform = `translate3d(0,${(c * 0.1).toFixed(1)}px,0)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(par); };
    par();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); clearTimeout(rt); cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); window.removeEventListener('scroll', onScroll); };
  }, []);
  return null;
}
