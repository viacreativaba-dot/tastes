import type { Metadata } from 'next';
import { Readex_Pro, Geist_Mono } from 'next/font/google';
import { Kuro } from '@pastetaste/kuro/kuro';
import '@pastetaste/kuro/kuro.css';
import type { CSSProperties } from 'react';
import { Suspense } from 'react';
import { cssVars } from '@pastetaste/kuro/tokens';

const face = Readex_Pro({ subsets: ['latin', 'latin-ext'], weight: ['200', '300', '400', '500'], variable: '--kr-face', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin', 'latin-ext'], weight: ['300', '400'], variable: '--kr-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'KURO Coffee Roasters · Sarajevo',
  description: 'Small-batch coffee roastery in Sarajevo: five coffees, a shop with a roast and taste filter, a subscription builder, three cafés and brew guides.',
};

export default function KuroPage() {
  return (
    <div className={`${face.variable} ${mono.variable}`} style={cssVars as CSSProperties}>
      <Suspense fallback={null}>
        <Kuro />
      </Suspense>
    </div>
  );
}
