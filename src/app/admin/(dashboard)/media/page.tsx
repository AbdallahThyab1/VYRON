import { createClient } from '@/utils/supabase/server';
import { Image as ImageIcon, Inbox } from 'lucide-react';

export const metadata = {
  title: 'Media Assets — VYRON Admin',
};

export default async function AdminMediaPage() {
  const supabase = createClient();
  const { data: media, error } = await supabase
    .from('media_assets')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">Media Assets</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Media assets, branding logos, and documents managed in Supabase Storage.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          Failed to load media: {error.message}
        </div>
      )}

      {/* Brand assets summary */}
      <div className="admin-card mb-8">
        <h2 className="text-sm font-semibold text-[var(--accent-violet)] uppercase tracking-wider mb-3">
          Core Brand Assets
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3 bg-[rgba(9,8,18,0.6)] border border-[var(--border-violet)] rounded-lg flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-black shrink-0">
              <img src="/vyron-logo-circle-dark.png" alt="Circle logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-xs font-semibold">vyron-logo-circle-dark.png</div>
              <div className="text-[11px] text-[var(--text-dim)]">Circle Logo · Dark obsidian surface</div>
            </div>
          </div>

          <div className="p-3 bg-[rgba(9,8,18,0.6)] border border-[var(--border-violet)] rounded-lg flex items-center gap-3">
            <div className="w-10 h-10 rounded overflow-hidden bg-black shrink-0">
              <img src="/vyron-logo-square-dark-for-upload.png" alt="Square logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-xs font-semibold">vyron-logo-square-dark-for-upload.png</div>
              <div className="text-[11px] text-[var(--text-dim)]">Square Logo · High resolution upload variant</div>
            </div>
          </div>
        </div>
      </div>

      {(!media || media.length === 0) ? (
        <div className="admin-card p-12 text-center flex flex-col items-center justify-center">
          <Inbox size={42} className="text-[var(--text-dim)] mb-4" />
          <h2 className="text-base font-semibold">No Remote Media Assets Registered</h2>
          <p className="text-xs text-[var(--text-muted)] max-w-sm mt-1">
            Media uploaded via Supabase Storage will appear here once registered.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {media.map((item) => (
            <div key={item.id} className="admin-card p-3">
              <div className="text-xs font-medium truncate">{item.file_name}</div>
              <div className="text-[10px] text-[var(--text-dim)]">{item.mime_type}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
