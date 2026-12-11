import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Autom } from '@pastetaste/autom/autom';
import '@pastetaste/autom/autom.css';
import type { CSSProperties } from 'react';
import { cssVars } from '@pastetaste/autom/tokens';

const face = Geist({ subsets: ['latin', 'latin-ext'], variable: '--au-face', display: 'swap' });

export const metadata: Metadata = {
  title: 'AUTOM · AI workflow automation for small companies',
  description: 'Automation agency site: workflows we build, process, case results, an ROI calculator, pricing with a billing toggle, booking and FAQ.',
};

export default function AutomPage() {
  return (
    <div className={face.variable} style={cssVars as CSSProperties}>
      <Autom />
    </div>
  );
}
