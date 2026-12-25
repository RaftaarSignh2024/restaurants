'use client';

import { useState, type FormEvent } from 'react';

export default function VesperReservePage() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('2026-12-26');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState('2');
  const [seating, setSeating] = useState('Main Dining Room');
  const [done, setDone] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, date, time, guests, seating })
    });
    const data = await res.json();
    if (res.ok) setDone(data.reservation.id);
  };

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container editorial-split">
        <div>
          <span className="eyebrow">TABLE RESERVATIONS</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>Join Us for Dinner</h1>
          <p style={{ color: 'var(--muted)' }}>
            Reservations open 30 days in advance. Walk-ins are always welcome at our 8-seat wine bar.
          </p>
        </div>
        <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '2rem' }}>
          {done ? (
            <div>
              <span className="eyebrow">CONFIRMED · {done}</span>
              <h3>Table reserved for {name} ({guests} guests at {time}).</h3>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'grid', gap: '1rem' }}>
              <div className="field"><label>Guest Name</label><input required value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div className="field"><label>Date</label><input type="date" required value={date} onChange={(e) => setDate(e.target.value)} /></div>
              <div className="field"><label>Seating Time</label><select value={time} onChange={(e) => setTime(e.target.value)}><option value="18:00">06:00 PM</option><option value="19:30">07:30 PM</option><option value="21:00">09:00 PM</option></select></div>
              <div className="field"><label>Party Size</label><select value={guests} onChange={(e) => setGuests(e.target.value)}><option value="2">2 Guests</option><option value="4">4 Guests</option><option value="6">6 Guests</option></select></div>
              <div className="field"><label>Area</label><select value={seating} onChange={(e) => setSeating(e.target.value)}><option>Main Dining Room</option><option>Chef&apos;s Hearth Counter</option><option>Cellar Vault</option></select></div>
              <button type="submit" className="btn btn-primary btn-lg">Confirm Table</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
