import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import {
  LayoutDashboard,
  Users2,
  Building2,
  FolderGit2,
  Calendar,
  Newspaper,
  Image as ImageIcon,
  FileText,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { signOutAction } from '@/app/admin/actions';
import { createClient } from '@/utils/supabase/server';

export const metadata = {
  title: 'VYRON Admin Console',
  robots: 'noindex, nofollow',
};

export const dynamic = 'force-dynamic';

const navItems = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/teams', label: 'Teams & Scope', icon: Users2 },
  { href: '/admin/org-units', label: 'Organization Units', icon: Building2 },
  { href: '/admin/projects', label: 'Projects', icon: FolderGit2 },
  { href: '/admin/events', label: 'Events', icon: Calendar },
  { href: '/admin/articles', label: 'News & Articles', icon: Newspaper },
  { href: '/admin/media', label: 'Media Assets', icon: ImageIcon },
  { href: '/admin/pages', label: 'Pages & Content', icon: FileText },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Strict server-side authentication protection
  if (!user) {
    redirect('/admin/login');
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-violet)]">
          <Image
            src="/vyron-logo-circle-dark.png"
            alt="VYRON"
            width={32}
            height={32}
            className="rounded-full"
          />
          <div>
            <div className="font-bold text-sm tracking-wider">VYRON ADMIN</div>
            <div className="text-[11px] text-[var(--text-dim)]">Console & CMS</div>
          </div>
        </div>

        <nav className="admin-nav flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="admin-nav-item">
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[var(--border-violet)] flex flex-col gap-3">
          <Link
            href="/en"
            target="_blank"
            className="flex items-center gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--accent-violet)]"
          >
            <ExternalLink size={14} />
            <span>View Public Site</span>
          </Link>

          {user && (
            <div className="text-[11px] text-[var(--text-dim)] truncate">
              Signed in as: <br />
              <strong className="text-[var(--text-muted)]">{user.email}</strong>
            </div>
          )}

          <form action={signOutAction}>
            <button
              type="submit"
              className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 w-full text-left py-2"
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </form>
        </div>
      </aside>

      <main className="admin-content">{children}</main>
    </div>
  );
}
