import type { Metadata } from 'next';
import { Funnel_Display, Funnel_Sans } from 'next/font/google';
import { Hod } from '@pastetaste/hod/hod';
import '@pastetaste/hod/hod.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/hod/tokens';

const display = Funnel_Display({ subsets: ['latin', 'latin-ext'], weight: 'variable', variable: '--hd-display', display: 'swap' });
const text = Funnel_Sans({ subsets: ['latin', 'latin-ext'], weight: 'variable', variable: '--hd-text', display: 'swap' });

export const metadata: Metadata = {
  title: 'hod · Architecture & interiors, Chicago since 1971',
  description: 'Architecture and interior agency site: studio history, filterable works with a project view, values, team, awards and a project enquiry form.',
};

export default function HodPage() {
  return (
    <div className={`${display.variable} ${text.variable}`} style={cssVars as CSSProperties}>
      <Hod />
    </div>
  );
}
