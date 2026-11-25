import { createClient } from '@/utils/supabase/server';
import { toggleOrgPublication } from '@/app/admin/actions';
import { Building2, Layers } from 'lucide-react';
import { type PublicationStatus } from '@/types/database';

export const metadata = {
  title: 'Organization Units — VYRON Admin',
};

export default async function AdminOrgUnitsPage() {
  const supabase = await createClient();

  const { data: orgUnits, error } = await supabase
    .from('organization_units')
    .select('id, slug, name_en, name_ar, description_en, description_ar, publication_status, created_at')
    .order('created_at', { ascending: true });

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">Organization Units</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            VYRON Institutional Hierarchy (Company, Corporate, and Club)
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          Failed to load organization units: {error.message}
        </div>
      )}

      {/* Hierarchy Visualization */}
      <div className="admin-card mb-8">
        <div className="flex items-center gap-2 mb-4 text-xs font-semibold text-[var(--accent-violet)] uppercase tracking-wider">
          <Layers size={16} />
          <span>Institutional Hierarchy Structure</span>
        </div>
        <div className="font-mono text-xs text-[var(--text-muted)] bg-[rgba(9,8,18,0.7)] p-4 rounded-lg border border-[var(--border-violet)]">
          VYRON (Parent Institutional Entity)<br />
          ├── VYRON Corporate (Institutional &amp; Product Path)<br />
          └── VYRON Club (Student &amp; Community Ecosystem)
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {(orgUnits || []).map((org) => {
          const isPublished = org.publication_status === 'published';

          return (
            <div key={org.id} className="admin-card">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <Building2 className="text-[var(--accent-violet)]" size={20} />
                    <h2 className="text-lg font-bold text-[var(--text-main)]">
                      {org.name_en}
                    </h2>
                    <span
                      className={`status-badge ${
                        isPublished ? 'status-published' : 'status-draft'
                      }`}
                    >
                      {org.publication_status}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--accent-violet)] mt-1 font-arabic" dir="rtl">
                    {org.name_ar}
                  </div>
                </div>

                <form
                  action={async () => {
                    'use server';
                    await toggleOrgPublication(org.id, org.publication_status as PublicationStatus);
                  }}
                >
                  <button
                    type="submit"
                    className={`button-link ${
                      isPublished ? 'button-ghost' : 'button-primary'
                    } text-xs py-2 px-4`}
                  >
                    {isPublished ? 'Unpublish (Draft)' : 'Publish to Public API'}
                  </button>
                </form>
              </div>

              <div className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed">
                <p><strong>EN:</strong> {org.description_en || '—'}</p>
                <p className="mt-1" dir="rtl"><strong>AR:</strong> {org.description_ar || '—'}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
