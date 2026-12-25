'use client';

import { useState, type FormEvent } from 'react';

const MENU = [
  { id: 'yuzu-shio', name: 'Yuzu Shio Ramen', cat: 'Ramen', price: 18, desc: 'Clear dashi & free-range chicken broth, Kochi yuzu peel, chashu, ajitama egg.' },
  { id: 'black-garlic', name: 'Black Garlic Tonkotsu', cat: 'Ramen', price: 20, desc: '18-hour pork bone broth, charred mayu oil, thick-cut belly, wood ear mushrooms.' },
  { id: 'tsukune', name: 'Binchotan Tsukune Skewers', cat: 'Yakitori', price: 14, desc: 'Charcoal-grilled chicken meatballs glazed in tare, cured egg yolk dip.' },
  { id: 'crispy-karaage', name: 'Shio Koji Karaage', cat: 'Yakitori', price: 13, desc: 'Double-fried ginger chicken, yuzu kosho kewpie, pickled daikon.' },
  { id: 'yuzu-highball', name: 'Toki Yuzu Highball', cat: 'Highballs', price: 15, desc: 'Japanese whisky, super-carbonated mineral soda, frozen yuzu sphere.' },
  { id: 'matcha-highball', name: 'Zero-Proof Matcha Spritz', cat: 'Highballs', price: 11, desc: 'Ceremonial Uji matcha, cucumber tonic, shiso leaf.' }
];

const BROTHS = [
  { id: 'tonkotsu', label: '18h Rich Tonkotsu', price: 17 },
  { id: 'yuzu-shio', label: 'Clear Yuzu Shio', price: 16 },
  { id: 'spicy-miso', label: 'Spicy Red Miso', price: 17 }
];
const NOODLES = [
  { id: 'firm', label: 'Katame (Firm)' },
  { id: 'regular', label: 'Futsu (Regular)' }
];
const EXTRAS = [
  { id: 'ajitama', label: 'Ajitama Soft Egg', price: 2.5 },
  { id: 'chashu', label: 'Extra Pork Chashu', price: 4.5 },
  { id: 'truffle-butter', label: 'Black Garlic Tare', price: 2 }
];

