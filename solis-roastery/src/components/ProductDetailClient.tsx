'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import type { MenuProduct } from '@/data/catalog';
import { useCart } from '@/context/CartContext';

export default function ProductDetailClient({ product }: { product: MenuProduct }) {
  const { addItem, setDrawerOpen } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [temp, setTemp] = useState<'Hot' | 'Iced' | undefined>(product.customization.temperatures?.[0]);
  const [milkIdx, setMilkIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const sizes = product.customization.sizes;
  const temps = product.customization.temperatures;
  const milks = product.customization.milkOptions;
  const addons = product.customization.addons;

  const sizeDelta = sizes?.[sizeIdx]?.delta ?? 0;
  const milkDelta = milks?.[milkIdx]?.delta ?? 0;
  const addonsDelta = (addons ?? [])
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const unitPrice = +(product.price + sizeDelta + milkDelta + addonsDelta).toFixed(2);
  const totalPrice = +(unitPrice * quantity).toFixed(2);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = () => {
    const addonLabels = (addons ?? [])
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label);

    const summary = [
      sizes?.[sizeIdx]?.label,
      temp,
      milks?.[milkIdx]?.label,
      ...addonLabels
    ]
      .filter(Boolean)
      .join(' · ');

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice,
      quantity,
      size: sizes?.[sizeIdx]?.label,
      temperature: temp,
      milk: milks?.[milkIdx]?.label,
      addons: addonLabels,
      customizationSummary: summary
    });
    setDrawerOpen(true);
  };

  return (
    <main style={{ paddingTop: '110px', paddingBottom: '5rem' }}>
      <div className="container">
        <Link
          href="/menu"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', color: 'var(--mocha)', marginBottom: '2rem' }}
        >
          <ArrowLeft size={16} /> Back to Menu
        </Link>

        <div className="editorial-split" style={{ alignItems: 'start' }}>
          {/* Image Gallery */}
          <div>
            <div className="editorial-media" style={{ marginBottom: '0.85rem' }}>
              <img src={product.images[activeImage]} alt={product.name} />
            </div>
            {product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    style={{
                      width: '86px',
                      height: '64px',
                      padding: 0,
                      border: activeImage === i ? '2px solid var(--espresso)' : '1px solid var(--border)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      cursor: 'pointer'
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & Customization */}
          <div>
            <span className="eyebrow">{product.category}</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0 0 0.5rem' }}>
              {product.name}
            </h1>
            <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--mocha)', margin: '0 0 1.25rem' }}>
              ${unitPrice.toFixed(2)}
            </p>
            <p style={{ color: 'var(--mocha)', marginBottom: '1.25rem' }}>{product.description}</p>

            {product.tastingNotes && (
              <p style={{ fontSize: '0.86rem', color: 'var(--caramel)', fontWeight: 600, marginBottom: '1rem' }}>
                Tasting Notes: {product.tastingNotes}
              </p>
            )}

            <div style={{ marginBottom: '1.5rem', fontSize: '0.86rem', color: 'var(--mocha)' }}>
              <strong>Ingredients:</strong> {product.ingredients.join(', ')}
            </div>

            {/* Configurable Customization */}
            <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
              {sizes && sizes.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>Size</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {sizes.map((s, idx) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setSizeIdx(idx)}
                        className={`btn btn-sm ${sizeIdx === idx ? 'btn-primary' : 'btn-outline'}`}
                      >
                        {s.label} {s.delta > 0 ? `(+$${s.delta.toFixed(2)})` : ''}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {temps && temps.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>Temperature</span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {temps.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTemp(t)}
                        className={`btn btn-sm ${temp === t ? 'btn-primary' : 'btn-outline'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {milks && milks.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>Milk Selection</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {milks.map((m, idx) => (
                      <button
                        key={m.label}
                        type="button"
                        onClick={() => setMilkIdx(idx)}
                        className={`btn btn-sm ${milkIdx === idx ? 'btn-primary' : 'btn-outline'}`}
                      >
                        {m.label} {m.delta > 0 ? `(+$${m.delta.toFixed(2)})` : ''}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {addons && addons.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>Add-ons &amp; Shots</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {addons.map((a) => {
                      const active = selectedAddons.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => toggleAddon(a.id)}
                          className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
                        >
                          {a.label} {a.price > 0 ? `(+$${a.price.toFixed(2)})` : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  border: '1px solid var(--border-strong)',
                  borderRadius: '4px',
                  padding: '0.65rem 0.9rem',
                  background: '#fff'
                }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
                >
                  <Minus size={15} />
                </button>
                <strong style={{ minWidth: '20px', textAlign: 'center' }}>{quantity}</strong>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
                disabled={!product.available}
                onClick={handleAddToCart}
              >
                Add to Order · ${totalPrice.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
