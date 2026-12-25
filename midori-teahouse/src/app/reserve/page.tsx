'use client';

import { useState, type FormEvent } from 'react';

export default function ReserveTeaPage() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('2026-12-26');
  const [time, setTime] = useState('14:00');
  const [guests, setGuests] = useState('2');
  const [done, setDone] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, date, time, guests })
    });
    const data = await res.json();
    if (res.ok) setDone(data.reservation.id);
  };

  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container editorial-split">
        <div>
          <span className="eyebrow">TATAMI TEA ROOM</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>Book a Tea Ceremony</h1>
          <p style={{ color: 'var(--muted)' }}>
            Experience a 45-minute guided koicha whisking and three-infusion gyokuro tasting in our
            quiet cedar tatami room.
          </p>
        </div>
        <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '2rem' }}>
          {done ? (
            <div>
              <span className="eyebrow">CONFIRMED · {done}</span>
              <h3>Your tatami room is reserved, {name}.</h3>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'grid', gap: '1rem' }}>
              <div className="field"><label>Name</label><input required value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div className="field"><label>Date</label><input type="date" required value={date} onChange={(e) => setDate(e.target.value)} /></div>
              <div className="field"><label>Time</label><select value={time} onChange={(e) => setTime(e.target.value)}><option value="11:00">11:00 AM</option><option value="14:00">02:00 PM</option><option value="16:30">04:30 PM</option></select></div>
              <div className="field"><label>Guests</label><select value={guests} onChange={(e) => setGuests(e.target.value)}><option value="2">2 Guests</option><option value="4">4 Guests</option></select></div>
              <button type="submit" className="btn btn-primary btn-lg">Confirm Ceremony</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
