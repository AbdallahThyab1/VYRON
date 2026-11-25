import { createClient as createBrowserClient } from '@supabase/supabase-js';
import { verifiedTeams, type Locale } from '@/data/content';
import {
  BrainCircuit,
  CalendarDays,
  GraduationCap,
  Handshake,
  Radio,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://flqxnetyvrufoxcwfcaf.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_TbIgpeImXPfnjp55EZTdfg_CcaG556l';

// Dedicated public client for published content queries (allows static prerendering / SSG)
const publicClient = createBrowserClient(supabaseUrl, supabaseKey);

const teamIconMap: Record<string, LucideIcon> = {
  'technical-education-training': GraduationCap,
  'public-relations-partnerships': Handshake,
  'marketing-social-media': Radio,
  'projects-events-management': CalendarDays,
  'cybersecurity': ShieldCheck,
  'artificial-intelligence': BrainCircuit,
};

export interface PublicTeamItem {
  id: string;
  slug: string;
  name: string;
  purpose: string;
  icon: LucideIcon;
  responsibilities: string[];
}

export async function getPublicTeams(locale: Locale): Promise<PublicTeamItem[]> {
  try {
    const { data: dbTeams, error: teamsError } = await publicClient
      .from('teams')
      .select('id, slug, name_en, name_ar, description_en, description_ar, publication_status')
      .eq('publication_status', 'published')
      .order('created_at', { ascending: true });

    if (!teamsError && dbTeams && dbTeams.length > 0) {
      const teamIds = dbTeams.map((t) => t.id);
      const { data: dbResp } = await publicClient
        .from('team_responsibilities')
        .select('team_id, title_en, title_ar, description_en, description_ar, display_order')
        .in('team_id', teamIds)
        .order('display_order', { ascending: true });

      return dbTeams.map((team) => {
        const teamResps = (dbResp || [])
          .filter((r) => r.team_id === team.id)
          .map((r) => (locale === 'ar' ? r.title_ar || r.title_en : r.title_en));

        const icon = teamIconMap[team.slug] || GraduationCap;
        return {
          id: team.id,
          slug: team.slug,
          name: locale === 'ar' ? team.name_ar || team.name_en : team.name_en,
          purpose:
            (locale === 'ar' ? team.description_ar || team.description_en : team.description_en) || '',
          icon,
          responsibilities: teamResps,
        };
      });
    }
  } catch (err) {
    console.warn('Falling back to verified institutional teams:', err);
  }

  // Fallback to verified institutional teams (e.g. when database records are draft)
  return verifiedTeams.map((team) => ({
    id: `verified-${team.slug}`,
    slug: team.slug,
    name: team.title[locale],
    purpose: team.purpose[locale],
    icon: team.icon,
    responsibilities: team.responsibilities.map((r) => r[locale]),
  }));
}

export async function getPublishedProjects(locale: Locale) {
  try {
    const { data, error } = await publicClient
      .from('projects')
      .select('id, slug, title_en, title_ar, summary_en, summary_ar, description_en, description_ar')
      .eq('publication_status', 'published')
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: locale === 'ar' ? p.title_ar || p.title_en : p.title_en,
      summary: locale === 'ar' ? p.summary_ar || p.summary_en : p.summary_en,
      description: locale === 'ar' ? p.description_ar || p.description_en : p.description_en,
    }));
  } catch {
    return [];
  }
}

export async function getPublishedEvents(locale: Locale) {
  try {
    const { data, error } = await publicClient
      .from('events')
      .select('id, slug, title_en, title_ar, summary_en, summary_ar, description_en, description_ar')
      .eq('publication_status', 'published')
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((e) => ({
      id: e.id,
      slug: e.slug,
      title: locale === 'ar' ? e.title_ar || e.title_en : e.title_en,
      summary: locale === 'ar' ? e.summary_ar || e.summary_en : e.summary_en,
      description: locale === 'ar' ? e.description_ar || e.description_en : e.description_en,
    }));
  } catch {
    return [];
  }
}

export async function getPublishedArticles(locale: Locale) {
  try {
    const { data, error } = await publicClient
      .from('articles')
      .select('id, slug, title_en, title_ar, content_en, content_ar, created_at')
      .eq('publication_status', 'published')
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((a) => ({
      id: a.id,
      slug: a.slug,
      title: locale === 'ar' ? a.title_ar || a.title_en : a.title_en,
      content: locale === 'ar' ? a.content_ar || a.content_en : a.content_en,
      createdAt: a.created_at,
    }));
  } catch {
    return [];
  }
}
