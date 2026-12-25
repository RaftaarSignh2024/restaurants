'use client';

import { useState, type FormEvent } from 'react';
import {
  DRINK_BASES,
  DRINK_MILKS,
  DRINK_TOPPERS,
  MENU_ITEMS,
  VINYL_TRACKS,
  type DietaryTag,
  type MenuCategory
} from '@/data/cafeData';

interface BagItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface ToastItem {
  id: number;
  message: string;
}

const CATEGORIES: MenuCategory[] = ['All', 'Matcha & Espresso', 'All-Day Plates', 'Sweet Drops'];
const DIETARY_FILTERS: Array<'All' | DietaryTag> = ['All', 'Bestseller', 'Vegan', 'Spicy', 'Caffeine-Free'];

const BASE_COLORS: Record<string, string> = {
  matcha: 'linear-gradient(180deg, #649e47 0%, #3a6829 100%)',
  espresso: 'linear-gradient(180deg, #6f462b 0%, #2b180e 100%)',
  hojicha: 'linear-gradient(180deg, #a77449 0%, #5e3b22 100%)',
  coldbrew: 'linear-gradient(180deg, #3c261a 0%, #170e09 100%)'
};

const MILK_COLORS: Record<string, string> = {
  oat: 'linear-gradient(180deg, #f3ebdc 0%, #e7dac3 100%)',
  almond: 'linear-gradient(180deg, #f7efe4 0%, #eadbc7 100%)',
  coconut: 'linear-gradient(180deg, #fbfaf6 0%, #edece4 100%)',
  whole: 'linear-gradient(180deg, #fffdf9 0%, #f3ecdf 100%)'
};

const FOAM_COLORS: Record<string, string> = {
  'yuzu-foam': '#ffe89c',
  pistachio: '#b8d89c',
  boba: '#5a3320',
  lavender: '#dfd0f2',
  none: 'transparent'
};

