import type { Metadata } from 'next';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { Reveal } from '@/components/ui/Reveal';
import { InternalVisual } from '@/components/three/InternalVisual';
import { copy, type Locale } from '@/data/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  return {
    title: locale === 'ar' ? 'عن VYRON' : 'About VYRON',
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  const t = copy[locale];

  return (
    <main>
      <SectionIntro eyebrow={t.aboutEyebrow} title={t.aboutTitle}>
        <p>{t.aboutP1}</p>
        <p>{t.aboutP2}</p>
      </SectionIntro>

      <Reveal className="container internal-feature">
        <div>
          <p className="eyebrow">{t.aboutFeatureEyebrow}</p>
          <h2>{t.aboutFeatureTitle}</h2>
        </div>
        <InternalVisual label={t.aboutVisualLabel} />
      </Reveal>

      <Reveal className="container fact-grid">
        <div>
          <span>{t.factName}</span>
          <strong>VYRON</strong>
          <p>{t.factNameDesc}</p>
        </div>
        <div>
          <span>{t.factPron}</span>
          <strong>VY-ron</strong>
          <p>{t.factPronDesc}</p>
        </div>
        <div>
          <span>{t.factType}</span>
          <strong>
            {locale === 'ar' ? (
              <>
                شركة تقنية
                <br />
                متعددة المنتجات
              </>
            ) : (
              <>
                Multi-Product
                <br />
                Technology Company
              </>
            )}
          </strong>
          <p>{t.factTypeDesc}</p>
        </div>
      </Reveal>

      <Reveal className="container about-split">
        <div>
          <p className="eyebrow">{t.aboutPhilosophyEyebrow}</p>
          <h2>{t.aboutPhilosophyTitle}</h2>
        </div>
        <div>
          <p>{t.aboutPhilosophyP}</p>
          <p className="muted">{t.aboutVisionNote}</p>
        </div>
      </Reveal>
    </main>
  );
}
