'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, X } from 'lucide-react';
import Logo from './Logo';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, setDrawerOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header className={`site-header ${overHero ? 'over-hero' : 'solid'}`}>
        <div className="container header-inner">
          <Link href="/" aria-label="Solis Roastery Home">
            <Logo light={overHero} />
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            <Link href="/">Home</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/story">Our Story</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div className="header-actions">
            <Link
              href="/menu"
              className={`btn btn-sm header-cta-hide ${overHero ? 'btn-outline-light' : 'btn-outline'}`}
            >
              Order Online
            </Link>
            <Link href="/reserve" className="btn btn-sm btn-caramel header-cta-hide">
              Reserve a Table
            </Link>
            <button
              type="button"
              className="cart-trigger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag size={18} />
              {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle Mobile Menu"
              onClick={() => setMobileOpen((p) => !p)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/menu" onClick={() => setMobileOpen(false)}>Menu</Link>
          <Link href="/story" onClick={() => setMobileOpen(false)}>Our Story</Link>
          <Link href="/gallery" onClick={() => setMobileOpen(false)}>Gallery</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          <Link href="/reserve" className="btn btn-primary btn-block" onClick={() => setMobileOpen(false)}>
            Reserve a Table
          </Link>
        </div>
      )}
    </>
  );
}
