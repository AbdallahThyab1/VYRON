import { createClient } from '@/utils/supabase/server';
import { toggleEventPublication } from '@/app/admin/actions';
import { Calendar, Inbox } from 'lucide-react';
import { type PublicationStatus } from '@/types/database';

export const metadata = {
  title: 'Events — VYRON Admin',
};

export default async function AdminEventsPage() {
  const supabase = createClient();
  const { data: events, error } = await supabase
    .from('events')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="text-2xl font-bold">Events & Seminars</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Workshops, technical discussions, and educational activities.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          Failed to load events: {error.message}
        </div>
      )}

      {(!events || events.length === 0) ? (
        <div className="admin-card p-12 text-center flex flex-col items-center justify-center">
          <Inbox size={42} className="text-[var(--text-dim)] mb-4" />
          <h2 className="text-base font-semibold">No Events Scheduled Yet</h2>
          <p className="text-xs text-[var(--text-muted)] max-w-sm mt-1">
            Events will be presented publicly once planned and approved by the Projects & Events Management Team.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {events.map((event) => {
            const isPublished = event.publication_status === 'published';
            return (
              <div key={event.id} className="admin-card flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-bold">{event.title_en}</h2>
                    <span className={`status-badge ${isPublished ? 'status-published' : 'status-draft'}`}>
                      {event.publication_status}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--accent-violet)] mt-1" dir="rtl">{event.title_ar}</div>
                </div>

                <form action={async () => {
                  'use server';
                  await toggleEventPublication(event.id, event.publication_status as PublicationStatus);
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
