'use client';

import { useState, type FormEvent } from 'react';

const MENU = [
  { id: 'margherita', name: 'Margherita DOP', cat: 'Wood-Fired Pizza', price: 18, desc: 'San Marzano tomato, fior di latte, basil, cold-pressed Sicilian olive oil.' },
  { id: 'diavola', name: 'Nduja & Hot Honey', cat: 'Wood-Fired Pizza', price: 21, desc: 'Calabrian nduja, smoked provola, wildflower chili honey, blistered sourdough crust.' },
  { id: 'cacio', name: 'Cacio e Pepe Tonnarelli', cat: 'Handmade Pasta', price: 22, desc: 'Fresh egg tonnarelli, 24-month Pecorino Romano, toasted Sarawak black pepper.' },
  { id: 'ragu', name: 'Slow-Braised Lamb Ragu', cat: 'Handmade Pasta', price: 26, desc: 'Hand-cut pappardelle, rosemary-braised lamb shoulder, aged Parmigiano.' },
  { id: 'burrata', name: 'Charred Peach & Burrata', cat: 'Antipasti', price: 17, desc: 'Pugliese burrata, wood-roasted stone fruit, pistachio dukkah, aged balsamic.' },
  { id: 'tiramisu', name: 'Espresso Mascarpone Tiramisu', cat: 'Dolci', price: 13, desc: 'Savoiardi soaked in single-origin espresso, whipped mascarpone, bitter cocoa.' }
];

const DOUGHS = [
  { id: '48h', label: '48h Classic Sourdough', price: 15 },
  { id: 'whole', label: 'Ancient Grain Einkorn', price: 17 }
];
const SAUCES = [
  { id: 'sanmarzano', label: 'San Marzano Tomato', price: 0 },
  { id: 'bianca', label: 'Garlic & Ricotta Bianca', price: 1 }
];
const TOPPINGS = [
  { id: 'burrata', label: 'Fresh Pugliese Burrata', price: 4 },
  { id: 'prosciutto', label: '24m Prosciutto di Parma', price: 5 },
  { id: 'truffle', label: 'Black Truffle & Mushroom', price: 5 }
];

export default function FaroClient() {
  const [cat, setCat] = useState('All');
  const [bag, setBag] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [dough, setDough] = useState(DOUGHS[0]);
  const [sauce, setSauce] = useState(SAUCES[0]);
  const [topping, setTopping] = useState(TOPPINGS[0]);

  const [resName, setResName] = useState('');
  const [resDate, setResDate] = useState('2026-12-27');
  const [resTime, setResTime] = useState('19:30');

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
  const customTotal = dough.price + sauce.price + topping.price;
  const bagTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);

  const handleCheckout = async () => {
    await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: bag }) });
    setBag([]);
    setBagOpen(false);
    notify('Order sent to the wood-fired oven!');
  };

  const handleReserve = async (e: FormEvent) => {
    e.preventDefault();
    await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: resName, date: resDate, time: resTime }) });
    setResOpen(false);
    setResName('');
    notify(`Table reserved for ${resName} on ${resDate} at ${resTime}`);
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>TRATTORIA FARO</strong>
          <nav className="nav">
            <a href="#menu">Menu</a>
            <a href="#builder">Pizza Studio</a>
            <a href="#visit">Hours</a>
          </nav>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setResOpen(true)}>Book Table</button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setBagOpen(true)}>
              Bag ({bag.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">COASTAL ITALIAN · 480°C OAK OVEN</span>
            <h1>Blistered Sourdough &amp; Coastal Pasta.</h1>
            <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
              48-hour naturally leavened Neapolitan pies, hand-rolled egg pasta, and natural
              Italian wines served in a sunlit terracotta dining room.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#menu" className="btn btn-primary">Explore Menu</a>
              <button type="button" className="btn btn-outline" onClick={() => setResOpen(true)}>Reserve Table</button>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/bakery.jpg" alt="Trattoria Faro artisanal table spread" />
          </div>
        </section>

        <section className="section" id="menu">
          <span className="eyebrow">LA CARTA</span>
          <h2 style={{ fontSize: '2.4rem', margin: '0 0 1.25rem' }}>Seasonal Kitchen Menu</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            {['All', 'Wood-Fired Pizza', 'Handmade Pasta', 'Antipasti', 'Dolci'].map((c) => (
              <button key={c} type="button" className={`btn btn-sm ${cat === c ? 'btn-dark' : 'btn-outline'}`} onClick={() => setCat(c)}>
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
                    <span className="price">${item.price}</span>
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{item.desc}</p>
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => addBag(item.id, item.name, item.price)}>
                  + Add to Order
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="builder">
          <div className="builder">
            <div>
              <span className="eyebrow">PIZZA STUDIO</span>
              <h2 style={{ fontSize: '2.2rem', margin: '0 0 1rem' }}>Build Your Wood-Fired Pie</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <small>1. Sourdough Base</small>
                  <div className="chip-row">
                    {DOUGHS.map((d) => (
                      <button key={d.id} type="button" className={`chip ${dough.id === d.id ? 'active' : ''}`} onClick={() => setDough(d)}>
                        {d.label} (${d.price})
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small>2. Sauce</small>
                  <div className="chip-row">
                    {SAUCES.map((s) => (
                      <button key={s.id} type="button" className={`chip ${sauce.id === s.id ? 'active' : ''}`} onClick={() => setSauce(s)}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small>3. Signature Topping</small>
                  <div className="chip-row">
                    {TOPPINGS.map((t) => (
                      <button key={t.id} type="button" className={`chip ${topping.id === t.id ? 'active' : ''}`} onClick={() => setTopping(t)}>
                        {t.label} (+${t.price})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ color: 'var(--ink)' }}>
              <span className="eyebrow">OVEN TICKET</span>
              <h3>Custom Neapolitan</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
                {dough.label} · {sauce.label} · {topping.label}
              </p>
              <strong style={{ fontSize: '1.6rem' }}>${customTotal.toFixed(2)}</strong>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => addBag(`custom-${dough.id}-${sauce.id}-${topping.id}`, `Custom Pizza (${topping.label})`, customTotal)}
              >
                Add Custom Pizza
              </button>
            </div>
          </div>
        </section>

        <footer className="section" id="visit" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
          <span>TRATTORIA FARO · 92 Harbor Walk · Tue–Sun 11:30 – 23:00</span>
          <span>© 2026 Trattoria Faro</span>
        </footer>
      </main>

      {bagOpen && (
        <div className="backdrop" onClick={(e) => e.target === e.currentTarget && setBagOpen(false)}>
          <div className="drawer">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>Your Order</h3>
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
              <button type="button" className="btn btn-primary" style={{ width: '100%' }} disabled={!bag.length} onClick={handleCheckout}>
                Place Kitchen Order
              </button>
            </div>
          </div>
        </div>
      )}

      {resOpen && (
        <div className="backdrop center" onClick={(e) => e.target === e.currentTarget && setResOpen(false)}>
          <div className="modal">
            <h3 style={{ margin: '0 0 1rem' }}>Reserve a Table</h3>
            <form onSubmit={handleReserve}>
              <div className="field">
                <label>Name</label>
                <input required value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Marco Rossi" />
              </div>
              <div className="field">
                <label>Date</label>
                <input type="date" required value={resDate} onChange={(e) => setResDate(e.target.value)} />
              </div>
              <div className="field">
                <label>Time</label>
                <select value={resTime} onChange={(e) => setResTime(e.target.value)}>
                  <option>18:00</option>
                  <option>19:30</option>
                  <option>21:00</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Confirm Reservation</button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
