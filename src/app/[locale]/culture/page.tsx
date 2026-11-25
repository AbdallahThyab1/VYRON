import type { Metadata } from 'next';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { Reveal } from '@/components/ui/Reveal';
import { IconCard } from '@/components/ui/IconCard';
import { InternalVisual } from '@/components/three/InternalVisual';
import { culture, copy, type Locale } from '@/data/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  return {
    title: locale === 'ar' ? 'ثقافتنا — Our Culture' : 'Our Culture',
  };
}

export default async function CulturePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  const t = copy[locale];

  return (
    <main>
      <SectionIntro eyebrow={t.cultureEyebrow} title={t.cultureTitle}>
        <p>{t.cultureP1}</p>
        <p className="text-sm text-dim">{t.cultureNote}</p>
      </SectionIntro>

      <Reveal className="container internal-feature">
        <div>
          <p className="eyebrow">{t.cultureFeatureEyebrow}</p>
          <h2>
            {t.visionProcess} <em>{t.visionProcess2}</em>
            <br />
            {t.builtProcess} <em>{t.builtProcess2}</em>
          </h2>
        </div>
        <InternalVisual label={t.cultureVisualLabel} />
      </Reveal>

      <Reveal className="container culture-grid">
        {culture.map((item) => (
          <IconCard item={item} locale={locale} key={item.title.en} />
        ))}
      </Reveal>

      <Reveal className="container culture-statement">
        <h2>
          {t.finalCultureTitle1}
          <br />
          <em>{t.finalCultureTitle2}</em>
        </h2>
        <p>{t.finalCultureP}</p>
      </Reveal>
    </main>
  );
}