export default function NoriClient() {
  const [cat, setCat] = useState('All');
  const [bag, setBag] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [broth, setBroth] = useState(BROTHS[0]);
  const [noodle, setNoodle] = useState(NOODLES[0]);
  const [extra, setExtra] = useState(EXTRAS[0]);
  const [resName, setResName] = useState('');
  const [resTime, setResTime] = useState('20:00');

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
  const bowlPrice = broth.price + extra.price;
  const bagTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);

  const handleCheckout = async () => {
    await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: bag }) });
    setBag([]);
    setBagOpen(false);
    notify('Order sent to the ramen bar!');
  };

  const handleReserve = async (e: FormEvent) => {
    e.preventDefault();
    await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: resName, time: resTime }) });
    setResOpen(false);
    setResName('');
    notify(`Counter seats reserved for ${resName} at ${resTime}`);
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>NORI // IZAKAYA</strong>
          <nav className="nav">
            <a href="#menu">Menu</a>
            <a href="#bowl">Ramen Lab</a>
            <a href="#visit">Late Night</a>
          </nav>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setResOpen(true)}>Book Counter</button>
            <button type="button" className="btn btn-yuzu btn-sm" onClick={() => setBagOpen(true)}>
              Order ({bag.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="kicker">TOKYO RAMEN · BINCHOTAN GRILL · HIGHBALLS</span>
            <h1>Late-Night Broth &amp; Charcoal Smoke.</h1>
            <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
              18-hour slow-simmered broths, binchotan yakitori skewers, and super-chilled Japanese
              whisky highballs until 1 AM.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#menu" className="btn btn-yuzu">Order Pickup</a>
              <button type="button" className="btn btn-outline" onClick={() => setResOpen(true)}>Book Counter</button>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/craft.jpg" alt="Nori Izakaya late night bar" />
          </div>
        </section>

        <section className="section" id="menu">
          <span className="kicker">NIGHTLY MENU</span>
          <h2 style={{ fontSize: '2.2rem', margin: '0 0 1.25rem' }}>Ramen, Skewers &amp; Highballs</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            {['All', 'Ramen', 'Yakitori', 'Highballs'].map((c) => (
              <button key={c} type="button" className={`btn btn-sm ${cat === c ? 'btn-yuzu' : 'btn-outline'}`} onClick={() => setCat(c)}>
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
                <button type="button" className="btn btn-yuzu btn-sm" onClick={() => addBag(item.id, item.name, item.price)}>
                  + Add
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="bowl">
          <div className="builder">
            <div>
              <span className="kicker">RAMEN LAB</span>
              <h2 style={{ fontSize: '2rem', margin: '0 0 1rem' }}>Build Your Bowl</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <small className="mono">1. BROTH</small>
                  <div className="chip-row">
                    {BROTHS.map((b) => (
                      <button key={b.id} type="button" className={`chip ${broth.id === b.id ? 'active' : ''}`} onClick={() => setBroth(b)}>
                        {b.label} (${b.price})
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small className="mono">2. NOODLE FIRMNESS</small>
                  <div className="chip-row">
                    {NOODLES.map((n) => (
                      <button key={n.id} type="button" className={`chip ${noodle.id === n.id ? 'active' : ''}`} onClick={() => setNoodle(n)}>
                        {n.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small className="mono">3. EXTRA TOPPING</small>
                  <div className="chip-row">
                    {EXTRAS.map((x) => (
                      <button key={x.id} type="button" className={`chip ${extra.id === x.id ? 'active' : ''}`} onClick={() => setExtra(x)}>
                        {x.label} (+${x.price})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ background: '#141312' }}>
              <span className="kicker">KITCHEN TICKET</span>
              <h3>Custom Ramen Bowl</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
                {broth.label} · {noodle.label} · {extra.label}
              </p>
              <strong className="price" style={{ fontSize: '1.6rem' }}>${bowlPrice.toFixed(2)}</strong>
              <button
                type="button"
                className="btn btn-yuzu"
                onClick={() => addBag(`bowl-${broth.id}-${noodle.id}-${extra.id}`, `Custom ${broth.label} (${extra.label})`, bowlPrice)}
              >
                Add Bowl to Order
              </button>
            </div>
          </div>
        </section>

        <footer className="section" id="visit" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.86rem', color: 'var(--muted)' }}>
          <span>NORI // IZAKAYA · 18 Crosby Alley · Wed–Sun 17:00 – 01:00</span>
          <span>© 2026 Nori Izakaya</span>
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
                {bag.length === 0 ? <p>Your order is empty.</p> : bag.map((i) => (
                  <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{i.qty} × {i.name}</span>
                    <strong className="price">${(i.price * i.qty).toFixed(2)}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 700 }}>
                <span>Total</span>
                <span className="price">${bagTotal.toFixed(2)}</span>
              </div>
              <button type="button" className="btn btn-yuzu" style={{ width: '100%' }} disabled={!bag.length} onClick={handleCheckout}>
                Send to Ramen Bar
              </button>
            </div>
          </div>
        </div>
      )}

      {resOpen && (
        <div className="backdrop center" onClick={(e) => e.target === e.currentTarget && setResOpen(false)}>
          <div className="modal">
            <h3 style={{ margin: '0 0 1rem' }}>Book Counter Seats</h3>
            <form onSubmit={handleReserve}>
              <div className="field">
                <label>Name</label>
                <input required value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Kenji Sato" />
              </div>
              <div className="field">
                <label>Seating Time</label>
                <select value={resTime} onChange={(e) => setResTime(e.target.value)}>
                  <option>18:30</option>
                  <option>20:00</option>
                  <option>22:00</option>
                </select>
              </div>
              <button type="submit" className="btn btn-yuzu" style={{ width: '100%' }}>Confirm Counter</button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
