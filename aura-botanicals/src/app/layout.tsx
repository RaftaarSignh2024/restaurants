import type { Metadata } from 'next';
import { Instrument_Serif, Manrope } from 'next/font/google';
import './globals.css';
import { AuraProvider } from '@/context/AuraContext';
import AuraChrome from '@/components/AuraChrome';

const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif' });
const manrope = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'AURA BOTANICALS — Apothecary & Architectural Fragrance',
  description: 'Cold-pressed botanical skincare and small-batch eau de parfum formulated in Kyoto and Grasse.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${manrope.variable}`}>
      <body>
        <AuraProvider>
          <AuraChrome>{children}</AuraChrome>
        </AuraProvider>
      </body>
    </html>
  );
}
