import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Truthful validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: 'A valid email address is required' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return NextResponse.json(
        { error: 'Message must be at least 5 characters long' },
        { status: 400 }
      );
    }

    const trimmedSubject = typeof subject === 'string' && subject.trim().length > 0 ? subject.trim() : 'General Inquiry';

    // Truthful logging
    // Note: No external email provider (Resend, SendGrid, etc.) or database submission table is currently configured.
    console.log('[Truthful Contact Ingestion]', {
      name: name.trim(),
      email: email.trim(),
      subject: trimmedSubject,
      length: message.trim().length,
      timestamp: new Date().toISOString(),
      delivered: false,
      storedInDatabase: false,
    });

    return NextResponse.json({
      success: true,
      delivered: false,
      storedInDatabase: false,
      message_en: 'Your inquiry has been received and verified. Official email channels are currently being established; for urgent matters, please use official communication channels.',
      message_ar: 'تم التحقق من رسالتك واستلامها. يجري حالياً إعداد قنوات المراسلة المباشرة الرسمية؛ للاستفسارات العاجلة، يرجى التواصل عبر القنوات الرسمية.',
    });
  } catch (err) {
    console.error('Contact form submission error:', err);
    return NextResponse.json(
      { error: 'Failed to process inquiry' },
      { status: 500 }
    );
  }
}
