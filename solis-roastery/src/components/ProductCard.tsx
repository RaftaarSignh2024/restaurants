'use client';

import Link from 'next/link';
import type { MenuProduct } from '@/data/catalog';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: MenuProduct }) {
  const { addItem } = useCart();

  const handleQuickAdd = () => {
    const defaultSize = product.customization.sizes?.[0]?.label;
    const defaultTemp = product.customization.temperatures?.[0];
    const defaultMilk = product.customization.milkOptions?.[0]?.label;
    const summaryParts = [defaultSize, defaultTemp, defaultMilk].filter(Boolean);

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice: product.price,
      quantity: 1,
      size: defaultSize,
      temperature: defaultTemp,
      milk: defaultMilk,
      addons: [],
      customizationSummary: summaryParts.join(' · ')
    });
  };

  return (
    <article className="product-card">
      <Link href={`/menu/${product.slug}`} className="product-img-wrap">
        <img src={product.images[0]} alt={product.name} />
        <div className="product-badges">
          {product.isBestseller && <span className="badge">Bestseller</span>}
          {product.isNew && <span className="badge badge-caramel">New</span>}
          {product.isSeasonal && !product.isNew && <span className="badge badge-caramel">Seasonal</span>}
        </div>
      </Link>

      <div className="product-body">
        <div className="product-meta-row">
          <Link href={`/menu/${product.slug}`}>
            <h3>{product.name}</h3>
          </Link>
          <span className="product-price">${product.price.toFixed(2)}</span>
        </div>

        <p className="product-desc">{product.description}</p>

        <div className="product-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
            disabled={!product.available}
            onClick={handleQuickAdd}
          >
            {product.available ? 'Add to Cart' : 'Sold Out'}
          </button>
          <Link href={`/menu/${product.slug}`} className="btn btn-outline btn-sm">
            Customize
          </Link>
        </div>
      </div>
    </article>
  );
}
