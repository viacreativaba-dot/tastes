import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import { Krumm } from '@pastetaste/krumm/krumm';
import '@pastetaste/krumm/krumm.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/krumm/tokens';

/* One family, three widths: Archivo at wdth 62 / wght 900 for the bent display type, 100 for text, 112 for the corner labels. */
const face = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--km-face', display: 'swap' });

export const metadata: Metadata = {
  title: 'Krumm · Motion & identity studio, Vienna',
  description: 'Motion and identity studio site: bending hero type, a rolling work drum with filters, services, numbers, the studio, a sortable project index and a brief form.',
};

export default function KrummPage() {
  return (
    <div className={face.variable} style={cssVars as CSSProperties}>
      <Krumm />
    </div>
  );
}
