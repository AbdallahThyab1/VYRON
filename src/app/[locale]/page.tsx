import Image from 'next/image';
import { Check } from 'lucide-react';
import { TiltCard } from '@/components/ui/TiltCard';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ecosystem, processSteps, copy, type Locale } from '@/data/content';
import { getPublishedProjects, getPublishedArticles } from '@/utils/supabase/queries';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'ar' ? 'ar' : 'en') as Locale;
  const t = copy[locale];

  const [projects, articles] = await Promise.all([
    getPublishedProjects(locale),
    getPublishedArticles(locale),
  ]);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero container">
        <div className="background-pattern" aria-hidden="true">
          <span>V</span>
          <span>V</span>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">{t.heroEyebrow}</p>
          <h1>
            {t.heroHead1}
            <br />
            <em>{t.heroHead2}</em>
          </h1>
          <p className="hero-description">{t.homeIntro}</p>

          <div className="hero-actions">
            <ButtonLink href={`/${locale}/about`}>{t.explore}</ButtonLink>
            <ButtonLink href={`/${locale}/corporate`} variant="ghost">
              {t.ecosystem}
            </ButtonLink>
          </div>
        </div>

        <div className="hero-symbol" aria-label={t.symbolAlt}>
          <Image
            src="/vyron-logo-circle-dark.png"
            alt={t.symbolAlt}
            width={180}
            height={180}
            priority
          />
          <span className="symbol-caption">{t.symbolCaption}</span>
        </div>
      </section>

      {/* Identity Strip */}
      <Reveal className="container identity-strip">
        <span>{t.identityRoles}</span>
        <i aria-hidden="true" />
        <span>{t.identityShared}</span>
        <i aria-hidden="true" />
        <strong>{t.identityOne}</strong>
      </Reveal>

      {/* Ecosystem Section */}
      <Reveal className="container ecosystem-section">
        <div className="section-label">{t.ecosystemLabel}</div>
        <div className="ecosystem-grid">
          {ecosystem.map((item) => {
            const Icon = item.icon;
            return (
              <TiltCard key={item.page} className="ecosystem-card">
                <div className="card-topline">
                  <span>{item.eyebrow[locale]}</span>
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h2>{item.title[locale]}</h2>
                <p>{item.description[locale]}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point.en}>
                      <Check size={14} aria-hidden="true" />
                      <span>{point[locale]}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink href={`/${locale}/${item.page}`} variant="ghost">
                  {t.learnMore}
                </ButtonLink>
              </TiltCard>
            );
          })}
        </div>
      </Reveal>

      {/* Published Projects if any exist */}
      {projects.length > 0 && (
        <Reveal className="container ecosystem-section">
          <div className="section-label">
            {locale === 'ar' ? 'مشاريع مختارة' : 'Selected Projects'}
          </div>
          <div className="ecosystem-grid">
            {projects.map((proj) => (
              <TiltCard key={proj.id} className="ecosystem-card">
                <h2>{proj.title}</h2>
                {proj.summary && <p>{proj.summary}</p>}
                {proj.description && <p>{proj.description}</p>}
              </TiltCard>
            ))}
          </div>
        </Reveal>
      )}

      {/* Process Section */}
      <Reveal className="container process-section">
        <div className="section-label">{t.processLabel}</div>
        <div className="process-heading">
          <h2>
            {t.visionProcess} <em>{t.visionProcess2}</em>
            <br />
            {t.builtProcess} <em>{t.builtProcess2}</em>
          </h2>
          <p>{t.processCopy}</p>
        </div>

        <div className="process-grid">
          {processSteps.map((step, index) => (
            <div className="process-step" key={step.en}>
              <span>0{index + 1}</span>
              <div className="process-line" />
              <strong>{step[locale]}</strong>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Published News/Articles if any exist */}
      {articles.length > 0 && (
        <Reveal className="container ecosystem-section">
          <div className="section-label">
            {locale === 'ar' ? 'أحدث الأخبار' : 'Latest News & Updates'}
          </div>
          <div className="ecosystem-grid">
            {articles.map((art) => (
              <TiltCard key={art.id} className="ecosystem-card">
                <h2>{art.title}</h2>
                {art.content && <p>{art.content.slice(0, 150)}...</p>}
              </TiltCard>
            ))}
          </div>
        </Reveal>
      )}

      {/* Club Preview */}
      <Reveal className="container home-club-preview">
        <div>
          <p className="eyebrow">{t.clubPreviewEyebrow}</p>
          <h2>{t.clubPreviewTitle}</h2>
          <p>{t.clubPreviewCopy}</p>
        </div>
        <ButtonLink href={`/${locale}/club#teams`}>{t.teams}</ButtonLink>
      </Reveal>

      {/* Final CTA */}
      <Reveal className="container home-cta">
        <div>
          <p className="eyebrow">{t.ctaEyebrow}</p>
          <h2>
            {t.ctaTitle1}
            <br />
            <em>{t.ctaTitle2}</em>
          </h2>
        </div>
        <ButtonLink href={`/${locale}/club`}>{t.ctaButton}</ButtonLink>
      </Reveal>
    </main>
  );
}
