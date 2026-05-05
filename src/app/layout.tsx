import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Orbitron } from 'next/font/google';
import '../styles/tailwind.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Inspireit IT Solutions — Managed IT for Growing Businesses',
  description: 'Inspireit IT Solutions delivers enterprise-grade managed IT, cybersecurity, and cloud solutions for SMBs — cutting infrastructure costs by up to 60%.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
  openGraph: {
    title: 'Inspireit IT Solutions — Managed IT for SMBs',
    description: 'Cut IT costs by 60% with enterprise-grade managed IT, cloud, and cybersecurity.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

import BackToTop from '@/components/BackToTop';
import AssessmentTool from '@/app/components/AssessmentTool';

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${orbitron.variable}`}>
      <body className={plusJakartaSans.className}>
        {children}
        <BackToTop />
        <AssessmentTool />
      </body>
    </html>
  );
}