'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, X } from 'lucide-react';
import { useAura } from '@/context/AuraContext';

export default function AuraChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const { bag, open, setOpen, subtotal, count, clear } = useAura();
  const [checkedOut, setCheckedOut] = useState(false);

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
          <Link href="/" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', letterSpacing: '0.06em' }}>
            AURA BOTANICALS
          </Link>
          <nav className="nav-links">
            <Link href="/">Formulations</Link>
            <Link href="/routine">Routine Builder</Link>
          </nav>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Link href="/routine" className={`btn btn-sm ${overHero ? 'btn-outline-light' : 'btn-outline'}`}>
              Build Routine
            </Link>
            <button type="button" className="cart-trigger" onClick={() => setOpen(true)} aria-label="Open Bag">
              <ShoppingBag size={18} />
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>AURA BOTANICALS</strong>
              <p style={{ marginTop: '0.75rem' }}>Botanical skincare and architectural fragrance crafted in small numbered batches.</p>
            </div>
            <div className="footer-col">
              <h4>Apothecary</h4>
              <Link href="/">Formulations</Link>
              <Link href="/routine">Routine Builder</Link>
            </div>
            <div className="footer-col">
              <h4>Flagship</h4>
              <p>312 Howard St, SoHo</p>
              <p>Daily: 10:00 – 19:00</p>
              <p>care@aurabotanicals.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 AURA BOTANICALS.</span>
            <span>KYOTO · GRASSE</span>
          </div>
        </div>
      </footer>

      {open && (
        <div className="drawer-backdrop" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="drawer-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.85rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Apothecary Bag</h3>
              <button type="button" onClick={() => setOpen(false)} style={{ background: 'transparent', border: '1px solid var(--border)', width: '32px', height: '32px', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0', display: 'grid', gap: '0.75rem', alignContent: 'start' }}>
              {checkedOut ? (
                <p>Thank you — your apothecary order has been confirmed.</p>
              ) : bag.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>Your bag is empty.</p>
              ) : (
                bag.map((item) => (
                  <div key={item.id} style={{ background: '#fff', border: '1px solid var(--border)', padding: '0.85rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{item.qty} × {item.name}</span>
                    <strong>${(item.price * item.qty).toFixed(2)}</strong>
                  </div>
                ))
              )}
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.85rem', fontWeight: 600 }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-block"
                disabled={bag.length === 0}
                onClick={() => { clear(); setCheckedOut(true); }}
              >
                Complete Order
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
