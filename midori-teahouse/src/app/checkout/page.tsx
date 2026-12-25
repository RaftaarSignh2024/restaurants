'use client';

import { useState, type FormEvent } from 'react';
import { useCart } from '@/context/CartContext';

export default function MidoriCheckoutPage() {
  const { items, subtotal, clearCart, showToast } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName: name, email, items })
    });
    const data = await res.json();
    if (res.ok) {
      setOrderId(data.order.id);
      clearCart();
      showToast('Tea order confirmed!');
    }
  };

  if (orderId) {
    return (
      <main style={{ paddingTop: '130px', paddingBottom: '5rem' }}>
        <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <span className="eyebrow">ORDER CONFIRMED · {orderId}</span>
          <h1 className="section-title">Whisking your order now, {name}.</h1>
        </div>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: '640px' }}>
        <span className="eyebrow">PICKUP CHECKOUT</span>
        <h1 className="section-title" style={{ marginBottom: '2rem' }}>Complete Your Order</h1>
        <form onSubmit={submit} style={{ display: 'grid', gap: '1rem', background: '#fff', border: '1px solid var(--border)', padding: '2rem' }}>
          <div className="field"><label>Name</label><input required value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="field"><label>Email</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, paddingTop: '0.5rem' }}>
            <span>Total ({items.length} items)</span>
            <span>${(subtotal * 1.08).toFixed(2)}</span>
          </div>
          <button type="submit" className="btn btn-primary btn-lg" disabled={items.length === 0}>
            Place Pickup Order
          </button>
        </form>
      </div>
    </main>
  );
}
