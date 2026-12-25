import { NextResponse } from 'next/server';
import { MENU_PRODUCTS } from '@/data/catalog';

export async function GET() {
  return NextResponse.json({ products: MENU_PRODUCTS });
}
