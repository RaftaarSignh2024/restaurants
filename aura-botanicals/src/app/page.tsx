'use client';

import Link from 'next/link';
import { AURA_PRODUCTS, useAura } from '@/context/AuraContext';

export default function AuraHome() {
  const { add } = useAura();

  return (
    <main>
      <section className="hero">
        <img src="/images/craft.jpg" alt="Aura Botanicals formulation" className="hero-bg" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="eyebrow" style={{ color: '#C5D6C9' }}>COLD-PRESSED BOTANICALS · ARCHITECTURAL SCENT</span>
          <h1 className="hero-title">Quiet Formulations for Skin &amp; Space.</h1>
          <p className="hero-subtitle">
            Unrefined botanical oils, mineral-rich cleansers, and small-batch eau de parfum
            crafted without synthetic fillers.
          </p>
          <div className="hero-ctas">
            <a href="#collection" className="btn btn-primary btn-lg">Shop Formulations</a>
            <Link href="/routine" className="btn btn-outline-light btn-lg">Build Your Routine</Link>
          </div>
        </div>
      </section>

      <section className="section" id="collection">
        <div className="container">
          <span className="eyebrow">CURATED FORMULATIONS</span>
          <h2 className="section-title" style={{ marginBottom: '2.25rem' }}>Signature Apothecary</h2>
          <div className="grid-3">
            {AURA_PRODUCTS.slice(0, 3).map((p) => (
              <article className="product-card" key={p.id}>
                <img src={p.image} alt={p.name} />
                <div className="product-body">
                  <span style={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: 'var(--sage)', textTransform: 'uppercase' }}>{p.category}</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3 style={{ margin: 0, fontSize: '1.35rem' }}>{p.name}</h3>
                    <strong>${p.price}</strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)', flex: 1 }}>{p.notes}</p>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => add({ id: p.id, name: p.name, price: p.price })}>
                    Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
