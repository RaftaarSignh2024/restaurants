import { NextResponse } from 'next/server';
import { addContactMessage, addNewsletterEmail } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (body.type === 'newsletter') {
      if (!body.email) {
        return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
      }
      addNewsletterEmail(String(body.email).trim());
      return NextResponse.json({ ok: true });
    }

    const { name, email, message } = body;
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }
    const record = addContactMessage({
      name: String(name).trim(),
      email: String(email).trim(),
      message: String(message).trim()
    });
    return NextResponse.json({ record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Request failed.' }, { status: 500 });
  }
}
