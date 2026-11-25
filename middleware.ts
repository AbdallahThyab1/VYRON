import { type NextRequest } from 'next/server';
import { proxy as proxyFn } from './proxy';

export async function middleware(request: NextRequest) {
  return await proxyFn(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
