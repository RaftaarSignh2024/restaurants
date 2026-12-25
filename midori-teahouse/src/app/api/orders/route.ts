import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.customerName || !body.items?.length) {
    return NextResponse.json({ error: 'Invalid order.' }, { status: 400 });
  }
  return NextResponse.json(
    {
      order: {
        id: `MID-${Math.floor(10000 + Math.random() * 89999)}`,
        status: 'Confirmed',
        ...body
      }
    },
    { status: 201 }
  );
}
