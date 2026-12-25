'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { ReservationRecord } from '@/lib/db';

export default function ReservePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [date, setDate] = useState('2026-12-26');
  const [time, setTime] = useState('10:00');
  const [guests, setGuests] = useState('2');
  const [seating, setSeating] = useState('Sunlit Window Table');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, mobile, date, time, guests, seating, notes })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not reserve table.');
        return;
      }
      setConfirmed(data.reservation);
    } catch {
      setError('Network error while reserving.');
    }
  };

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container editorial-split" style={{ alignItems: 'start' }}>
        <div>
          <span className="eyebrow">TABLE RESERVATIONS</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>
            Reserve Your Table
          </h1>
          <p style={{ color: 'var(--mocha)', marginBottom: '1.75rem' }}>
            Book a quiet window table for morning pour-overs, a private oak booth for working
            meetings, or seats at our slow-brew tasting counter.
          </p>
          <div className="editorial-media">
            <img src="/images/interior.jpg" alt="Solis Roastery dining space" />
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '4px', padding: '2rem' }}>
          {confirmed ? (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <CheckCircle2 size={36} style={{ color: 'var(--caramel)', margin: '0 auto 0.85rem' }} />
              <span className="eyebrow">RESERVATION CONFIRMED · {confirmed.id}</span>
              <h2 style={{ margin: '0 0 0.75rem' }}>We look forward to hosting you, {confirmed.name}.</h2>
              <p style={{ color: 'var(--mocha)', marginBottom: '1.5rem' }}>
                {confirmed.guests} Guests · {confirmed.date} at {confirmed.time} · {confirmed.seating}
              </p>
              <button
                type="button"
                className="btn btn-outline btn-md"
                onClick={() => setConfirmed(null)}
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
              <div className="field">
                <label htmlFor="r-name">Full Name</label>
                <input id="r-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Julian Vance" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="field">
                  <label htmlFor="r-email">Email</label>
                  <input id="r-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="julian@example.com" />
                </div>
                <div className="field">
                  <label htmlFor="r-mobile">Mobile</label>
                  <input id="r-mobile" type="tel" required value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+1 555 234 5678" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="field">
                  <label htmlFor="r-date">Date</label>
                  <input id="r-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="r-time">Time</label>
                  <select id="r-time" value={time} onChange={(e) => setTime(e.target.value)}>
                    <option value="08:30">08:30 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="18:00">06:00 PM</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="field">
                  <label htmlFor="r-guests">Party Size</label>
                  <select id="r-guests" value={guests} onChange={(e) => setGuests(e.target.value)}>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6">6 Guests</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="r-seating">Seating</label>
                  <select id="r-seating" value={seating} onChange={(e) => setSeating(e.target.value)}>
                    <option>Sunlit Window Table</option>
                    <option>Oak Acoustic Booth</option>
                    <option>Slow-Brew Tasting Bar</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="r-notes">Special Requests (Optional)</label>
                <textarea id="r-notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Allergies, tasting flight request..." />
              </div>
              {error && <p style={{ color: '#a83226', margin: 0, fontSize: '0.88rem' }}>{error}</p>}
              <button type="submit" className="btn btn-primary btn-lg">
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
