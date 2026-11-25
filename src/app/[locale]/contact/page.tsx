import type { Metadata } from 'next';
import { Mail, ArrowUpRight } from 'lucide-react';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { Reveal } from '@/components/ui/Reveal';
import { ContactForm } from '@/components/contact/ContactForm';
import { copy, type Locale } from '@/data/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  return {
    title: locale === 'ar' ? 'تواصل معنا — Contact' : 'Contact Us',
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  const t = copy[locale];

  return (
    <main>
      <SectionIntro eyebrow={t.contactEyebrow} title={t.contactTitle}>
        <p>{t.contactCopy}</p>
      </SectionIntro>

      <Reveal className="container contact-layout">
        <div className="contact-card">
          <div className="contact-icon">
            <Mail size={24} aria-hidden="true" />
          </div>
          <p className="eyebrow">{t.contactCardEyebrow}</p>
          <h2>
            {t.contactCardH2a}
            <br />
            <span>{t.contactCardH2b}</span>
          </h2>
          <p className="text-sm text-dim mb-6">{t.noContact}</p>

          {/* Truthful Contact Form */}
          <ContactForm locale={locale} />
        </div>

        <div className="contact-aside">
          <p className="eyebrow">{t.contactAsideEyebrow}</p>
          <ul>
            <li>
              <span>{t.contactBusiness}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </li>
            <li>
              <span>{t.contactCollab}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </li>
            <li>
              <span>{t.contactGeneral}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </li>
          </ul>
          <p className="contact-note">{t.contactNote}</p>
        </div>
      </Reveal>
    </main>
  );
}
