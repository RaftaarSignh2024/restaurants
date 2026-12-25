import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import VesperChrome from '@/components/VesperChrome';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-serif' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'ATELIER VESPER — Wood-Fired Bistro & Natural Wine Bar',
  description: 'Seasonal wood-fired tasting menus and low-intervention European wines in a candlelit dining room.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <VesperChrome>{children}</VesperChrome>
      </body>
    </html>
  );
}
