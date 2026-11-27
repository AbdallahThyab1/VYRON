'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Instagram } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { LanguageSwitch } from './LanguageSwitch';
import { navItems, copy, type Locale } from '@/data/content';

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = copy[locale];

  // Close mobile navigation on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Support Escape to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const isCurrentPage = (path: string) => {
    const target = path ? `/${locale}/${path}` : `/${locale}`;
    return pathname === target;
  };

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Logo locale={locale} />

        <nav
          className={`main-nav ${open ? 'is-open' : ''}`}
          aria-label={t.navLabel}
        >
          {navItems.map((item) => {
            const href = item.path ? `/${locale}/${item.path}` : `/${locale}`;
            const active = isCurrentPage(item.path);

            return (
              <Link
                key={item.path}
                href={href}
                className={active ? 'active' : ''}
                aria-current={active ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label[locale]}
              </Link>
            );
          })}

          <LanguageSwitch currentLocale={locale} />
          <a
            href="https://www.instagram.com/vyron.group/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VYRON Instagram"
            className="instagram-link"
            onClick={() => setOpen(false)}
          >
            <Instagram size={20} />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? t.menuClose : t.menuOpen}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
