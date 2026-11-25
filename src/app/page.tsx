import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function RootPage() {
  const cookieStore = cookies();
  const savedLocale = cookieStore.get('vyron-locale')?.value;
  const locale = savedLocale === 'ar' ? 'ar' : 'en';
  redirect(`/${locale}`);
}
