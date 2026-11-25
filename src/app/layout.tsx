import type { Metadata, Viewport } from 'next';
import { Inter, Cairo } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-cairo',
});

export const viewport: Viewport = {
  themeColor: '#090812',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vyron.tech'),
  title: {
    default: 'VYRON — Driven by Vision. Built with the Process.',
    template: '%s — VYRON',
  },
  description:
    'VYRON is a multi-product technology company driven by vision and built with process — building innovative products, meaningful technological solutions, and a collaborative learning environment.',
  icons: {
    icon: '/vyron-logo-circle-dark.png',
    apple: '/vyron-logo-circle-dark.png',
  },
  openGraph: {
    title: 'VYRON — Driven by Vision. Built with the Process.',
    description:
      'A multi-product technology company building innovative products, meaningful technological solutions, and a collaborative learning environment.',
    images: [{ url: '/vyron-logo-circle-dark.png', width: 512, height: 512, alt: 'VYRON' }],
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'VYRON — Driven by Vision. Built with the Process.',
    description: 'A multi-product technology company driven by vision and built with process.',
    images: ['/vyron-logo-circle-dark.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning className={`${inter.variable} ${cairo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
