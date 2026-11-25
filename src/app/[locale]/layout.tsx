import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Atmosphere } from '@/components/brand/Atmosphere';
import { Spotlight } from '@/components/ui/Spotlight';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import { HashRedirectHandler } from '@/components/navigation/HashRedirectHandler';
import { copy, type Locale } from '@/data/content';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'ar' ? 'ar' : 'en') as Locale;
  const t = copy[locale];

  return {
    title: t.siteTitle,
    description: t.siteDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        ar: '/ar',
      },
    },
    openGraph: {
      title: t.siteTitle,
      description: t.siteDescription,
      locale: locale === 'ar' ? 'ar_AR' : 'en_US',
    },
  };
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (locale !== 'en' && locale !== 'ar') {
    notFound();
  }

  const validLocale = locale as Locale;
  const dir = validLocale === 'ar' ? 'rtl' : 'ltr';

  return (
    <div lang={validLocale} dir={dir} className="app-shell">
      <Atmosphere />
      <Spotlight />
      <SiteHeader locale={validLocale} />
      <HashRedirectHandler locale={validLocale} />
      <div className="page-transition">{children}</div>
      <SiteFooter locale={validLocale} />
    </div>
  );
}
