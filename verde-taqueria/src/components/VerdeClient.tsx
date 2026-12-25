'use client';

import { useState, type FormEvent } from 'react';

const MENU = [
  { id: 'birria-shortrib', name: 'Crispy Short Rib Quesabirria', cat: 'Tacos', price: 16, desc: 'Heirloom blue corn masa, braised short rib, Oaxaca cheese, rich consommé.' },
  { id: 'al-pastor', name: 'Charred Pineapple Al Pastor', cat: 'Tacos', price: 14, desc: 'Achiote pork shoulder, roasted pineapple, cilantro, salsa verde cruda.' },
  { id: 'aguachile', name: 'Wild Shrimp Verde Aguachile', cat: 'Ceviche', price: 19, desc: 'Serrano-lime leche de tigre, cucumber, avocado, blue corn tostadas.' },
  { id: 'elote', name: 'Charred Heirloom Elote', cat: 'Botanas', price: 11, desc: 'Cotija, smoked paprika mayo, lime, toasted epazote.' },
  { id: 'oaxacan-paloma', name: 'Smoky Mezcal Paloma', cat: 'Mezcal Bar', price: 16, desc: 'Espadín mezcal, fresh pink grapefruit, lime, volcanic sal de gusano rim.' },
  { id: 'hibiscus-agua', name: 'Jamaica & Cinnamon Agua Fresca', cat: 'Mezcal Bar', price: 6.5, desc: 'Steeped hibiscus blossoms, Ceylon cinnamon, lime.' }
];

const FLIGHT_FILLINGS = ['Short Rib Birria', 'Al Pastor', 'Crispy Baja Cauliflower', 'Braised Mushroom Mole'];
const SALSAS = ['Mild Verde', 'Smoked Morita (Medium)', 'Habanero Mango (Hot)'];

export default function VerdeClient() {
  const [cat, setCat] = useState('All');
  const [bag, setBag] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [filling, setFilling] = useState(FLIGHT_FILLINGS[0]);
  const [salsa, setSalsa] = useState(SALSAS[1]);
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
  const bagTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>VERDE // CANTINA</strong>
          <nav className="nav">
            <a href="#menu">Menu</a>
            <a href="#flight">Taco Flight</a>
            <a href="#visit">Hours</a>
          </nav>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setResOpen(true)}>Book Mesa</button>
            <button type="button" className="btn btn-agave btn-sm" onClick={() => setBagOpen(true)}>
              Bag ({bag.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">HEIRLOOM MASA · MEZCALERIA · OAXACAN KITCHEN</span>
            <h1>Blue Corn Masa &amp; Wild Agave.</h1>
            <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
              Stone-ground Oaxacan heirloom corn pressed to order, wood-roasted moles, and
              small-batch artisanal mezcal flights.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#menu" className="btn btn-agave">Order Pickup</a>
              <button type="button" className="btn btn-marigold" onClick={() => setResOpen(true)}>Reserve a Table</button>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/bakery.jpg" alt="Verde Cantina table spread" />
          </div>
        </section>

        <section className="section" id="menu">
          <span className="eyebrow">COCINA Y BAR</span>
          <h2 style={{ fontSize: '2.3rem', margin: '0 0 1.25rem' }}>Tacos, Ceviche &amp; Mezcal</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            {['All', 'Tacos', 'Ceviche', 'Botanas', 'Mezcal Bar'].map((c) => (
              <button key={c} type="button" className={`btn btn-sm ${cat === c ? 'btn-agave' : 'btn-outline'}`} onClick={() => setCat(c)}>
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
                <button type="button" className="btn btn-agave btn-sm" onClick={() => addBag(item.id, item.name, item.price)}>
                  + Add
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="flight">
          <div className="builder">
            <div>
              <span className="eyebrow" style={{ color: '#f7d098' }}>COMAL STUDIO</span>
              <h2 style={{ fontSize: '2.1rem', margin: '0 0 1rem' }}>Build a 3-Taco Tasting Flight</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <small>1. Primary Filling</small>
                  <div className="chip-row">
                    {FLIGHT_FILLINGS.map((f) => (
                      <button key={f} type="button" className={`chip ${filling === f ? 'active' : ''}`} onClick={() => setFilling(f)}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <small>2. House Salsa Heat</small>
                  <div className="chip-row">
                    {SALSAS.map((s) => (
                      <button key={s} type="button" className={`chip ${salsa === s ? 'active' : ''}`} onClick={() => setSalsa(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ color: 'var(--ink)' }}>
              <span className="eyebrow">3-TACO FLIGHT</span>
              <h3>{filling}</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
                Pressed blue corn masa · {salsa}
              </p>
              <strong className="price" style={{ fontSize: '1.6rem' }}>$18.00</strong>
              <button
                type="button"
                className="btn btn-agave"
                onClick={() => addBag(`flight-${filling}-${salsa}`, `3-Taco Flight (${filling}, ${salsa})`, 18)}
              >
                Add Flight to Bag
              </button>
            </div>
          </div>
        </section>

        <footer className="section" id="visit" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.86rem', color: 'var(--muted)' }}>
          <span>VERDE // CANTINA · 74 Sullivan St · Daily 12:00 – 00:00</span>
          <span>© 2026 Verde Cantina</span>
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
              <button
                type="button"
                className="btn btn-agave"
                style={{ width: '100%' }}
                disabled={!bag.length}
                onClick={async () => {
                  await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: bag }) });
                  setBag([]);
                  setBagOpen(false);
                  notify('Order sent to the comal!');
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
            <h3 style={{ margin: '0 0 1rem' }}>Reserve a Table</h3>
            <form
              onSubmit={async (e: FormEvent) => {
                e.preventDefault();
                await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: resName, time: resTime }) });
                setResOpen(false);
                setResName('');
                notify(`Mesa reserved for ${resName} at ${resTime}`);
              }}
            >
              <div className="field">
                <label>Name</label>
                <input required value={resName} onChange={(e) => setResName(e.target.value)} placeholder="Mateo Morales" />
              </div>
              <div className="field">
                <label>Time</label>
                <select value={resTime} onChange={(e) => setResTime(e.target.value)}>
                  <option>18:30</option>
                  <option>20:00</option>
                  <option>21:30</option>
                </select>
              </div>
              <button type="submit" className="btn btn-agave" style={{ width: '100%' }}>Confirm Mesa</button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
