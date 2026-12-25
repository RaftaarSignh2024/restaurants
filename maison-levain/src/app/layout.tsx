import type { Metadata } from 'next';
import { DM_Serif_Display, Manrope } from 'next/font/google';
import './globals.css';
import LevainChrome from '@/components/LevainChrome';

const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400', variable: '--font-serif' });
const manrope = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'MAISON LEVAIN — Artisanal Boulangerie & Patisserie',
  description: 'Stone-ground sourdough, 27-layer cultured butter viennoiserie, and bespoke celebration cakes.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${manrope.variable}`}>
      <body>
        <LevainChrome>{children}</LevainChrome>
      </body>
    </html>
  );
}
