'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { type Locale } from '@/data/content';

/**
 * Handles backwards-compatible hash routing from the legacy SPA
 * Maps e.g. #/about -> /en/about, #/club#teams -> /en/club#teams, etc.
 */
export function HashRedirectHandler({ locale }: { locale: Locale }) {
  const router = useRouter();

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (!hash || !hash.startsWith('#/')) return;

      const clean = hash.replace('#/', '');
      const [path, anchor] = clean.split('#');

      const routeMap: Record<string, string> = {
        home: '',
        about: 'about',
        corporate: 'corporate',
        club: 'club',
        culture: 'culture',
        contact: 'contact',
      };

      if (path in routeMap) {
        const targetPath = routeMap[path];
        const dest = targetPath
          ? `/${locale}/${targetPath}${anchor ? `#${anchor}` : ''}`
          : `/${locale}${anchor ? `#${anchor}` : ''}`;

        router.replace(dest);

        if (anchor) {
          window.setTimeout(() => {
            document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [locale, router]);

  return null;
}
