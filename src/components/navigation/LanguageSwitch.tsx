'use client';

import { usePathname, useRouter } from 'next/navigation';
import { type Locale } from '@/data/content';

export function LanguageSwitch({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;

    // Persist locale cookie
    document.cookie = `vyron-locale=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;

    // Replace locale prefix in current pathname
    const segments = pathname.split('/');
    if (segments[1] === 'en' || segments[1] === 'ar') {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }
    const newPath = segments.join('/') || `/${newLocale}`;
    router.push(newPath);
  };

  return (
    <div className="language-switch" role="group" aria-label="Language selection">
      <button
        type="button"
        className={currentLocale === 'en' ? 'active' : ''}
        onClick={() => switchLocale('en')}
        aria-pressed={currentLocale === 'en'}
      >
        EN
      </button>
      <span aria-hidden="true">|</span>
      <button
        type="button"
        className={currentLocale === 'ar' ? 'active' : ''}
        onClick={() => switchLocale('ar')}
        aria-pressed={currentLocale === 'ar'}
      >
        AR
      </button>
    </div>
  );
}
