'use client';

import Link from 'next/link';
import { TEA_PRODUCTS } from '@/data/teas';
import { useCart } from '@/context/CartContext';

export default function MidoriHome() {
  const { addItem } = useCart();
  const featured = TEA_PRODUCTS.filter((t) => t.isBestseller).slice(0, 3);

  return (
    <main>
      <section className="hero">
        <img src="/images/hero.jpg" alt="Midori Kyoto Tea House" className="hero-bg" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="eyebrow">KYOTO CULTIVAR · STONE-MILLED DAILY</span>
          <h1 className="hero-title">Stone-Milled Silence. Whisked Daily.</h1>
          <p className="hero-subtitle">
            First-harvest Uji matcha, 21-day shaded gyokuro, and hand-shaped seasonal wagashi
            served in a serene cedarwood tea room.
          </p>
          <div className="hero-ctas">
            <Link href="/menu" className="btn btn-primary btn-lg">
              Explore Tea Menu
            </Link>
            <Link href="/reserve" className="btn btn-outline-light btn-lg">
              Book Tatami Room
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container editorial-split">
          <div className="editorial-media">
            <img src="/images/craft.jpg" alt="Ceremonial tea preparation" />
          </div>
          <div>
            <span className="eyebrow">01 · PHILOSOPHY</span>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>
              Shade-Grown Patience in Every Bowl.
            </h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
              Our tencha leaves are shaded under woven reed canopies for three weeks before spring
              harvest, locking in L-theanine sweetness before being granite-milled in small batches.
            </p>
            <Link href="/menu" className="btn btn-outline btn-md">
              View All Cultivars
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">02 · HOUSE SIGNATURES</span>
              <h2 className="section-title">Whisked &amp; Roasted Favorites</h2>
            </div>
            <Link href="/menu" className="btn btn-outline btn-sm">Full Menu</Link>
          </div>
          <div className="product-grid">
            {featured.map((tea) => (
              <article className="product-card" key={tea.id}>
                <div className="product-img-wrap">
                  <img src={tea.image} alt={tea.name} />
                </div>
                <div className="product-body">
                  <div className="product-meta-row">
                    <h3>{tea.name}</h3>
                    <span>${tea.price.toFixed(2)}</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--matcha)', margin: 0 }}>{tea.origin}</p>
                  <p className="product-desc">{tea.description}</p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => addItem({ id: tea.id, name: tea.name, unitPrice: tea.price, quantity: 1, note: tea.temps?.[0] || '' })}
                  >
                    Add to Tea Bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-moss">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: '#9fc48f' }}>03 · CRAFT</span>
              <h2 className="section-title">Four Pillars of Preparation</h2>
            </div>
          </div>
          <div className="craft-grid">
            <div className="craft-card"><span className="craft-num">01</span><h3>Uji &amp; Yame Lots</h3><p>Single-estate spring tencha harvested once a year.</p></div>
            <div className="craft-card"><span className="craft-num">02</span><h3>Granite Milled</h3><p>Slow stone-milling preserves vibrant jade chlorophyll.</p></div>
            <div className="craft-card"><span className="craft-num">03</span><h3>78°C Spring Water</h3><p>Soft, low-mineral water for silky umami balance.</p></div>
            <div className="craft-card"><span className="craft-num">04</span><h3>House Wagashi</h3><p>Hand-pounded mochi &amp; black sesame confections.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
