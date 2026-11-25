import { createClient } from '@/utils/supabase/server';
import { toggleArticlePublication } from '@/app/admin/actions';
import { Newspaper, Inbox } from 'lucide-react';
import { type PublicationStatus } from '@/types/database';

export const metadata = {
  title: 'Articles & News — VYRON Admin',
};

export default async function AdminArticlesPage() {
  const supabase = createClient();
  const { data: articles, error } = await supabase
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">News & Articles</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Official announcements, releases, and institutional publications.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          Failed to load articles: {error.message}
        </div>
      )}

      {(!articles || articles.length === 0) ? (
        <div className="admin-card p-12 text-center flex flex-col items-center justify-center">
          <Inbox size={42} className="text-[var(--text-dim)] mb-4" />
          <h2 className="text-base font-semibold">No Articles Published Yet</h2>
          <p className="text-xs text-[var(--text-muted)] max-w-sm mt-1">
            All news and articles are published through authorized management workflows.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {articles.map((art) => {
            const isPublished = art.publication_status === 'published';
            return (
              <div key={art.id} className="admin-card flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-bold">{art.title_en}</h2>
                    <span className={`status-badge ${isPublished ? 'status-published' : 'status-draft'}`}>
                      {art.publication_status}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--accent-violet)] mt-1" dir="rtl">{art.title_ar}</div>
                </div>

                <form action={async () => {
                  'use server';
                  await toggleArticlePublication(art.id, art.publication_status as PublicationStatus);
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
