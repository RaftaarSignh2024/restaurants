'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MapPin, Clock, Phone, Star, X } from 'lucide-react';
import { GALLERY_ITEMS, MENU_PRODUCTS, REVIEWS } from '@/data/catalog';
import ProductCard from './ProductCard';

export default function HomeClient() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const signatureCoffees = MENU_PRODUCTS.filter((p) => p.isSignature).slice(0, 3);
  const bestsellers = MENU_PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
  const seasonal = MENU_PRODUCTS.filter((p) => p.isSeasonal).slice(0, 3);

  const activeReview = REVIEWS[reviewIdx];

  return (
    <main>
      {/* Section 1: Hero */}
      <section className="hero">
        <img src="/images/hero.jpg" alt="Solis Roastery barista pouring latte art" className="hero-bg" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="eyebrow">SINGLE-ORIGIN ROASTERY · ARTISANAL BAKERY</span>
          <h1 className="hero-title">More Than Coffee. It&apos;s a Feeling.</h1>
          <p className="hero-subtitle">
            Small-batch seasonal harvests roasted in-house, poured with Nordic precision, and served
            alongside warm laminated pastries in a quiet architectural space.
          </p>
          <div className="hero-ctas">
            <Link href="/menu" className="btn btn-caramel btn-lg">
              Explore Menu
            </Link>
            <Link href="/reserve" className="btn btn-outline-light btn-lg">
              Reserve Table
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Brand Introduction */}
      <section className="section">
        <div className="container editorial-split">
          <div className="editorial-media">
            <img src="/images/craft.jpg" alt="Pour over coffee craftsmanship" />
          </div>
          <div>
            <span className="eyebrow">01 · OUR PHILOSOPHY</span>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              Slow Roasting, Honest Origin, Quiet Mornings.
            </h2>
            <p style={{ color: 'var(--mocha)', marginBottom: '1.15rem' }}>
              At Solis Roastery, every cup begins with direct-trade micro-lots from Ethiopia,
              Colombia, and Guatemala. We roast in small 12 kg batches to preserve floral aromatics
              and natural sweetness rather than masking origin under heavy char.
            </p>
            <p style={{ color: 'var(--mocha)', marginBottom: '1.75rem' }}>
              Whether you are stopping in for a two-minute espresso at the bar or lingering over a
              hand-poured V60 and warm butter croissant, we design every detail around calm focus.
            </p>
            <Link href="/story" className="btn btn-outline btn-md">
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Signature Coffee */}
      <section className="section section-latte">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">02 · HOUSE SIGNATURES</span>
              <h2 className="section-title">Signature Coffee</h2>
            </div>
            <Link href="/menu?category=Signature%20Coffee" className="btn btn-outline btn-sm">
              View Full Menu
            </Link>
          </div>
          <div className="product-grid">
            {signatureCoffees.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Coffee Craftsmanship */}
      <section className="section section-espresso">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">03 · CRAFTSMANSHIP</span>
              <h2 className="section-title">From Farm to Stoneware Cup</h2>
            </div>
            <p className="section-desc">
              Four disciplines govern every beverage we serve across our espresso and brew bars.
            </p>
          </div>
          <div className="craft-grid">
            <div className="craft-card">
              <span className="craft-num">01</span>
              <h3>Traceable Beans</h3>
              <p>88+ point specialty lots sourced directly from family-owned high-altitude estates.</p>
            </div>
            <div className="craft-card">
              <span className="craft-num">02</span>
              <h3>Light-Medium Roast</h3>
              <p>Precision drum profiles that highlight terroir, stone fruit, and cocoa clarity.</p>
            </div>
            <div className="craft-card">
              <span className="craft-num">03</span>
              <h3>Dialed Extraction</h3>
              <p>Remineralized water, 9-bar pressure profiling, and hand-timed V60 pour-overs.</p>
            </div>
            <div className="craft-card">
              <span className="craft-num">04</span>
              <h3>Pure Ingredients</h3>
              <p>House-simmered syrups, ceremonial Uji matcha, and organic grass-fed &amp; oat milks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Cafe Experience */}
      <section className="section">
        <div className="container editorial-split">
          <div>
            <span className="eyebrow">04 · THE CAFE EXPERIENCE</span>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              Warm Oak, Travertine &amp; Morning Light.
            </h2>
            <p style={{ color: 'var(--mocha)', marginBottom: '1.25rem' }}>
              Designed in collaboration with Scandinavian interior architects, our flagship room
              pairs tactile limestone counters with acoustic oak paneling and sunlit window seating.
            </p>
            <p style={{ color: 'var(--mocha)', marginBottom: '1.75rem' }}>
              Reserve a quiet corner table for client meetings, weekend brunch, or a guided single-origin
              tasting flight with our head roaster.
            </p>
            <Link href="/reserve" className="btn btn-primary btn-md">
              Reserve a Table
            </Link>
          </div>
          <div className="editorial-media">
            <img src="/images/interior.jpg" alt="Solis Roastery Scandinavian cafe interior" />
          </div>
        </div>
      </section>

      {/* Section 6: Best Sellers */}
      <section className="section section-latte">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">05 · GUEST FAVORITES</span>
              <h2 className="section-title">Best Sellers</h2>
            </div>
            <Link href="/menu" className="btn btn-outline btn-sm">
              Order Online
            </Link>
          </div>
          <div className="product-grid product-grid-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Seasonal Collection */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">06 · LIMITED HARVEST</span>
              <h2 className="section-title">Seasonal Collection</h2>
            </div>
            <p className="section-desc">
              Small-lot infusions and patisserie pairings available exclusively through this season.
            </p>
          </div>
          <div className="product-grid">
            {seasonal.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Customer Reviews */}
      <section className="section section-latte">
        <div className="container">
          <div className="review-box">
            <span className="eyebrow">07 · GUEST NOTES</span>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', color: 'var(--caramel)' }}>
              {Array.from({ length: activeReview.rating }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="review-quote">&ldquo;{activeReview.quote}&rdquo;</p>
            <strong style={{ display: 'block', fontSize: '0.96rem' }}>{activeReview.name}</strong>
            <span style={{ fontSize: '0.82rem', color: 'var(--mocha)' }}>{activeReview.role}</span>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', marginTop: '1.5rem' }}>
              <button
                type="button"
                aria-label="Previous review"
                className="btn btn-outline btn-sm"
                onClick={() => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next review"
                className="btn btn-outline btn-sm"
                onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Gallery */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">08 · VISUAL JOURNAL</span>
              <h2 className="section-title">Inside the Roastery</h2>
            </div>
            <Link href="/gallery" className="btn btn-outline btn-sm">
              Full Gallery
            </Link>
          </div>
          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={idx}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`View ${item.title}`}
              >
                <img src={item.src} alt={item.title} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Visit Us */}
      <section className="section section-latte">
        <div className="container editorial-split">
          <div>
            <span className="eyebrow">09 · VISIT US</span>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              Find Us in the Arts Quarter
            </h2>
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ color: 'var(--caramel)', marginTop: '3px' }} />
                <div>
                  <strong>480 Mercer Lane, Suite 102</strong>
                  <div style={{ fontSize: '0.9rem', color: 'var(--mocha)' }}>Arts Quarter, New York, NY 10013</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Clock size={18} style={{ color: 'var(--caramel)', marginTop: '3px' }} />
                <div>
                  <strong>Opening Hours</strong>
                  <div style={{ fontSize: '0.9rem', color: 'var(--mocha)' }}>
                    Mon–Fri: 07:00 – 20:00 · Sat–Sun: 08:00 – 21:00
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Phone size={18} style={{ color: 'var(--caramel)', marginTop: '3px' }} />
                <div>
                  <strong>+1 (555) 284-0192</strong>
                  <div style={{ fontSize: '0.9rem', color: 'var(--mocha)' }}>hello@solisroastery.com</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link href="/reserve" className="btn btn-primary btn-md">
                Reserve a Table
              </Link>
              <Link href="/contact" className="btn btn-outline btn-md">
                Contact &amp; Directions
              </Link>
            </div>
          </div>

          <div className="editorial-media" style={{ background: '#fff', height: '360px' }}>
            <iframe
              title="Solis Roastery Location Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-74.0060%2C40.7180%2C-73.9960%2C40.7250&layer=mapnik"
            />
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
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
            <p style={{ color: '#E8DDCC', textAlign: 'center', marginTop: '0.75rem', fontSize: '0.9rem' }}>
              {GALLERY_ITEMS[lightboxIdx].title} — {GALLERY_ITEMS[lightboxIdx].category}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
