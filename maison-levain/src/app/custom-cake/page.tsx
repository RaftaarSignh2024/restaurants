'use client';

import { useState, type FormEvent } from 'react';

const SIZES = [
  { label: '6-inch (Serves 8–10)', price: 68 },
  { label: '8-inch (Serves 14–18)', price: 96 },
  { label: '10-inch Two-Tier (Serves 28+)', price: 165 }
];
const SPONGES = ['Madagascar Vanilla Bean', 'Valrhona 70% Chocolate', 'Sicilian Pistachio'];
const FILLINGS = ['Raspberry Rose Compote', 'Salted Brown-Butter Caramel', 'Hazelnut Praline Crisp'];

export default function CustomCakePage() {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [sponge, setSponge] = useState(SPONGES[0]);
  const [filling, setFilling] = useState(FILLINGS[0]);
  const [inscription, setInscription] = useState('');
  const [name, setName] = useState('');
  const [pickupDate, setPickupDate] = useState('2026-12-28');
  const [orderId, setOrderId] = useState<string | null>(null);

  const selectedSize = SIZES[sizeIdx];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, pickupDate, size: selectedSize.label, sponge, filling, inscription, total: selectedSize.price })
    });
    const data = await res.json();
    if (res.ok) setOrderId(data.order.id);
  };

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container editorial-split" style={{ alignItems: 'start' }}>
        <div>
          <span className="eyebrow">BESPOKE PATISSERIE</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>Custom Celebration Cake</h1>
          <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
            Hand-frosted in Swiss meringue buttercream with seasonal botanicals. Require 48 hours notice.
          </p>
          <div className="editorial-media">
            <img src="/images/bakery.jpg" alt="Custom cake and pastries" />
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '2rem', borderRadius: '4px' }}>
          {orderId ? (
            <div>
              <span className="eyebrow">PRE-ORDER CONFIRMED · {orderId}</span>
              <h2>Your cake is scheduled for {pickupDate}, {name}.</h2>
              <p style={{ color: 'var(--muted)' }}>{selectedSize.label} · {sponge} · {filling}</p>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'grid', gap: '1.1rem' }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>1. Cake Size</span>
                <div style={{ display: 'grid', gap: '0.45rem' }}>
                  {SIZES.map((s, i) => (
                    <button key={s.label} type="button" onClick={() => setSizeIdx(i)} className={`btn btn-sm ${sizeIdx === i ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'space-between' }}>
                      <span>{s.label}</span>
                      <span>${s.price}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="field"><label>2. Sponge</label><select value={sponge} onChange={(e) => setSponge(e.target.value)}>{SPONGES.map((s) => <option key={s}>{s}</option>)}</select></div>
              <div className="field"><label>3. Filling</label><select value={filling} onChange={(e) => setFilling(e.target.value)}>{FILLINGS.map((f) => <option key={f}>{f}</option>)}</select></div>
              <div className="field"><label>Inscription (Optional)</label><input value={inscription} onChange={(e) => setInscription(e.target.value)} placeholder="Happy Birthday, Clara" /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="field"><label>Your Name</label><input required value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div className="field"><label>Pickup Date</label><input type="date" required value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} /></div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg">Pre-Order Cake · ${selectedSize.price}</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
