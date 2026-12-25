import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ reservation: { id: `TABLE-${Math.floor(1000 + Math.random() * 8999)}`, ...body } }, { status: 201 });
}
