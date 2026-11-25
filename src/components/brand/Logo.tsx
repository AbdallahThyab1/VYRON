import Link from 'next/link';
import Image from 'next/image';
import { type Locale } from '@/data/content';

export function Logo({
  compact = false,
  locale = 'en',
}: {
  compact?: boolean;
  locale?: Locale;
}) {
  return (
    <Link
      href={`/${locale}`}
      className={`brand-mark ${compact ? 'brand-mark-compact' : ''}`}
      aria-label="VYRON Home"
    >
      <Image
        src="/vyron-logo-circle-dark.png"
        alt="VYRON"
        width={compact ? 30 : 35}
        height={compact ? 30 : 35}
        className="object-cover rounded-full"
        priority
      />
      {!compact && <span>VYRON</span>}
    </Link>
  );
}
