'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/catalog';

export default function GalleryPage() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container">
        <span className="eyebrow">VISUAL JOURNAL</span>
        <h1 className="section-title" style={{ marginBottom: '2.5rem' }}>
          Gallery
        </h1>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              className="gallery-tile"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open ${item.title}`}
            >
              <img src={item.src} alt={item.title} />
            </button>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <div
          className="lightbox-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div style={{ position: 'relative', maxWidth: '880px', width: '100%' }}>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              style={{
                position: 'absolute',
                top: '-42px',
                right: 0,
                background: 'transparent',
                border: '1px solid rgba(250,247,241,0.4)',
                color: '#FAF7F1',
                width: '34px',
                height: '34px',
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center'
              }}
            >
              <X size={18} />
            </button>
            <img
              src={GALLERY_ITEMS[lightboxIdx].src}
              alt={GALLERY_ITEMS[lightboxIdx].title}
              style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', borderRadius: '4px' }}
            />
            <p style={{ color: '#E8DDCC', textAlign: 'center', marginTop: '0.75rem' }}>
              {GALLERY_ITEMS[lightboxIdx].title}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
