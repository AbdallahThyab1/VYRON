import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { navItems, copy, type Locale } from '@/data/content';

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Logo compact locale={locale} />
          <p>{t.footerTagline}</p>
        </div>

        <div className="footer-links">
          {navItems.map((item) => {
            const href = item.path
              ? `/${locale}/${item.path}`
              : `/${locale}`;

            return (
              <Link href={href} key={item.path}>
                {item.label[locale]}
              </Link>
            );
          })}

          <a
            href="https://www.instagram.com/vyron.group/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VYRON Instagram"
            className="instagram-link"
          >
            <Instagram size={20} strokeWidth={1.8} />
          </a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} VYRON
        </p>
      </div>
    </footer>
  );
}