'use client';

import { useState, type FormEvent } from 'react';
import { MapPin, Clock, Mail, Phone } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function ContactPage() {
  const { showToast } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (res.ok) {
        setName('');
        setEmail('');
        setMessage('');
        setSent(true);
        showToast('Message received. Our team will reply shortly.');
      }
    } catch {
      showToast('Could not send message.');
    }
  };

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container editorial-split" style={{ alignItems: 'start' }}>
        <div>
          <span className="eyebrow">CONTACT &amp; LOCATION</span>
          <h1 className="section-title" style={{ marginBottom: '1.25rem' }}>
            Visit Solis Roastery
          </h1>
          <div style={{ display: 'grid', gap: '1rem', color: 'var(--mocha)', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <MapPin size={18} style={{ color: 'var(--caramel)' }} />
              <span>480 Mercer Lane, Suite 102, Arts Quarter, NY 10013</span>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Clock size={18} style={{ color: 'var(--caramel)' }} />
              <span>Mon–Fri: 07:00 – 20:00 · Sat–Sun: 08:00 – 21:00</span>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Phone size={18} style={{ color: 'var(--caramel)' }} />
              <span>+1 (555) 284-0192</span>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Mail size={18} style={{ color: 'var(--caramel)' }} />
              <span>hello@solisroastery.com</span>
            </div>
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '4px', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.6rem', margin: '0 0 1rem' }}>Send a Note</h2>
          {sent ? (
            <p style={{ color: 'var(--mocha)' }}>
              Thank you for reaching out. Our hospitality team will respond within one business day.
            </p>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
              <div className="field">
                <label htmlFor="m-name">Name</label>
                <input id="m-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="m-email">Email</label>
                <input id="m-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <div className="field">
                <label htmlFor="m-msg">Message</label>
                <textarea id="m-msg" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Private events, wholesale, or feedback..." />
              </div>
              <button type="submit" className="btn btn-primary btn-lg">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
