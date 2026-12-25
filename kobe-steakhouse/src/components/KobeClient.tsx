'use client';

import { useState, type FormEvent } from 'react';

const MENU = [
  { id: 'miyazaki-a5', name: 'Miyazaki A5 Ribeye (6oz)', cat: 'Dry-Aged Cuts', price: 98, desc: 'Japanese Wagyu seared over white oak, smoked sea salt, shaved wasabi.' },
  { id: 'porterhouse', name: '45-Day Dry-Aged Porterhouse', cat: 'Dry-Aged Cuts', price: 115, desc: 'Bone-in USDA Prime for two, roasted bone marrow butter, charred shallot.' },
  { id: 'oysters', name: 'East Coast Oyster Tower', cat: 'Raw Bar', price: 28, desc: 'Half dozen chilled oysters, champagne mignonette, grated horseradish.' },
  { id: 'tartare', name: 'Hand-Cut Wagyu Tartare', cat: 'Raw Bar', price: 24, desc: 'Cured egg yolk, caperberry, black truffle emulsion, grilled sourdough.' },
  { id: 'pommes', name: 'Beef Tallow Pommes Frites', cat: 'Sides', price: 14, desc: 'Triple-cooked Kennebec fries, rosemary salt, roasted garlic aioli.' },
  { id: 'old-fashioned', name: 'Smoked Maple Old Fashioned', cat: 'Bourbon Bar', price: 19, desc: '10-year Kentucky bourbon, charred pecan bitters, cedar smoke.' }
];

const CUTS = [
  { id: 'filet', label: '8oz Center-Cut Filet', price: 54 },
  { id: 'ny-strip', label: '14oz 45-Day NY Strip', price: 64 },
  { id: 'ribeye', label: '16oz Bone-In Ribeye', price: 72 }
];
const TEMPS = ['Rare', 'Medium-Rare', 'Medium'];
const BUTTERS = [
  { id: 'marrow', label: 'Bone Marrow & Herb Butter', price: 6 },
  { id: 'peppercorn', label: 'Cognac Peppercorn Au Poivre', price: 5 },
  { id: 'truffle', label: 'Black Truffle Jus', price: 8 }
];

export default function KobeClient() {
  const [cat, setCat] = useState('All');
  const [bag, setBag] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [cut, setCut] = useState(CUTS[1]);
  const [temp, setTemp] = useState(TEMPS[1]);
  const [butter, setButter] = useState(BUTTERS[0]);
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
  const steakTotal = cut.price + butter.price;
  const bagTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', letterSpacing: '0.08em' }}>KOBE // 192</strong>
          <nav className="nav">
            <a href="#menu">Cuts &amp; Raw Bar</a>
            <a href="#butcher">Butcher&apos;s Table</a>
            <a href="#visit">Hours</a>
          </nav>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setResOpen(true)}>Book Table</button>
            <button type="button" className="btn btn-brass btn-sm" onClick={() => setBagOpen(true)}>
              Order ({bag.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">45-DAY DRY-AGED · OAK GRILL · BOURBON LOUNGE</span>
            <h1>Fire, Aged Beef &amp; Rare Cask Bourbon.</h1>
            <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
              In-house Himalayan salt dry-aging room, Miyazaki A5 Wagyu, and a 240-bottle
              vintage bourbon library in an intimate obsidian dining room.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#menu" className="btn btn-brass">View Steak Menu</a>
              <button type="button" className="btn btn-outline" onClick={() => setResOpen(true)}>Reserve Booth</button>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/interior.jpg" alt="Kobe 192 dining room" />
          </div>
        </section>

        <section className="section" id="menu">
          <span className="eyebrow">THE CHOPHOUSE</span>
          <h2 style={{ fontSize: '2.3rem', margin: '0 0 1.25rem' }}>Steaks, Raw Bar &amp; Bourbon</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            {['All', 'Dry-Aged Cuts', 'Raw Bar', 'Sides', 'Bourbon Bar'].map((c) => (
              <button key={c} type="button" className={`btn btn-sm ${cat === c ? 'btn-brass' : 'btn-outline'}`} onClick={() => setCat(c)}>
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
                <button type="button" className="btn btn-brass btn-sm" onClick={() => addBag(item.id, item.name, item.price)}>
                  + Add to Order
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="butcher">
          <div className="builder">
            <div>
              <span className="eyebrow">BUTCHER&apos;S TABLE</span>
              <h2 style={{ fontSize: '2.1rem', margin: '0 0 1rem' }}>Customize Your Cut</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <small style={{ color: 'var(--muted)' }}>1. Select Cut</small>
                  <div className="chip-row">
                    {CUTS.map((c) => (
                      <button key={c.id} type="button" className={`chip ${cut.id === c.id ? 'active' : ''}`} onClick={() => setCut(c)}>
                        {c.label} (${c.price})
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small style={{ color: 'var(--muted)' }}>2. Sear Temperature</small>
                  <div className="chip-row">
                    {TEMPS.map((t) => (
                      <button key={t} type="button" className={`chip ${temp === t ? 'active' : ''}`} onClick={() => setTemp(t)}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small style={{ color: 'var(--muted)' }}>3. Finishing Sauce / Butter</small>
                  <div className="chip-row">
                    {BUTTERS.map((b) => (
                      <button key={b.id} type="button" className={`chip ${butter.id === b.id ? 'active' : ''}`} onClick={() => setButter(b)}>
                        {b.label} (+${b.price})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ background: '#100f0e' }}>
              <span className="eyebrow">GRILL TICKET</span>
              <h3>{cut.label}</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
                {temp} · {butter.label}
              </p>
              <strong className="price" style={{ fontSize: '1.65rem' }}>${steakTotal.toFixed(2)}</strong>
              <button
                type="button"
                className="btn btn-brass"
                onClick={() => addBag(`steak-${cut.id}-${temp}-${butter.id}`, `${cut.label} (${temp}, ${butter.label})`, steakTotal)}
              >
                Add Cut to Order
              </button>
            </div>
          </div>
        </section>

        <footer className="section" id="visit" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.86rem', color: 'var(--muted)' }}>
          <span>KOBE // 192 · 192 Mercer Row · Tue–Sun 17:00 – 23:30</span>
          <span>© 2026 Kobe 192 Steakhouse</span>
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
                {bag.length === 0 ? <p>No items selected.</p> : bag.map((i) => (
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
              <button
                type="button"
                className="btn btn-brass"
                style={{ width: '100%' }}
                disabled={!bag.length}
                onClick={async () => {
                  await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: bag }) });
                  setBag([]);
                  setBagOpen(false);
                  notify('Order confirmed by the kitchen.');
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
            <h3 style={{ margin: '0 0 1rem' }}>Reserve a Leather Booth</h3>
            <form
              onSubmit={async (e: FormEvent) => {
                e.preventDefault();
                await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: resName, time: resTime }) });
                setResOpen(false);
                setResName('');
                notify(`Booth reserved for ${resName} at ${resTime}`);
              }}
            >
              <div className="field">
                <label>Name</label>
                <input required value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Arthur Pendelton" />
              </div>
              <div className="field">
                <label>Time</label>
                <select value={resTime} onChange={(e) => setResTime(e.target.value)}>
                  <option>18:00</option>
                  <option>19:30</option>
                  <option>21:00</option>
                </select>
              </div>
              <button type="submit" className="btn btn-brass" style={{ width: '100%' }}>Confirm Booth</button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
