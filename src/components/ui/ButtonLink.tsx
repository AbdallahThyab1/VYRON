import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { type ReactNode } from 'react';

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  external?: boolean;
}) {
  const className = `button-link button-${variant}`;

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>{children}</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <span>{children}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
