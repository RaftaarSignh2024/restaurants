'use client';

import { useState } from 'react';

const ITEMS = [
  { cat: 'Raw & Crudo', name: 'Hokkaido Scallop Crudo', desc: 'White soy, finger lime, chive oil', price: 24, pairing: '2022 Domaine Belluard Les Alpes' },
  { cat: 'Raw & Crudo', name: 'Bluefin Tuna Tartare', desc: 'Smoked bone marrow, sourdough crisp', price: 26, pairing: 'NV Laherte Frères Ultradition' },
  { cat: 'Wood-Fired', name: 'Dry-Aged Duck Breast', desc: 'Sour cherry jus, roasted salsify', price: 46, pairing: '2020 Jean Foillard Morgon' },
  { cat: 'Wood-Fired', name: 'Turbot on the Bone', desc: 'Champagne beurre blanc, sea fennel', price: 52, pairing: '2021 Domaine Pattes Loup Chablis' },
  { cat: 'Natural Cellar', name: '2020 Jean Foillard Côte du Py', desc: 'Beaujolais, France · Unfiltered Gamay', price: 115, pairing: 'Bottle Service' },
  { cat: 'Dolci', name: 'Valrhona 70% Ganache Tart', desc: 'Olive oil gelato, Maldon salt', price: 18, pairing: 'NV Toro Albalá Pedro Ximénez' }
];

export default function VesperMenuPage() {
  const [cat, setCat] = useState('All');
  const [showPairing, setShowPairing] = useState(true);
  const cats = ['All', 'Raw & Crudo', 'Wood-Fired', 'Natural Cellar', 'Dolci'];
  const list = cat === 'All' ? ITEMS : ITEMS.filter((i) => i.cat === cat);

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container">
        <span className="eyebrow">CHEF&apos;S TASTING &amp; À LA CARTE</span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <h1 className="section-title">Evening Menu</h1>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowPairing((p) => !p)}>
            {showPairing ? 'Hide Sommelier Pairings' : 'Show Sommelier Pairings'}
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} className={`btn btn-sm ${cat === c ? 'btn-primary' : 'btn-outline'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="tasting-list">
          {list.map((item) => (
            <div className="tasting-row" key={item.name}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                {showPairing && <p style={{ color: 'var(--burgundy)', fontSize: '0.82rem', marginTop: '0.25rem' }}>Pairing: {item.pairing}</p>}
              </div>
              <strong>${item.price}</strong>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
