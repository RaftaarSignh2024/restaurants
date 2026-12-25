'use client';

import { useState } from 'react';
import { TEA_PRODUCTS, type TeaCategory } from '@/data/teas';
import { useCart } from '@/context/CartContext';

const CATS: Array<'All' | TeaCategory> = ['All', 'Ceremonial Matcha', 'Hojicha & Roasted', 'Loose Leaf', 'Wagashi & Sweets'];

export default function TeaMenuPage() {
  const [cat, setCat] = useState<'All' | TeaCategory>('All');
  const [milk, setMilk] = useState('Barista Oat');
  const { addItem } = useCart();

  const list = cat === 'All' ? TEA_PRODUCTS : TEA_PRODUCTS.filter((t) => t.category === cat);

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container">
        <span className="eyebrow">SEASONAL HARVEST MENU</span>
        <h1 className="section-title" style={{ marginBottom: '1.75rem' }}>Tea &amp; Wagashi</h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {CATS.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} className={`btn btn-sm ${cat === c ? 'btn-primary' : 'btn-outline'}`}>
              {c}
            </button>
          ))}
        </div>

        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>Preferred Milk:</span>
          {['Barista Oat', 'Organic Whole', 'Almond'].map((m) => (
            <button key={m} type="button" onClick={() => setMilk(m)} className={`btn btn-sm ${milk === m ? 'btn-primary' : 'btn-outline'}`}>
              {m}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {list.map((tea) => (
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
                  onClick={() => addItem({ id: tea.id, name: tea.name, unitPrice: tea.price, quantity: 1, note: tea.milks ? milk : 'Standard' })}
                >
                  Add to Tea Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
