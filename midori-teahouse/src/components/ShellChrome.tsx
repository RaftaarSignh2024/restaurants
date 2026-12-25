'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, X, Minus, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function ShellChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const { items, totalCount, subtotal, drawerOpen, setDrawerOpen, updateQty, removeItem } = useCart();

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
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="16" cy="16" r="5" fill="#5A7D4C" />
            </svg>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', letterSpacing: '0.12em' }}>
              MIDORI
            </span>
          </Link>

          <nav className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/menu">Tea &amp; Wagashi</Link>
            <Link href="/reserve">Tatami Room</Link>
            <Link href="/checkout">Order</Link>
          </nav>

          <div className="header-actions">
            <Link href="/reserve" className={`btn btn-sm ${overHero ? 'btn-outline-light' : 'btn-outline'}`}>
              Book Ceremony
            </Link>
            <button
              type="button"
              className="cart-trigger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Tea Bag"
            >
              <ShoppingBag size={18} />
              {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', letterSpacing: '0.1em' }}>
                MIDORI
              </strong>
              <p style={{ marginTop: '0.85rem' }}>
                Stone-milled Kyoto matcha, single-cultivar loose leaf, and seasonal wagashi.
              </p>
            </div>
            <div className="footer-col">
              <h4>Explore</h4>
              <Link href="/">Home</Link>
              <Link href="/menu">Tea Menu</Link>
              <Link href="/reserve">Tatami Reservations</Link>
            </div>
            <div className="footer-col">
              <h4>Tea Room</h4>
              <p>118 Mercer Alley, Quiet Quarter</p>
              <p>Tue–Sun: 09:00 – 20:00</p>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <p>concierge@midoriteahouse.com</p>
              <p>+1 (555) 391-8820</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 MIDORI KYOTO TEA HOUSE.</span>
            <span>UJI · YAME · KYOTO</span>
          </div>
        </div>
      </footer>

      {drawerOpen && (
        <div
          className="drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="drawer-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.85rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Tea Bag</h3>
              <button type="button" onClick={() => setDrawerOpen(false)} style={{ background: 'transparent', border: '1px solid var(--border)', width: '32px', height: '32px', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0', display: 'grid', gap: '0.75rem', alignContent: 'start' }}>
              {items.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>Your tea bag is empty.</p>
              ) : (
                items.map((item) => (
                  <div key={item.key} style={{ background: '#fff', border: '1px solid var(--border)', padding: '0.85rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <strong>{item.name}</strong>
                      <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                    </div>
                    {item.note && <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>{item.note}</div>}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                        <button type="button" onClick={() => updateQty(item.key, -1)} style={{ width: '24px', height: '24px', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer' }}><Minus size={12} /></button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateQty(item.key, 1)} style={{ width: '24px', height: '24px', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer' }}><Plus size={12} /></button>
                      </div>
                      <button type="button" onClick={() => removeItem(item.key)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '0.8rem' }}>Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', fontWeight: 600 }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <Link href="/checkout" className="btn btn-primary btn-block" onClick={() => setDrawerOpen(false)}>
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
