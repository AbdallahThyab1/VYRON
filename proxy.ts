import { type NextRequest } from 'next/server';
import { updateSession } from '@/utils/supabase/middleware';

/**
 * Next.js 16 Proxy Convention
 * Replaces deprecated middleware.ts convention
 */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

// Backwards-compatible export for environments still resolving middleware entrypoint
export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
