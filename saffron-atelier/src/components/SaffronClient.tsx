'use client';

import { useState, type FormEvent } from 'react';

const MENU = [
  { id: 'dal-makhani', name: '24-Hour Charcoal Black Dal', cat: 'Curries', price: 19, desc: 'Slow-simmered urad lentils finished with fenugreek, heirloom tomato, and cultured butter.' },
  { id: 'malabar-chicken', name: 'Tellicherry Pepper Chicken', cat: 'Tandoor', price: 24, desc: 'Clay-oven charred free-range chicken, crushed black peppercorn, curry leaf oil.' },
  { id: 'paneer-tikka', name: 'Saffron & Pistachio Paneer', cat: 'Tandoor', price: 21, desc: 'House-pressed paneer marinated in Kashmiri saffron, mint-cilantro chutney.' },
  { id: 'garlic-naan', name: 'Wild Garlic & Nigella Naan', cat: 'Breads', price: 6, desc: 'Hand-stretched sourdough naan blistered in the charcoal tandoor.' },
  { id: 'assam-chai', name: 'Single-Estate Assam Masala Chai', cat: 'Chai Salon', price: 6.5, desc: 'Crushed green cardamom, ginger root, Ceylon cinnamon, steamed oat or whole milk.' },
  { id: 'mango-lassi', name: 'Alphonso Mango & Rose Lassi', cat: 'Chai Salon', price: 8, desc: 'Cultured yogurt, Alphonso mango puree, Damascus rosewater.' }
];

const MAINS = [
  { id: 'butter-chicken', label: 'Smoked Makhani Chicken', price: 28 },
  { id: 'saag-paneer', label: 'Heirloom Greens & Paneer', price: 26 },
  { id: 'lamb-rogan', label: 'Kashmiri Lamb Rogan Josh', price: 32 }
];
const BREADS = ['Garlic & Nigella Naan', 'Flaky Malabar Parotta', 'Aged Basmati Pulao'];
const CHAIS = ['Assam Cardamom Chai', 'Rose & Pistachio Chai', 'No Chai Pairing'];

export default function SaffronClient() {
  const [cat, setCat] = useState('All');
  const [bag, setBag] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [main, setMain] = useState(MAINS[0]);
  const [bread, setBread] = useState(BREADS[0]);
  const [chai, setChai] = useState(CHAIS[0]);
  const [resName, setResName] = useState('');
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
  const thaliTotal = main.price + (chai === 'No Chai Pairing' ? 0 : 5);
  const bagTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', letterSpacing: '0.06em' }}>SAFFRON ATELIER</strong>
          <nav className="nav">
            <a href="#menu">Kitchen &amp; Chai</a>
            <a href="#thali">Thali Studio</a>
            <a href="#visit">Hours</a>
          </nav>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setResOpen(true)}>Reserve</button>
            <button type="button" className="btn btn-plum btn-sm" onClick={() => setBagOpen(true)}>
              Bag ({bag.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">CONTEMPORARY INDIAN SPICE KITCHEN · CHAI SALON</span>
            <h1>Heirloom Spices, Charcoal &amp; Assam Chai.</h1>
            <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
              Whole single-origin spices roasted fresh each morning, paired with wood-fired tandoor
              cuts, 24-hour black dal, and brewed-to-order masala chai.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#menu" className="btn btn-plum">Explore Menu</a>
              <button type="button" className="btn btn-saffron" onClick={() => setResOpen(true)}>Book Dining Room</button>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/craft.jpg" alt="Saffron Atelier spice and tea service" />
          </div>
        </section>

        <section className="section" id="menu">
          <span className="eyebrow">SEASONAL OFFERINGS</span>
          <h2 style={{ fontSize: '2.3rem', margin: '0 0 1.25rem' }}>Tandoor, Curries &amp; Chai Salon</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            {['All', 'Tandoor', 'Curries', 'Breads', 'Chai Salon'].map((c) => (
              <button key={c} type="button" className={`btn btn-sm ${cat === c ? 'btn-plum' : 'btn-outline'}`} onClick={() => setCat(c)}>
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
                <button type="button" className="btn btn-plum btn-sm" onClick={() => addBag(item.id, item.name, item.price)}>
                  + Add to Order
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="thali">
          <div className="builder">
            <div>
              <span className="eyebrow">TASTING THALI</span>
              <h2 style={{ fontSize: '2.1rem', margin: '0 0 1rem' }}>Compose Your Tasting Thali</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <small>1. Signature Main (includes 24h Black Dal &amp; Raita)</small>
                  <div className="chip-row">
                    {MAINS.map((m) => (
                      <button key={m.id} type="button" className={`chip ${main.id === m.id ? 'active' : ''}`} onClick={() => setMain(m)}>
                        {m.label} (${m.price})
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small>2. Tandoor Bread or Rice</small>
                  <div className="chip-row">
                    {BREADS.map((b) => (
                      <button key={b} type="button" className={`chip ${bread === b ? 'active' : ''}`} onClick={() => setBread(b)}>
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small>3. Chai Pairing (+$5)</small>
                  <div className="chip-row">
                    {CHAIS.map((c) => (
                      <button key={c} type="button" className={`chip ${chai === c ? 'active' : ''}`} onClick={() => setChai(c)}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ color: 'var(--ink)' }}>
              <span className="eyebrow">THALI TICKET</span>
              <h3>{main.label}</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
                24h Black Dal · {bread} · {chai}
              </p>
              <strong className="price" style={{ fontSize: '1.6rem' }}>${thaliTotal.toFixed(2)}</strong>
              <button
                type="button"
                className="btn btn-plum"
                onClick={() => addBag(`thali-${main.id}-${bread}-${chai}`, `Tasting Thali (${main.label}, ${bread})`, thaliTotal)}
              >
                Add Thali to Order
              </button>
            </div>
          </div>
        </section>

        <footer className="section" id="visit" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.86rem', color: 'var(--muted)' }}>
          <span>SAFFRON ATELIER · 118 Lexington Ave · Tue–Sun 11:30 – 22:30</span>
          <span>© 2026 Saffron Atelier</span>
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
              <button
                type="button"
                className="btn btn-plum"
                style={{ width: '100%' }}
                disabled={!bag.length}
                onClick={async () => {
                  await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: bag }) });
                  setBag([]);
                  setBagOpen(false);
                  notify('Order confirmed by Saffron Atelier!');
                }}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}

      {resOpen && (
        <div className="backdrop center" onClick={(e) => e.target === e.currentTarget && setResOpen(false)}>
          <div className="modal">
            <h3 style={{ margin: '0 0 1rem' }}>Reserve Dining Room</h3>
            <form
              onSubmit={async (e: FormEvent) => {
                e.preventDefault();
                await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: resName, time: resTime }) });
                setResOpen(false);
                setResName('');
                notify(`Table reserved for ${resName} at ${resTime}`);
              }}
            >
              <div className="field">
                <label>Name</label>
                <input required value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Aarav Mehta" />
              </div>
              <div className="field">
                <label>Time</label>
                <select value={resTime} onChange={(e) => setResTime(e.target.value)}>
                  <option>18:00</option>
                  <option>19:30</option>
                  <option>21:00</option>
                </select>
              </div>
              <button type="submit" className="btn btn-plum" style={{ width: '100%' }}>Confirm Table</button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
