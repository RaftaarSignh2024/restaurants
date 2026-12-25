'use client';

import { useState, type FormEvent } from 'react';

const MENU = [
  { id: 'shakshuka', name: 'Harissa & Baked Egg Shakshuka', cat: 'Plates', price: 17, desc: 'Wood-roasted San Marzano tomatoes, spiced peppers, whipped labneh, grilled pita.' },
  { id: 'feta-tartine', name: 'Whipped Feta & Fig Tartine', cat: 'Tartines', price: 15, desc: 'Charred country levain, Greek feta, black mission figs, wild thyme honey, dukkah.' },
  { id: 'halloumi-bowl', name: 'Seared Halloumi & Herb Grain Bowl', cat: 'Plates', price: 18, desc: 'Crispy halloumi, farro, pickled red onion, avocado, lemon-tahini dressing.' },
  { id: 'pistachio-brioche', name: 'Orange Blossom Brioche Toast', cat: 'Sweets', price: 16, desc: 'Thick-cut milk brioche, mascarpone cream, crushed pistachios, blood orange syrup.' },
  { id: 'aegean-tonic', name: 'Cold-Pressed Pomegranate & Mint', cat: 'Pressed Juices', price: 8.5, desc: 'Fresh pomegranate, Meyer lemon, crushed garden mint, sparkling spring water.' },
  { id: 'golden-ginger', name: 'Turmeric, Pineapple & Ginger Shot', cat: 'Pressed Juices', price: 7, desc: 'Cold-pressed Hawaiian ginger, fresh turmeric root, cayenne, sea salt.' }
];

export default function AlbaClient() {
  const [cat, setCat] = useState('All');
  const [bag, setBag] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [resName, setResName] = useState('');
  const [resSeating, setResSeating] = useState('Sunlit Courtyard Patio');

  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 3000);
  };

  const addBag = (id: string, name: string, price: number) => {
    setBag((p) => {
      const ex = p.find((i) => i.id === id);
      return ex ? p.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...p, { id, name, price, qty: 1 }];
    });
    notify(`Added ${name}`);
  };

  const filtered = cat === 'All' ? MENU : MENU.filter((m) => m.cat === cat);
  const bagTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);

  const handleCheckout = async () => {
    await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: bag }) });
    setBag([]);
    setBagOpen(false);
    notify('Brunch pickup order confirmed!');
  };

  const handleReserve = async (e: FormEvent) => {
    e.preventDefault();
    await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: resName, seating: resSeating }) });
    setResOpen(false);
    setResName('');
    notify(`Patio table booked for ${resName} (${resSeating})`);
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem' }}>ALBA</strong>
          <nav className="nav">
            <a href="#menu">All-Day Menu</a>
            <a href="#visit">Courtyard</a>
          </nav>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setResOpen(true)}>Book Patio</button>
            <button type="button" className="btn btn-aegean btn-sm" onClick={() => setBagOpen(true)}>
              Bag ({bag.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">MEDITERRANEAN ALL-DAY BRUNCH</span>
            <h1>Sunlit Mornings, <span style={{ fontStyle: 'italic', color: 'var(--aegean)' }}>Aegean</span> Plates.</h1>
            <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
              Wood-baked shakshuka, whipped feta levain tartines, and cold-pressed citrus tonics
              served daily in our olive-tree courtyard.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#menu" className="btn btn-aegean">Explore Brunch</a>
              <button type="button" className="btn btn-ochre" onClick={() => setResOpen(true)}>Reserve Patio Table</button>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/hero.jpg" alt="Alba sunlit cafe counter" />
          </div>
        </section>

        <section className="section" id="menu">
          <span className="eyebrow">08:00 – 16:00 DAILY</span>
          <h2 style={{ fontSize: '2.5rem', margin: '0 0 1.25rem' }}>All-Day Brunch &amp; Pressed Juices</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            {['All', 'Plates', 'Tartines', 'Pressed Juices', 'Sweets'].map((c) => (
              <button key={c} type="button" className={`btn btn-sm ${cat === c ? 'btn-aegean' : 'btn-outline'}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid-3">
            {filtered.map((item) => (
              <article className="card" key={item.id}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3>{item.name}</h3>
                    <span className="price">${item.price.toFixed(2)}</span>
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{item.desc}</p>
                </div>
                <button type="button" className="btn btn-aegean btn-sm" onClick={() => addBag(item.id, item.name, item.price)}>
                  + Add to Bag
                </button>
              </article>
            ))}
          </div>
        </section>

        <footer className="section" id="visit" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
          <span>ALBA BRUNCH CLUB · 310 Mercer Courtyard · Daily 08:00 – 16:00</span>
          <span>© 2026 Alba Brunch Club</span>
        </footer>
      </main>

      {bagOpen && (
        <div className="backdrop" onClick={(e) => e.target === e.currentTarget && setBagOpen(false)}>
          <div className="drawer">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>Pickup Bag</h3>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setBagOpen(false)}>Close</button>
              </div>
              <div style={{ marginTop: '1rem', display: 'grid', gap: '0.75rem' }}>
                {bag.length === 0 ? <p>Your bag is empty.</p> : bag.map((i) => (
                  <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{i.qty} × {i.name}</span>
                    <strong>${(i.price * i.qty).toFixed(2)}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 700 }}>
                <span>Total</span>
                <span>${bagTotal.toFixed(2)}</span>
              </div>
              <button type="button" className="btn btn-aegean" style={{ width: '100%' }} disabled={!bag.length} onClick={handleCheckout}>
                Place Pickup Order
              </button>
            </div>
          </div>
        </div>
      )}

      {resOpen && (
        <div className="backdrop center" onClick={(e) => e.target === e.currentTarget && setResOpen(false)}>
          <div className="modal">
            <h3 style={{ margin: '0 0 1rem' }}>Reserve Brunch Table</h3>
            <form onSubmit={handleReserve}>
              <div className="field">
                <label>Name</label>
                <input required value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Elena Vance" />
              </div>
              <div className="field">
                <label>Seating</label>
                <select value={resSeating} onChange={(e) => setResSeating(e.target.value)}>
                  <option>Sunlit Courtyard Patio</option>
                  <option>Olive Tree Booth</option>
                  <option>Juice &amp; Espresso Bar</option>
                </select>
              </div>
              <button type="submit" className="btn btn-aegean" style={{ width: '100%' }}>Confirm Table</button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
