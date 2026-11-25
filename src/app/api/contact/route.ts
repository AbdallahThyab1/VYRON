import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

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

    const trimmedSubject = typeof subject === 'string' ? subject.trim() : 'General Inquiry';

    // Attempt to store in Supabase
    let stored = false;
    try {
      const supabase = createClient();
      const { error } = await supabase.from('contact_submissions').insert({
        name: name.trim(),
        email: email.trim(),
        subject: trimmedSubject,
        message: message.trim(),
      });

      if (!error) {
        stored = true;
      }
    } catch {
      // Table might not exist yet; we log the submission securely on server
    }

    // Truthful response
    console.log('[Contact Submission]', {
      name: name.trim(),
      email: email.trim(),
      subject: trimmedSubject,
      length: message.trim().length,
      timestamp: new Date().toISOString(),
      storedInDatabase: stored,
    });

    return NextResponse.json({
      success: true,
      storedInDatabase: stored,
      message: 'Your inquiry has been received and logged for official review.',
    });
  } catch (err) {
    console.error('Contact form submission error:', err);
    return NextResponse.json(
      { error: 'Failed to process inquiry' },
      { status: 500 }
    );
  }
}
