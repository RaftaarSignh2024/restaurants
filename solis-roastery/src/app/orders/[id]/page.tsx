'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import type { OrderRecord } from '@/lib/db';

const STEPS: OrderRecord['status'][] = ['Confirmed', 'Brewing', 'Ready', 'Completed'];

export default function OrderTrackingPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch(`/api/orders/${id}`);
        if (!res.ok) {
          if (active) setError('Order not found.');
          return;
        }
        const data = await res.json();
        if (active) setOrder(data.order);
      } catch {
        if (active) setError('Unable to load order status.');
      }
    };

    load();
    const timer = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [id]);

  if (error) {
    return (
      <main style={{ paddingTop: '130px', paddingBottom: '6rem' }}>
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <h1 className="section-title">{error}</h1>
          <Link href="/menu" className="btn btn-primary btn-md" style={{ marginTop: '1.5rem' }}>
            Return to Menu
          </Link>
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main style={{ paddingTop: '130px', paddingBottom: '6rem' }}>
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <p>Loading your order confirmation...</p>
        </div>
      </main>
    );
  }

  const currentIdx = STEPS.indexOf(order.status);

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: '780px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--caramel)' }}>
          <CheckCircle2 size={24} />
          <span className="eyebrow" style={{ marginBottom: 0 }}>ORDER CONFIRMED · {order.id}</span>
        </div>

        <h1 className="section-title" style={{ marginBottom: '0.6rem' }}>
          Thank you, {order.customerName}.
        </h1>
        <p style={{ color: 'var(--mocha)', marginBottom: '2.5rem' }}>
          {order.fulfillment === 'Delivery'
            ? `Delivering to ${order.address}`
            : 'Preparing for counter pickup at 480 Mercer Lane.'}
        </p>

        {/* Status Tracker */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.75rem',
            marginBottom: '2.5rem'
          }}
        >
          {STEPS.map((step, idx) => {
            const reached = idx <= currentIdx;
            return (
              <div
                key={step}
                style={{
                  padding: '1rem',
                  border: '1px solid',
                  borderColor: reached ? 'var(--espresso)' : 'var(--border)',
                  background: reached ? 'var(--espresso)' : '#fff',
                  color: reached ? 'var(--cream)' : 'var(--mocha)',
                  borderRadius: '4px',
                  textAlign: 'center',
                  fontSize: '0.86rem',
                  fontWeight: 600
                }}
              >
                {step}
              </div>
            );
          })}
        </div>

        {/* Receipt */}
        <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '4px', padding: '1.75rem' }}>
          <h2 style={{ fontSize: '1.45rem', margin: '0 0 1.25rem' }}>Order Details</h2>
          <div style={{ display: 'grid', gap: '0.8rem', borderBottom: '1px solid var(--border)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
            {order.items.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                <div>
                  <strong>
                    {item.quantity} × {item.name}
                  </strong>
                  {item.customizationSummary && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--mocha)' }}>
                      {item.customizationSummary}
                    </div>
                  )}
                </div>
                <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.9rem', color: 'var(--mocha)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--caramel)' }}>
                <span>Discount</span>
                <span>-${order.discount.toFixed(2)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Tax</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            {order.deliveryFee > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Delivery</span>
                <span>${order.deliveryFee.toFixed(2)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.08rem', color: 'var(--espresso)', paddingTop: '0.65rem', borderTop: '1px solid var(--border)' }}>
              <span>Total Paid ({order.paymentMethod})</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
