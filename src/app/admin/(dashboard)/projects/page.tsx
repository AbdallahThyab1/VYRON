import { createClient } from '@/utils/supabase/server';
import { toggleProjectPublication } from '@/app/admin/actions';
import { FolderGit2, PlusCircle, Inbox } from 'lucide-react';
import { type PublicationStatus } from '@/types/database';

export const metadata = {
  title: 'Projects — VYRON Admin',
};

export default async function AdminProjectsPage() {
  const supabase = createClient();
  const { data: projects, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">Projects Management</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Technology products and solutions built within the VYRON ecosystem.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          Failed to load projects: {error.message}
        </div>
      )}

      {(!projects || projects.length === 0) ? (
        <div className="admin-card p-12 text-center flex flex-col items-center justify-center">
          <Inbox size={42} className="text-[var(--text-dim)] mb-4" />
          <h2 className="text-base font-semibold">No Projects Recorded Yet</h2>
          <p className="text-xs text-[var(--text-muted)] max-w-sm mt-1 mb-6">
            Following VYRON brand guidelines, projects appear only when verified, approved records are created.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {projects.map((proj) => {
            const isPublished = proj.publication_status === 'published';
            return (
              <div key={proj.id} className="admin-card flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-bold">{proj.title_en}</h2>
                    <span className={`status-badge ${isPublished ? 'status-published' : 'status-draft'}`}>
                      {proj.publication_status}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--accent-violet)] mt-1" dir="rtl">{proj.title_ar}</div>
                  {proj.summary_en && <p className="text-xs text-[var(--text-muted)] mt-2">{proj.summary_en}</p>}
                </div>

                <form action={async () => {
                  'use server';
                  await toggleProjectPublication(proj.id, proj.publication_status as PublicationStatus);
                }}>
                  <button type="submit" className={`button-link ${isPublished ? 'button-ghost' : 'button-primary'} text-xs py-2 px-4`}>
                    {isPublished ? 'Unpublish' : 'Publish'}
                  </button>
                </form>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
