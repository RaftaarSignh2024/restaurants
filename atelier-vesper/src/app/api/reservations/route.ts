import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name || !body.date || !body.time) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
  }
  return NextResponse.json(
    { reservation: { id: `VSP-${Math.floor(1000 + Math.random() * 8999)}`, ...body } },
    { status: 201 }
  );
}
