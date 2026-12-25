import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import ShellChrome from '@/components/ShellChrome';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-serif'
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: 'MIDORI — Kyoto Matcha & Ceremonial Tea House',
  description: 'Stone-milled Uji matcha, rare single-cultivar oolongs, and seasonal wagashi in a quiet tatami tea room.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body>
        <CartProvider>
          <ShellChrome>{children}</ShellChrome>
        </CartProvider>
      </body>
    </html>
  );
}
