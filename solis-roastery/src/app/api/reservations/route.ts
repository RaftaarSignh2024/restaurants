import { NextResponse } from 'next/server';
import { createReservation } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, mobile, date, time, guests, seating, notes } = body;
    if (!name || !email || !mobile || !date || !time || !guests) {
      return NextResponse.json({ error: 'Please complete all required reservation fields.' }, { status: 400 });
    }

    const reservation = createReservation({
      id: `RES-${Math.floor(1000 + Math.random() * 8999)}`,
      createdAt: new Date().toISOString(),
      name: String(name).trim(),
      email: String(email).trim(),
      mobile: String(mobile).trim(),
      date: String(date),
      time: String(time),
      guests: Number(guests),
      seating: String(seating || 'Main Dining Room'),
      notes: notes ? String(notes).trim() : undefined
    });

    return NextResponse.json({ reservation }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to create reservation.' }, { status: 500 });
  }
}
