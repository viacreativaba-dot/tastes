import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import { Vedra } from '@pastetaste/aveline/vedra';
import '@pastetaste/aveline/vedra.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/aveline/tokens';

const face = DM_Sans({ subsets: ['latin', 'latin-ext'], variable: '--vd-face', display: 'swap' });

export const metadata: Metadata = {
  title: 'Vedra · Lodges and rooms from the Alps to the Adriatic',
  description: 'Boutique stays site: night-lake hero with a booking bar, scroll-filled story, destination cards, property carousel, working booking flow with room galleries, testimonials, FAQ and footer.',
};

export default function AvelinePage() {
  return (
    <div className={face.variable} style={cssVars as CSSProperties}>
      <Vedra />
    </div>
  );
}
