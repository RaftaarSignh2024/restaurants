'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart, showToast } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [fulfillment, setFulfillment] = useState<'Takeaway' | 'Delivery'>('Takeaway');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card');
  const [promoCode, setPromoCode] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const discount = promoCode.trim().toUpperCase() === 'SOLIS10' ? +(subtotal * 0.1).toFixed(2) : 0;
  const taxable = Math.max(0, subtotal - discount);
  const tax = +(taxable * 0.08).toFixed(2);
  const deliveryFee = fulfillment === 'Delivery' ? 4.0 : 0;
  const total = +(taxable + tax + deliveryFee).toFixed(2);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          mobile,
          email,
          fulfillment,
          address: fulfillment === 'Delivery' ? address : undefined,
          paymentMethod,
          promoCode,
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            unitPrice: i.unitPrice,
            quantity: i.quantity,
            customizationSummary: i.customizationSummary
          }))
        })
      });

      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Checkout failed.');
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/orders/${data.order.id}`);
    } catch {
      showToast('Network error submitting order.');
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main style={{ paddingTop: '130px', paddingBottom: '6rem' }}>
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <span className="eyebrow">CHECKOUT</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>Your Bag is Empty</h1>
          <p style={{ color: 'var(--mocha)', marginBottom: '2rem' }}>
            Explore our single-origin espresso, matcha, and bakery offerings before checking out.
          </p>
          <Link href="/menu" className="btn btn-primary btn-lg">
            Browse Menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: '110px', paddingBottom: '5rem' }}>
      <div className="container">
        <span className="eyebrow">ONLINE ORDERING</span>
        <h1 className="section-title" style={{ marginBottom: '2.5rem' }}>Checkout</h1>

        <div className="editorial-split" style={{ alignItems: 'start' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.15rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setFulfillment('Takeaway')}
                className={`btn btn-md ${fulfillment === 'Takeaway' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1 }}
              >
                Cafe Pickup (Free)
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('Delivery')}
                className={`btn btn-md ${fulfillment === 'Delivery' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1 }}
              >
                Local Delivery ($4.00)
              </button>
            </div>

            <div className="field">
              <label htmlFor="c-name">Full Name</label>
              <input
                id="c-name"
                type="text"
                required
                placeholder="Clara Lindqvist"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="field">
                <label htmlFor="c-mobile">Mobile Number</label>
                <input
                  id="c-mobile"
                  type="tel"
                  required
                  placeholder="+1 555 234 5678"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  placeholder="clara@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {fulfillment === 'Delivery' && (
              <div className="field">
                <label htmlFor="c-address">Delivery Address</label>
                <textarea
                  id="c-address"
                  rows={2}
                  required
                  placeholder="Street address, apartment/suite, delivery notes"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            )}

            <div className="field">
              <label htmlFor="c-payment">Payment Method</label>
              <select
                id="c-payment"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option>Credit / Debit Card</option>
                <option>Apple Pay / Express</option>
                <option>Pay at Counter (Pickup)</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
              {submitting ? 'Placing Order...' : `Pay & Place Order · $${total.toFixed(2)}`}
            </button>
          </form>

          {/* Order Summary */}
          <aside
            style={{
              background: '#fff',
              border: '1px solid var(--border)',
              borderRadius: '4px',
              padding: '1.75rem'
            }}
          >
            <h2 style={{ fontSize: '1.5rem', margin: '0 0 1.25rem' }}>Order Summary</h2>
            <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '1.25rem' }}>
              {items.map((item) => (
                <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontSize: '0.9rem' }}>
                  <div>
                    <strong>
                      {item.quantity} × {item.name}
                    </strong>
                    {item.customizationSummary && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--mocha)' }}>
                        {item.customizationSummary}
                      </div>
                    )}
                  </div>
                  <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="field" style={{ marginBottom: '1.25rem' }}>
              <label htmlFor="promo">Promo Code (try SOLIS10)</label>
              <input
                id="promo"
                type="text"
                placeholder="SOLIS10"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gap: '0.45rem', fontSize: '0.9rem', color: 'var(--mocha)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--caramel)' }}>
                  <span>Discount (SOLIS10)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Delivery</span>
                <span>{deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : 'Free'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', color: 'var(--espresso)', borderTop: '1px solid var(--border)', paddingTop: '0.75rem', marginTop: '0.35rem' }}>
                <span>Total Payable</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
