'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { MENU_CATEGORIES, MENU_PRODUCTS, type MenuCategory } from '@/data/catalog';
import ProductCard from '@/components/ProductCard';

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get('category') as MenuCategory | null) || 'All';

  const [category, setCategory] = useState<'All' | MenuCategory>(
    MENU_CATEGORIES.includes(initialCat as MenuCategory) ? (initialCat as MenuCategory) : 'All'
  );
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = MENU_PRODUCTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, search, sort]);

  return (
    <main style={{ paddingTop: '110px', paddingBottom: '5rem' }}>
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="eyebrow">DIGITAL MENU · ROASTERY &amp; BAKERY</span>
          <h1 className="section-title">Crafted to Order</h1>
          <p className="section-desc" style={{ marginTop: '0.6rem' }}>
            Explore all twelve espresso, brew, matcha, and bakery categories. Customize any beverage
            to your exact preference.
          </p>
        </div>

        {/* Search & Sort Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '420px' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--mocha)' }}
            />
            <input
              type="search"
              placeholder="Search espresso, matcha, croissants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search menu"
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 2.5rem',
                border: '1px solid var(--border-strong)',
                borderRadius: '4px',
                background: '#fff'
              }}
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
            aria-label="Sort products"
            style={{
              padding: '0.75rem 1rem',
              border: '1px solid var(--border-strong)',
              borderRadius: '4px',
              background: '#fff'
            }}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
          <button
            type="button"
            onClick={() => setCategory('All')}
            className={`btn btn-sm ${category === 'All' ? 'btn-primary' : 'btn-outline'}`}
          >
            All ({MENU_PRODUCTS.length})
          </button>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-outline'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding: '3rem 0', textAlign: 'center', color: 'var(--mocha)' }}>
            No items match your current filter. Try clearing the search or choosing another category.
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="container" style={{ paddingTop: '120px' }}>Loading menu...</div>}>
      <MenuContent />
    </Suspense>
  );
}
