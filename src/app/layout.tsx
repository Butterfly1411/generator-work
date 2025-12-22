import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/index.css';
import '@/styles/tailwind.css';
import ErrorBoundary from '@/components/ErrorBoundary';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#3b82f6',
};

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || 'Landing Page Generator',
  description: 'Create stunning landing pages with AI-powered tools',
  keywords: 'landing page, website builder, AI, web design',
  authors: [{ name: 'Landing Page Generator Team' }],
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    title: 'Landing Page Generator',
    description: 'Create stunning landing pages with AI-powered tools',
    siteName: 'Landing Page Generator',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Landing Page Generator',
    description: 'Create stunning landing pages with AI-powered tools',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Flandingpa5192back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.12" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></body>
    </html>
  );
}