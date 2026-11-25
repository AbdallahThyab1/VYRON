'use client';

import { useState, type FormEvent } from 'react';
import { copy, type Locale } from '@/data/content';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function ContactForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || t.messageError);
        return;
      }

      setStatus('success');
      setErrorMessage(locale === 'ar' ? data.message_ar : data.message_en);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMessage(t.messageError);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="contact-name">{t.nameField}</label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={status === 'submitting'}
          placeholder={locale === 'ar' ? 'الاسم' : 'Full Name'}
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-email">{t.emailField}</label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === 'submitting'}
          placeholder={locale === 'ar' ? 'name@example.com' : 'name@example.com'}
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-subject">{t.subjectField}</label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          disabled={status === 'submitting'}
          placeholder={locale === 'ar' ? 'موضوع الرسالة' : 'Topic / Inquiry'}
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-message">{t.messageField}</label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          disabled={status === 'submitting'}
          placeholder={locale === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
        />
      </div>

      {status === 'error' && (
        <div className="form-feedback error-feedback" role="alert">
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      {status === 'success' && (
        <div className="form-feedback success-feedback" role="status">
          <CheckCircle2 size={18} />
          <span>{errorMessage || t.messageSuccess}</span>
        </div>
      )}

      <button
        type="submit"
        className="button-link button-primary w-full"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            <span>{t.sending}</span>
          </>
        ) : (
          <>
            <span>{t.sendMessage}</span>
            <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
}
