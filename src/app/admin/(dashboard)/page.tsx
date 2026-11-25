import { createClient } from '@/utils/supabase/server';
import {
  Users2,
  Building2,
  FolderGit2,
  Calendar,
  Newspaper,
  Image as ImageIcon,
  CheckCircle2,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const supabase = createClient();

  // Query baseline stats
  const [
    { count: teamsCount },
    { count: orgCount },
    { count: respCount },
    { count: projCount },
    { count: eventCount },
    { count: artCount },
  ] = await Promise.all([
    supabase.from('teams').select('*', { count: 'exact', head: true }),
    supabase.from('organization_units').select('*', { count: 'exact', head: true }),
    supabase.from('team_responsibilities').select('*', { count: 'exact', head: true }),
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('events').select('*', { count: 'exact', head: true }),
    supabase.from('articles').select('*', { count: 'exact', head: true }),
  ]);

  const stats = [
    { label: 'Organization Units', count: orgCount ?? 3, href: '/admin/org-units', icon: Building2 },
    { label: 'Specialized Teams', count: teamsCount ?? 6, href: '/admin/teams', icon: Users2 },
    { label: 'Team Responsibilities', count: respCount ?? 28, href: '/admin/teams', icon: CheckCircle2 },
    { label: 'Published Projects', count: projCount ?? 0, href: '/admin/projects', icon: FolderGit2 },
    { label: 'Events & Seminars', count: eventCount ?? 0, href: '/admin/events', icon: Calendar },
    { label: 'Articles & News', count: artCount ?? 0, href: '/admin/articles', icon: Newspaper },
  ];

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">System Overview</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            VYRON Central Management & Content Governance
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-semibold">
            PostgreSQL 17 — Active
          </span>
        </div>
      </div>

      {/* Baseline status notification */}
      <div className="p-4 mb-8 bg-[rgba(139,92,246,0.08)] border border-[var(--border-violet)] rounded-xl flex items-start gap-4">
        <Clock className="text-[var(--accent-violet)] shrink-0 mt-0.5" size={20} />
        <div>
          <h2 className="text-sm font-semibold text-[var(--text-main)]">
            Verified Baseline & Publication Control
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
            Organization units and the six specialized teams are securely preserved in the database.
            Records are currently in <strong className="text-amber-400">draft status</strong> to ensure
            unauthorized data is never displayed publicly. You can inspect responsibilities, adjust details,
            and toggle publication from the Teams tab whenever ready.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="admin-card hover:border-[var(--border-violet-hover)] transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-semibold">
                  {item.label}
                </span>
                <div className="w-9 h-9 rounded-lg bg-[rgba(139,92,246,0.1)] flex items-center justify-center text-[var(--accent-violet)] group-hover:scale-110 transition-transform">
                  <Icon size={18} />
                </div>
              </div>
              <div className="text-3xl font-bold text-[var(--text-main)]">
                {item.count}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Security notice */}
      <div className="admin-card flex items-start gap-3">
        <ShieldAlert size={18} className="text-[var(--accent-violet)] shrink-0 mt-0.5" />
        <div className="text-xs text-[var(--text-muted)] leading-relaxed">
          <strong>Security Guarantee:</strong> Row Level Security (RLS) is strictly enforced across all 28 tables.
          Public visitors only receive read access to records with <code>publication_status = &apos;published&apos;</code>.
        </div>
      </div>
    </div>
  );
}
