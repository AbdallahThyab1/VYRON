import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default async function RootPage() {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get('vyron-locale')?.value;
  const locale = savedLocale === 'ar' ? 'ar' : 'en';
  redirect(`/${locale}`);
}
