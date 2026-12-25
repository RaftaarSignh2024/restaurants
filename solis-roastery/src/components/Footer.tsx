'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { useCart } from '@/context/CartContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useCart();

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter', email })
      });
      if (res.ok) {
        setEmail('');
        showToast('Subscribed to Solis Roastery seasonal dispatches.');
      }
    } catch {
      showToast('Could not subscribe right now.');
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Logo light />
            <p style={{ marginTop: '1rem', maxWidth: '30ch', lineHeight: 1.65 }}>
              Small-batch specialty coffee roastery and artisanal bakery dedicated to slow mornings
              and transparent sourcing.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link href="/">Home</Link>
            <Link href="/story">Our Story</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/reserve">Reserve a Table</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h4>Menu</h4>
            <Link href="/menu">All Offerings</Link>
            <Link href="/menu?category=Signature%20Coffee">Signature Coffee</Link>
            <Link href="/menu?category=Matcha%20and%20Tea">Matcha &amp; Tea</Link>
            <Link href="/menu?category=Bakery">Artisanal Bakery</Link>
            <Link href="/checkout">Order Checkout</Link>
          </div>

          <div className="footer-col">
            <h4>Visit &amp; Newsletter</h4>
            <p>480 Mercer Lane, Arts Quarter</p>
            <p>Mon–Fri: 07:00 – 20:00 · Sat–Sun: 08:00 – 21:00</p>
            <p>hello@solisroastery.com · +1 (555) 284-0192</p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
              <input
                type="email"
                placeholder="Email for seasonal drops"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Newsletter email"
                style={{
                  flex: 1,
                  padding: '0.58rem 0.85rem',
                  borderRadius: '4px',
                  border: '1px solid rgba(232,221,204,0.3)',
                  background: 'transparent',
                  color: '#FAF7F1'
                }}
              />
              <button type="submit" className="btn btn-caramel btn-sm">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Solis Roastery. All rights reserved.</span>
          <span>Instagram · Journal · Spotify</span>
        </div>
      </div>
    </footer>
  );
}
