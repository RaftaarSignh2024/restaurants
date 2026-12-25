'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, updateQuantity, removeItem, subtotal } = useCart();

  if (!drawerOpen) return null;

  const estimatedTax = +(subtotal * 0.08).toFixed(2);

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setDrawerOpen(false);
      }}
    >
      <div className="drawer-panel" role="dialog" aria-modal="true" aria-label="Shopping Cart">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Your Order</h3>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close cart"
            style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: '4px', width: '34px', height: '34px', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {items.length === 0 ? (
            <div style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--mocha)' }}>
              <p>Your bag is currently empty.</p>
              <Link href="/menu" className="btn btn-outline btn-sm" onClick={() => setDrawerOpen(false)}>
                Explore Menu
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                style={{
                  background: '#fff',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  padding: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div>
                    <strong style={{ fontSize: '0.95rem' }}>{item.name}</strong>
                    {item.customizationSummary && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--mocha)' }}>
                        {item.customizationSummary}
                      </div>
                    )}
                  </div>
                  <strong style={{ fontSize: '0.92rem' }}>
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, -1)}
                      aria-label="Decrease quantity"
                      style={{ width: '26px', height: '26px', border: '1px solid var(--border-strong)', background: 'transparent', borderRadius: '4px', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, 1)}
                      aria-label="Increase quantity"
                      style={{ width: '26px', height: '26px', border: '1px solid var(--border-strong)', background: 'transparent', borderRadius: '4px', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label="Remove item"
                    style={{ background: 'transparent', border: 'none', color: 'var(--mocha)', cursor: 'pointer' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.35rem', color: 'var(--mocha)' }}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.85rem', color: 'var(--mocha)' }}>
            <span>Estimated Tax (8%)</span>
            <span>${estimatedTax.toFixed(2)}</span>
          </div>
          <Link
            href="/checkout"
            className="btn btn-primary btn-block"
            onClick={() => setDrawerOpen(false)}
            style={{ pointerEvents: items.length === 0 ? 'none' : 'auto', opacity: items.length === 0 ? 0.5 : 1 }}
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
