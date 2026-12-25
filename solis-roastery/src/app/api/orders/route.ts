import { NextResponse } from 'next/server';
import { createOrder, type OrderItemRecord } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      mobile,
      email,
      fulfillment,
      address,
      paymentMethod,
      promoCode,
      items
    } = body as {
      customerName: string;
      mobile: string;
      email: string;
      fulfillment: 'Takeaway' | 'Delivery';
      address?: string;
      paymentMethod: string;
      promoCode?: string;
      items: OrderItemRecord[];
    };

    if (!customerName || !mobile || !email || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Missing required order fields.' }, { status: 400 });
    }
    if (fulfillment === 'Delivery' && (!address || !address.trim())) {
      return NextResponse.json({ error: 'Delivery address is required.' }, { status: 400 });
    }

    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const discount = promoCode?.trim().toUpperCase() === 'SOLIS10' ? +(subtotal * 0.1).toFixed(2) : 0;
    const taxable = Math.max(0, subtotal - discount);
    const tax = +(taxable * 0.08).toFixed(2);
    const deliveryFee = fulfillment === 'Delivery' ? 4.0 : 0;
    const total = +(taxable + tax + deliveryFee).toFixed(2);

    const order = createOrder({
      id: `SOL-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      customerName: customerName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      fulfillment,
      address: fulfillment === 'Delivery' ? address?.trim() : undefined,
      paymentMethod: paymentMethod || 'Card',
      promoCode: discount > 0 ? 'SOLIS10' : undefined,
      subtotal: +subtotal.toFixed(2),
      tax,
      deliveryFee,
      discount,
      total,
      items
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to process order.' }, { status: 500 });
  }
}
