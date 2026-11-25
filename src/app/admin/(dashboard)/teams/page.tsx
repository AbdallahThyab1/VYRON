import { createClient } from '@/utils/supabase/server';
import { toggleTeamPublication } from '@/app/admin/actions';
import { Users2, CheckCircle2 } from 'lucide-react';
import { type PublicationStatus } from '@/types/database';

export const metadata = {
  title: 'Teams Management — VYRON Admin',
};

export default async function AdminTeamsPage() {
  const supabase = createClient();

  // Fetch teams and responsibilities
  const { data: teams, error: teamsError } = await supabase
    .from('teams')
    .select('id, slug, name_en, name_ar, description_en, description_ar, publication_status, operational_status, created_at')
    .order('created_at', { ascending: true });

  const { data: responsibilities } = await supabase
    .from('team_responsibilities')
    .select('id, team_id, title_en, title_ar, description_en, description_ar, display_order')
    .order('display_order', { ascending: true });

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">Specialized Teams</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            The six core teams of VYRON Club and their approved responsibilities.
          </p>
        </div>
      </div>

      {teamsError && (
        <div className="p-4 mb-6 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          Failed to load teams: {teamsError.message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {(teams || []).map((team) => {
          const teamResps = (responsibilities || []).filter((r) => r.team_id === team.id);
          const isPublished = team.publication_status === 'published';

          return (
            <div key={team.id} className="admin-card">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[var(--border-violet)]">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold text-[var(--text-main)]">
                      {team.name_en}
                    </h2>
                    <span
                      className={`status-badge ${
                        isPublished ? 'status-published' : 'status-draft'
                      }`}
                    >
                      {team.publication_status}
                    </span>
                    <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {team.operational_status}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--accent-violet)] mt-1 font-arabic" dir="rtl">
                    {team.name_ar}
                  </div>
                </div>

                {/* Publication toggle action */}
                <form
                  action={async () => {
                    'use server';
                    await toggleTeamPublication(team.id, team.publication_status as PublicationStatus);
                  }}
                >
                  <button
                    type="submit"
                    className={`button-link ${
                      isPublished ? 'button-ghost' : 'button-primary'
                    } text-xs py-2 px-4`}
                  >
                    {isPublished ? 'Unpublish (Make Draft)' : 'Publish Team to Site'}
                  </button>
                </form>
              </div>

              <div className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed">
                <p><strong>EN Description:</strong> {team.description_en || '—'}</p>
                <p className="mt-1" dir="rtl"><strong>AR:</strong> {team.description_ar || '—'}</p>
              </div>

              {/* Responsibilities list */}
              <div className="mt-4 pt-4 border-t border-[var(--border-violet)]">
                <div className="text-xs font-semibold text-[var(--accent-violet)] uppercase tracking-wider mb-2">
                  Assigned Responsibilities ({teamResps.length})
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {teamResps.map((resp, rIdx) => (
                    <div
                      key={resp.id || rIdx}
                      className="p-2.5 rounded bg-[rgba(9,8,18,0.5)] border border-[rgba(167,139,250,0.06)] text-xs flex items-start gap-2"
                    >
                      <CheckCircle2 size={14} className="text-[var(--accent-violet)] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[var(--text-main)]">{resp.title_en}</div>
                        <div className="text-[var(--text-dim)] text-[11px]" dir="rtl">{resp.title_ar}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
