import { createClient } from '@/utils/supabase/server';
import { FileText, Layers } from 'lucide-react';

export const metadata = {
  title: 'Pages & Content — VYRON Admin',
};

const pagesList = [
  { slug: 'home', title: 'Home', path: '/en' },
  { slug: 'about', title: 'About VYRON', path: '/en/about' },
  { slug: 'corporate', title: 'VYRON Corporate', path: '/en/corporate' },
  { slug: 'club', title: 'VYRON Club (with #teams)', path: '/en/club' },
  { slug: 'culture', title: 'Our Culture', path: '/en/culture' },
  { slug: 'contact', title: 'Contact', path: '/en/contact' },
];

export default async function AdminPagesPage() {
  const supabase = createClient();
  const { data: dbPages } = await supabase.from('pages').select('*');
  const { data: dbSections } = await supabase.from('page_sections').select('*');

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">Pages & Content Sections</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Manage the content blocks for each of the six principal website pages.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {pagesList.map((p) => {
          const matchingDbPage = (dbPages || []).find((dp) => dp.slug === p.slug);
          const sections = (dbSections || []).filter((s) => s.page_id === matchingDbPage?.id);

          return (
            <div key={p.slug} className="admin-card flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <FileText className="text-[var(--accent-violet)]" size={18} />
                  <h2 className="text-base font-bold">{p.title}</h2>
                  <span className="text-[11px] font-mono text-[var(--text-dim)]">/{p.slug}</span>
                  <span className="status-badge status-published">
                    {matchingDbPage?.publication_status || 'published'}
                  </span>
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-1">
                  Public URL: <code className="text-[var(--accent-violet)]">{p.path}</code> · Sections managed: {sections.length || 'Default institutional structure'}
                </div>
              </div>

              <a
                href={p.path}
                target="_blank"
                rel="noopener noreferrer"
                className="button-link button-ghost text-xs py-2 px-4 self-start md:self-auto"
              >
                Preview Page
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
