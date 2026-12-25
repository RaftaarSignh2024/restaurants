'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function VesperChrome({ children }: { children: ReactNode }) {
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
          <Link href="/" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', letterSpacing: '0.08em' }}>
            ATELIER VESPER
          </Link>
          <nav className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/menu">Tasting &amp; Cellar</Link>
            <Link href="/reserve">Reservations</Link>
          </nav>
          <Link href="/reserve" className={`btn btn-sm ${overHero ? 'btn-outline-light' : 'btn-primary'}`}>
            Reserve a Table
          </Link>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>ATELIER VESPER</strong>
              <p style={{ marginTop: '0.75rem' }}>Open-hearth seasonal kitchen &amp; 400-bottle natural wine cellar.</p>
            </div>
            <div className="footer-col">
              <h4>Dining</h4>
              <Link href="/">Home</Link>
              <Link href="/menu">Tasting Menu</Link>
              <Link href="/reserve">Book a Table</Link>
            </div>
            <div className="footer-col">
              <h4>Hours &amp; Address</h4>
              <p>72 Crosby St, SoHo</p>
              <p>Wed–Sun: 17:30 – 23:30</p>
              <p>reservations@ateliervesper.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 ATELIER VESPER.</span>
            <span>BISTRO · CELLAR</span>
          </div>
        </div>
      </footer>
    </>
  );
}
