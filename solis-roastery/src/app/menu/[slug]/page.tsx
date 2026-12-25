import { notFound } from 'next/navigation';
import { MENU_PRODUCTS } from '@/data/catalog';
import ProductDetailClient from '@/components/ProductDetailClient';

export function generateStaticParams() {
  return MENU_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = MENU_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
