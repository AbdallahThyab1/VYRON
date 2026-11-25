import { TiltCard } from '@/components/ui/TiltCard';
import { type Localized, type Locale } from '@/data/content';
import { type LucideIcon } from 'lucide-react';

export function IconCard({
  item,
  locale,
}: {
  item: {
    title: Localized;
    description: Localized;
    icon: LucideIcon;
  };
  locale: Locale;
}) {
  const Icon = item.icon;
  return (
    <TiltCard className="institution-card">
      <div className="icon-box">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3>{item.title[locale]}</h3>
      <p>{item.description[locale]}</p>
    </TiltCard>
  );
}
