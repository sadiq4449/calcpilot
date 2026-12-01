import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot
  formLoadedAt?: unknown;
}

const ALLOWED_SUBJECTS = new Set(['feedback', 'bug', 'suggestion', 'other']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple per-instance rate limiter (max 5 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes before trying again.' },
        { status: 429 }
      );
    }

    const body = (await req.json()) as ContactPayload;

    // Honeypot spam check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

    // Timing spam check (must spend at least 1.5s on form if timestamp provided)
    if (typeof body.formLoadedAt === 'number' && Date.now() - body.formLoadedAt < 1500) {
      return NextResponse.json(
        { error: 'Submission sent too quickly. Please review your message and try again.' },
        { status: 400 }
      );
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: 'Please enter a name between 2 and 100 characters.' },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }
    if (!ALLOWED_SUBJECTS.has(subject)) {
      return NextResponse.json(
        { error: 'Please select a valid subject.' },
        { status: 400 }
      );
    }
    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: 'Please enter a message between 10 and 3,000 characters.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'CalcPilot Contact <onboarding@resend.dev>';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    if (resendKey && toEmail) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[CalcPilot Contact - ${subject}] from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { error: 'Unable to deliver your message right now. Please try again later.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Thank you! Your message has been sent.',
      });
    }

    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          { error: 'Unable to deliver your message right now. Please try again later.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Thank you! Your message has been sent.',
      });
    }

    return NextResponse.json(
      {
        error:
          'Contact delivery is not configured yet on this deployment. The site owner must set RESEND_API_KEY + CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) in environment variables.',
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body. Please check your inputs and try again.' },
      { status: 400 }
    );
  }
}
