import type { Metadata } from 'next';
import { Users, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { IconCard } from '@/components/ui/IconCard';
import { clubSpirit, activities, copy, type Locale } from '@/data/content';
import { getPublicTeams } from '@/utils/supabase/queries';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = (params.locale === 'ar' ? 'ar' : 'en') as Locale;
  return {
    title: locale === 'ar' ? 'نادي VYRON — مجتمع تقني' : 'VYRON Club — Community',
  };
}

export default async function ClubPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = (params.locale === 'ar' ? 'ar' : 'en') as Locale;
  const t = copy[locale];

  // Retrieve published teams or institutional fallback
  const teams = await getPublicTeams(locale);

  return (
    <main>
      {/* Club Hero */}
      <section className="club-hero container">
        <div>
          <p className="eyebrow">{t.clubEyebrow}</p>
          <h1>
            {t.clubHead1} <em>{t.clubHead2}</em>
          </h1>
          <p className="hero-description">{t.clubHeroP}</p>
          <div className="hero-actions">
            <ButtonLink href={`/${locale}/club#teams`}>{t.teams}</ButtonLink>
            <ButtonLink href={`/${locale}/culture`} variant="ghost">
              {t.culture}
            </ButtonLink>
          </div>
        </div>

        <div className="club-visual">
          <div className="club-orbit">
            <Users size={58} aria-hidden="true" />
          </div>
          <span>{t.clubLearnExplore}</span>
        </div>
      </section>

      {/* Definition statement */}
      <Reveal className="container club-definition">
        <div className="section-label">{t.moreClub}</div>
        <div className="statement-content">
          <h2>
            {t.clubDefH2a}
            <br />
            <span>{t.clubDefH2b}</span>
          </h2>
          <div>
            <p>{t.clubDefP}</p>
            {locale === 'ar' && <p className="arabic-copy">{t.clubArabicCopy}</p>}
          </div>
        </div>
      </Reveal>

      {/* Spirit Section */}
      <Reveal className="container spirit-section">
        <div className="section-label">{t.clubSpiritLabel}</div>
        <div className="spirit-grid">
          {clubSpirit.map((item) => (
            <IconCard item={item} locale={locale} key={item.title.en} />
          ))}
        </div>
      </Reveal>

      {/* Activities Section */}
      <Reveal className="container activities-section">
        <div className="section-label">{t.clubActivitiesLabel}</div>
        <h2>{t.clubActivities}</h2>
        <div className="activity-list">
          {activities.map((act, index) => (
            <div key={act.en}>
              <span>0{index + 1}</span>
              <strong>{act[locale]}</strong>
              <ArrowUpRight size={17} aria-hidden="true" />
            </div>
          ))}
        </div>
      </Reveal>

      {/* The Six Specialized Teams — with id="teams" for direct anchor navigation */}
      <Reveal className="container teams-section" id="teams">
        <div className="section-label">{t.teamsLabel}</div>
        <div className="process-heading">
          <h2>{t.teamsH2}</h2>
          <p>{t.teamsCopy}</p>
        </div>

        <div className="teams-grid">
          {teams.map((team, index) => {
            const Icon = team.icon;
            return (
              <TiltCard key={team.slug} className="team-card">
                <div className="team-top">
                  <span>0{index + 1}</span>
                  <div className="icon-box">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                </div>

                <h2>{team.name}</h2>
                <p className="team-purpose">{team.purpose}</p>

                {team.responsibilities.length > 0 && (
                  <details>
                    <summary>
                      <span>{t.responsibilities}</span>
                      <ChevronDown size={16} aria-hidden="true" />
                    </summary>
                    <ul>
                      {team.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>
                          <Check size={14} aria-hidden="true" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </TiltCard>
            );
          })}
        </div>
      </Reveal>

      {/* Collaboration statement */}
      <Reveal className="container home-club-preview">
        <div>
          <p className="eyebrow">{t.collabEyebrow}</p>
          <h2>{t.clubShared}</h2>
          <p>{t.collabCopy}</p>
        </div>
      </Reveal>

      {/* Final culture statement */}
      <Reveal className="container culture-statement">
        <h2>{t.finalClub}</h2>
        <p>{t.finalClubCopy}</p>
      </Reveal>
    </main>
  );
}
