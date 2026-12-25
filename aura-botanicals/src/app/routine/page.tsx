'use client';

import { useState } from 'react';
import { AURA_PRODUCTS, useAura } from '@/context/AuraContext';

export default function RoutinePage() {
  const { add, setOpen } = useAura();
  const [skin, setSkin] = useState('Balanced');
  const [scent, setScent] = useState('Woody Hinoki');

  const regimen = [AURA_PRODUCTS[2], AURA_PRODUCTS[1], AURA_PRODUCTS[0]];
  const total = regimen.reduce((s, i) => s + i.price, 0);

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container editorial-split" style={{ alignItems: 'start' }}>
        <div>
          <span className="eyebrow">PERSONALIZED REGIMEN</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>Skin &amp; Scent Builder</h1>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
            Select your skin profile and botanical scent family for a tailored three-step daily ritual.
          </p>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>1. Skin Profile</span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {['Balanced', 'Dry / Dehydrated', 'Sensitive'].map((s) => (
                  <button key={s} type="button" onClick={() => setSkin(s)} className={`btn btn-sm ${skin === s ? 'btn-primary' : 'btn-outline'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>2. Scent Family</span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {['Woody Hinoki', 'Bergamot Fig', 'Smoked Vetiver'].map((sc) => (
                  <button key={sc} type="button" onClick={() => setScent(sc)} className={`btn btn-sm ${scent === sc ? 'btn-primary' : 'btn-outline'}`}>
                    {sc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '2rem' }}>
          <span className="eyebrow">RECOMMENDED RITUAL · {skin} · {scent}</span>
          <div style={{ display: 'grid', gap: '0.85rem', margin: '1rem 0 1.5rem' }}>
            {regimen.map((item, idx) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.65rem' }}>
                <div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--sage)' }}>STEP 0{idx + 1}</span>
                  <strong style={{ display: 'block' }}>{item.name}</strong>
                </div>
                <span>${item.price}</span>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => {
              regimen.forEach((r) => add({ id: r.id, name: r.name, price: r.price }));
              setOpen(true);
            }}
          >
            Add Complete Regimen · ${total}
          </button>
        </div>
      </div>
    </main>
  );
}
