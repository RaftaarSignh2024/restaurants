'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LevainChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const overHero = isHome && !scrolled;

  return (
    <>
      <header className={`site-header ${overHero ? 'over-hero' : 'solid'}`}>
        <div className="container header-inner">
          <Link href="/" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', letterSpacing: '0.06em' }}>
            MAISON LEVAIN
          </Link>
          <nav className="nav-links">
            <Link href="/">Daily Bake</Link>
            <Link href="/custom-cake">Custom Cakes</Link>
          </nav>
          <Link href="/custom-cake" className={`btn btn-sm ${overHero ? 'btn-outline-light' : 'btn-primary'}`}>
            Pre-Order Cake
          </Link>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>MAISON LEVAIN</strong>
              <p style={{ marginTop: '0.75rem' }}>36-hour cold-fermented sourdough &amp; French cultured butter patisserie.</p>
            </div>
            <div className="footer-col">
              <h4>Bakery</h4>
              <Link href="/">Daily Bake</Link>
              <Link href="/custom-cake">Custom Celebration Cakes</Link>
            </div>
            <div className="footer-col">
              <h4>Visit Us</h4>
              <p>94 Bedford St, West Village</p>
              <p>Daily: 07:00 – 18:00</p>
              <p>bonjour@maisonlevain.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 MAISON LEVAIN.</span>
            <span>BOULANGERIE · PATISSERIE</span>
          </div>
        </div>
      </footer>
    </>
  );
}
