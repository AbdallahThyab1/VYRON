import type { Metadata } from 'next';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { InternalVisual } from '@/components/three/InternalVisual';
import { corporateResponsibilities, copy, type Locale } from '@/data/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  return {
    title: locale === 'ar' ? 'VYRON Corporate — الشركة الأم' : 'VYRON Corporate',
  };
}

export default async function CorporatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  const t = copy[locale];

  return (
    <main>
      <SectionIntro eyebrow={t.corporateEyebrow} title={t.corporateTitle}>
        <p>{t.corporateP}</p>
      </SectionIntro>

      <Reveal className="container internal-feature">
        <InternalVisual label={t.corporateVisualLabel} />
        <div>
          <p className="eyebrow">{t.corporateFeatureEyebrow}</p>
          <h2>{t.corporateFeatureTitle}</h2>
        </div>
      </Reveal>

      <Reveal className="container corporate-grid">
        {corporateResponsibilities.map(([title, desc], index) => (
          <TiltCard key={title.en} className="responsibility-card">
            <span>0{index + 1}</span>
            <h3>{title[locale]}</h3>
            <p>{desc[locale]}</p>
          </TiltCard>
        ))}
      </Reveal>

      {/* Official Executive Structure */}
      <Reveal className="container executive-card">
        <div>
          <p className="eyebrow">{t.corporateExecEyebrow}</p>
          <h2>{t.corporateExecTitle}</h2>
          <p className="arabic-label">{t.corporateExecArabicLabel}</p>
        </div>
        <div className="executive-responsibilities">
          <span>{t.corporateExecResp}</span>
          <p>{t.corporateExecCopy}</p>
        </div>
      </Reveal>
    </main>
  );
}