export default function KissaClient() {
  const [mode, setMode] = useState<'am' | 'pm'>('am');
  const [trackIndex, setTrackIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(true);

  const [category, setCategory] = useState<MenuCategory>('All');
  const [dietFilter, setDietFilter] = useState<'All' | DietaryTag>('All');

  const [bag, setBag] = useState<BagItem[]>([
    { id: 'dirty-uji', name: 'Dirty Uji Matcha Cloud', price: 7.5, qty: 1 }
  ]);
  const [bagOpen, setBagOpen] = useState(false);

  const [baseId, setBaseId] = useState('matcha');
  const [milkId, setMilkId] = useState('oat');
  const [topperId, setTopperId] = useState('yuzu-foam');
  const [sweetness, setSweetness] = useState('50%');

  const [boothOpen, setBoothOpen] = useState(false);
  const [boothName, setBoothName] = useState('');
  const [boothGuests, setBoothGuests] = useState('2 Guests');
  const [boothZone, setBoothZone] = useState('Indoor Vinyl Booth');

  const [newsletter, setNewsletter] = useState('');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToBag = (id: string, name: string, price: number) => {
    setBag((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id, name, price, qty: 1 }];
    });
    showToast(`Added ${name} to bag`);
  };

  const updateQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  const selectedBase = DRINK_BASES.find((b) => b.id === baseId) || DRINK_BASES[0];
  const selectedMilk = DRINK_MILKS.find((m) => m.id === milkId) || DRINK_MILKS[0];
  const selectedTopper = DRINK_TOPPERS.find((t) => t.id === topperId) || DRINK_TOPPERS[0];
  const customPrice = selectedBase.price + selectedMilk.price + selectedTopper.price;

  const filteredMenu = MENU_ITEMS.filter((item) => {
    const catMatch = category === 'All' || item.category === category;
    const dietMatch = dietFilter === 'All' || item.tags.includes(dietFilter);
    return catMatch && dietMatch;
  });

  const currentTrack = VINYL_TRACKS[trackIndex];

  const handleBoothSubmit = (e: FormEvent) => {
    e.preventDefault();
    showToast(`Booth reserved for ${boothName || 'you'} · ${boothGuests}`);
    setBoothName('');
    setBoothOpen(false);
  };

  const handleCheckout = () => {
    if (bag.length === 0) return;
    showToast(`Order #808-${Math.floor(10 + Math.random() * 89)} sent to the bar`);
    setBag([]);
    setBagOpen(false);
  };

  return (
    <div className="app-shell" data-mode={mode}>
      {/* Floating Glass Navbar */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-title">KISSA 808</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#vibes">Atmosphere</a>
            <a href="#menu">Menu</a>
            <a href="#builder">Drink Lab</a>
            <a href="#hours">Visit</a>
          </nav>

          <div className="nav-actions">
            <div className="mode-switch" role="group" aria-label="Lighting Mode">
              <button
                type="button"
                className={`mode-btn ${mode === 'am' ? 'active' : ''}`}
                onClick={() => setMode('am')}
              >
                AM MATCHA
              </button>
              <button
                type="button"
                className={`mode-btn ${mode === 'pm' ? 'active' : ''}`}
                onClick={() => setMode('pm')}
              >
                PM VINYL
              </button>
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setBoothOpen(true)}
            >
              Reserve
            </button>

            <button
              type="button"
              className="bag-pill"
              onClick={() => setBagOpen(true)}
              aria-label="Open order bag"
            >
              <span>Bag</span>
              <span className="bag-badge">{totalItems}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-layout">
            <div>
              <span className="kicker">
                {mode === 'am' ? '08:00 – 18:00 · DAYLIGHT BAR' : '18:00 – 23:00 · LISTENING LOUNGE'}
              </span>
              <h1 className="hero-headline">
                Ceremonial <span className="serif-italic">matcha</span>, crispy smash &amp; late{' '}
                <span className="serif-italic">vinyl</span>.
              </h1>
              <p className="hero-lead">
                First-harvest Uji matcha and single-origin espresso on warm travertine by morning.
                Wagyu brioche smash burgers and 3,000+ analog records after dark.
              </p>

              <div className="hero-actions">
                <a href="#menu" className="btn btn-solid btn-lg">
                  Explore Menu
                </a>
                <a href="#builder" className="btn btn-ghost btn-lg">
                  Customize a Cup
                </a>
              </div>

              <div className="vinyl-strip">
                <div className="vinyl-info">
                  <div className={`vinyl-record ${isSpinning ? 'spinning' : ''}`} />
                  <div>
                    <span className="vinyl-title">{currentTrack.title}</span>
                    <span className="vinyl-sub">
                      {currentTrack.artist} · {currentTrack.bpm} BPM · {currentTrack.mood}
                    </span>
                  </div>
                </div>
                <div className="vinyl-btns">
                  <button
                    type="button"
                    className={`chip-btn ${isSpinning ? 'active' : ''}`}
                    onClick={() => setIsSpinning((p) => !p)}
                  >
                    {isSpinning ? 'PAUSE' : 'SPIN'}
                  </button>
                  <button
                    type="button"
                    className="chip-btn"
                    onClick={() => setTrackIndex((i) => (i + 1) % VINYL_TRACKS.length)}
                  >
                    NEXT
                  </button>
                </div>
              </div>
            </div>

            <div className="hero-media-wrap">
              <div className="hero-image-card">
                <img
                  src="/assets/hero-cafe.jpg"
                  alt="KISSA 808 travertine bar with iced matcha lattes and vinyl shelves"
                />
              </div>
              <div className="hero-caption-card">
                <div>
                  <strong>214 Mateo St, Arts District</strong>
                  <span>Walk-ins welcome · Listening booths open until 23:00</span>
                </div>
                <button
                  type="button"
                  className="btn btn-accent btn-sm"
                  onClick={() => setBoothOpen(true)}
                >
                  Book Booth
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Ticker */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>FIRST-HARVEST UJI MATCHA</span>
            <span>•</span>
            <span>808 WAGYU SMASH BRIOCHE</span>
            <span>•</span>
            <span>KLIPSCHORN HI-FI SYSTEM</span>
            <span>•</span>
            <span>VINYL SETS THU–SUN</span>
            <span>•</span>
            <span>FIRST-HARVEST UJI MATCHA</span>
            <span>•</span>
            <span>808 WAGYU SMASH BRIOCHE</span>
            <span>•</span>
            <span>KLIPSCHORN HI-FI SYSTEM</span>
            <span>•</span>
            <span>VINYL SETS THU–SUN</span>
          </div>
        </div>

        {/* Dual Atmosphere Story */}
        <section className="section" id="vibes">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="kicker">01 // DUAL-MODE SPACE</span>
                <h2 className="section-title">
                  Daylight <span className="serif-italic">rituals</span>, midnight crates.
                </h2>
              </div>
              <p className="section-copy">
                Toggle between AM Matcha and PM Vinyl in the top bar to preview how the room shifts
                from sunlit cafe to candle-lit listening lounge.
              </p>
            </div>

            <div className="story-grid">
              <article className="story-card">
                <div className="story-media">
                  <img
                    src="/assets/food-spread.jpg"
                    alt="Overhead spread of iced dirty matcha, smash burger, yuzu fries, and pistachio croissant"
                  />
                </div>
                <div className="story-body">
                  <span className="kicker">ALL-DAY KITCHEN</span>
                  <h3>Brioche Smash &amp; Yuzu Crunch</h3>
                  <p>
                    Double lacy-edge Wagyu smash burgers, chili-crisp tofu bowls, and 27-layer
                    pistachio matcha croissants baked fresh every morning.
                  </p>
                </div>
              </article>

              <article className="story-card">
                <div className="story-media">
                  <img
                    src="/assets/vinyl-tonic.jpg"
                    alt="Analog turntable spinning vinyl next to chilled espresso tonic"
                  />
                </div>
                <div className="story-body">
                  <span className="kicker">HI-FI LISTENING BAR</span>
                  <h3>3,000+ Records &amp; Citrus Tonics</h3>
                  <p>
                    Custom rotary mixer, warm horn speakers, and a curated Japanese jazz, city pop,
                    and neo-soul vinyl library. No cover charge.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Interactive Menu */}
        <section className="section" id="menu" style={{ paddingTop: '2rem' }}>
          <div className="container">
            <div className="section-header">
              <div>
                <span className="kicker">02 // ORDER AHEAD</span>
                <h2 className="section-title">
                  The daily <span className="serif-italic">drop</span>.
                </h2>
              </div>
              <p className="section-copy">
                Freshly whisked and smashed to order. Add straight to your pickup bag.
              </p>
            </div>

            <div className="menu-controls">
              <div className="pill-tabs" role="tablist" aria-label="Menu Categories">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`pill-tab ${category === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="pill-tabs" role="group" aria-label="Dietary Filters">
                {DIETARY_FILTERS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`chip-btn ${dietFilter === tag ? 'active' : ''}`}
                    onClick={() => setDietFilter(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="menu-grid">
              {filteredMenu.map((item) => (
                <article className="menu-item-card" key={item.id}>
                  <div>
                    <div className="menu-item-head">
                      <h3>{item.name}</h3>
                      <span className="price-tag">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="menu-item-desc">{item.description}</p>
                  </div>

                  <div className="menu-item-foot">
                    <div className="tag-list">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className={`diet-badge ${t === 'Bestseller' ? 'highlight' : ''}`}
                        >
                          {t}
                        </span>
                      ))}
                      <span className="diet-badge">{item.calories}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-solid btn-sm"
                      onClick={() => addToBag(item.id, item.name, item.price)}
                    >
                      + Add
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Drink Lab with Live Visual Cup */}
        <section className="section" id="builder">
          <div className="container">
            <div className="lab-panel">
              <div>
                <span className="kicker">03 // DRINK LAB</span>
                <h2 className="section-title">
                  Craft your <span className="serif-italic">signature</span> cup.
                </h2>

                <div className="lab-groups">
                  <div>
                    <span className="lab-group-label">1. Base</span>
                    <div className="option-chips">
                      {DRINK_BASES.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          className={`option-chip ${baseId === b.id ? 'active' : ''}`}
                          onClick={() => setBaseId(b.id)}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="lab-group-label">2. Milk</span>
                    <div className="option-chips">
                      {DRINK_MILKS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`option-chip ${milkId === m.id ? 'active' : ''}`}
                          onClick={() => setMilkId(m.id)}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="lab-group-label">3. Cloud / Topper</span>
                    <div className="option-chips">
                      {DRINK_TOPPERS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className={`option-chip ${topperId === t.id ? 'active' : ''}`}
                          onClick={() => setTopperId(t.id)}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="lab-group-label">4. Sweetness</span>
                    <div className="option-chips">
                      {['0%', '25%', '50%', '100%'].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          className={`option-chip ${sweetness === lvl ? 'active' : ''}`}
                          onClick={() => setSweetness(lvl)}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Layered Cup Preview */}
              <div className="cup-preview-card">
                <div className="cup-stage" aria-hidden="true">
                  <div className="cup-straw" />
                  <div
                    className="cup-foam"
                    style={{
                      background: FOAM_COLORS[topperId],
                      opacity: topperId === 'none' ? 0 : 1
                    }}
                  />
                  <div className="cup-milk" style={{ background: MILK_COLORS[milkId] }} />
                  <div className="cup-base" style={{ background: BASE_COLORS[baseId] }} />
                </div>

                <div className="cup-receipt">
                  <div className="cup-row">
                    <span>{selectedBase.label}</span>
                    <span className="mono">${selectedBase.price.toFixed(2)}</span>
                  </div>
                  <div className="cup-row">
                    <span>{selectedMilk.label}</span>
                    <span className="mono">${selectedMilk.price.toFixed(2)}</span>
                  </div>
                  <div className="cup-row">
                    <span>{selectedTopper.label}</span>
                    <span className="mono">${selectedTopper.price.toFixed(2)}</span>
                  </div>
                  <div className="cup-row">
                    <span>Sweetness</span>
                    <span className="mono">{sweetness}</span>
                  </div>
                  <div className="cup-total">
                    <span>Total</span>
                    <span className="mono">${customPrice.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-accent btn-block"
                  onClick={() =>
                    addToBag(
                      `custom-${baseId}-${milkId}-${topperId}-${sweetness}`,
                      `Custom ${selectedBase.label} (${selectedTopper.label})`,
                      customPrice
                    )
                  }
                >
                  Add Custom Drink · ${customPrice.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer" id="hours">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <strong className="brand-title" style={{ fontSize: '1.2rem' }}>
                KISSA 808
              </strong>
              <p style={{ marginTop: '0.75rem' }}>
                214 Mateo St, Arts District
                <br />
                Mon–Wed: 08:00 – 20:00
                <br />
                Thu–Sun: 08:00 – 23:00 (Vinyl Sets at 19:00)
              </p>
            </div>

            <div className="footer-col">
              <h4>Explore</h4>
              <a href="#vibes">Atmosphere</a>
              <a href="#menu">Daily Menu</a>
              <a href="#builder">Drink Lab</a>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  setBoothOpen(true);
                }}
              >
                Book a Listening Booth
              </a>
            </div>

            <div className="footer-col">
              <h4>Secret Menu Drops</h4>
              <p>Weekly pastry &amp; vinyl lineup alerts.</p>
              <form
                className="newsletter-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setNewsletter('');
                  showToast('Added to the KISSA 808 secret drop list');
                }}
              >
                <input
                  type="email"
                  placeholder="you@vibe.club"
                  value={newsletter}
                  onChange={(e) => setNewsletter(e.target.value)}
                  required
                  aria-label="Email address"
                />
                <button type="submit" className="btn btn-solid btn-sm">
                  Join
                </button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 KISSA 808 LISTENING CAFE.</span>
            <span>NEXT.JS · DESIGNED WITH EDITORIAL CRAFT</span>
          </div>
        </div>
      </footer>

      {/* Order Bag Drawer */}
      {bagOpen && (
        <div
          className="overlay-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBagOpen(false);
          }}
        >
          <div className="drawer" role="dialog" aria-modal="true" aria-label="Order Bag">
            <div className="overlay-head">
              <h3>Your Pickup Bag</h3>
              <button
                type="button"
                className="icon-close"
                aria-label="Close bag"
                onClick={() => setBagOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="bag-list">
              {bag.length === 0 ? (
                <p style={{ color: 'var(--ink-muted)' }}>
                  Your bag is empty. Add a matcha, smash plate, or custom drink.
                </p>
              ) : (
                bag.map((item) => (
                  <div className="bag-row" key={item.id}>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.92rem' }}>{item.name}</strong>
                      <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                    <div className="qty-box">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQty(item.id, -1)}
                      >
                        −
                      </button>
                      <span className="mono">{item.qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQty(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div>
              <div className="cup-total" style={{ marginBottom: '1rem' }}>
                <span>Subtotal</span>
                <span className="mono">${subtotal.toFixed(2)}</span>
              </div>
              <button
                type="button"
                className="btn btn-accent btn-block"
                onClick={handleCheckout}
                disabled={bag.length === 0}
              >
                Place Pickup Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booth Reservation Modal */}
      {boothOpen && (
        <div
          className="overlay-backdrop center"
          role="dialog"
          aria-modal="true"
          aria-label="Book a Booth"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBoothOpen(false);
          }}
        >
          <div className="modal-card">
            <div className="overlay-head" style={{ borderBottom: 'none', paddingBottom: 0 }}>
              <h3>Lock a Listening Booth</h3>
              <button
                type="button"
                className="icon-close"
                aria-label="Close modal"
                onClick={() => setBoothOpen(false)}
              >
                ✕
              </button>
            </div>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', margin: '0.4rem 0 0' }}>
              Reserve a hi-fi booth or sunlit patio table.
            </p>

            <form className="form-grid" onSubmit={handleBoothSubmit}>
              <label className="field">
                <span>Your Name</span>
                <input
                  type="text"
                  placeholder="Maya Lin"
                  value={boothName}
                  onChange={(e) => setBoothName(e.target.value)}
                  required
                />
              </label>
              <label className="field">
                <span>Party Size</span>
                <select value={boothGuests} onChange={(e) => setBoothGuests(e.target.value)}>
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests (Vinyl Booth)</option>
                </select>
              </label>
              <label className="field">
                <span>Seating Zone</span>
                <select value={boothZone} onChange={(e) => setBoothZone(e.target.value)}>
                  <option>Indoor Vinyl Booth</option>
                  <option>Travertine Espresso Counter</option>
                  <option>Courtyard Patio</option>
                </select>
              </label>
              <button type="submit" className="btn btn-solid btn-block">
                Confirm Table
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
