import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/animations/SmoothScrollProvider';
import { SiteReadyProvider } from '@/hooks/useSiteReady';
import { Preloader } from '@/components/animations/Preloader';
import { Cursor } from '@/components/ui/Cursor';
import { Navbar } from '@/components/sections/Navbar';
import { ScrollProgress } from '@/components/ui/scroll/ScrollProgress';
import { SectionIndicator } from '@/components/ui/scroll/SectionIndicator';
import { SectionCounter } from '@/components/ui/scroll/SectionCounter';
import { BackToTop } from '@/components/ui/scroll/BackToTop';
import { AmbientGlow } from '@/components/ui/scroll/AmbientGlow';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Cloud Stack — Web Engineering & Motion Studio',
    template: '%s — Cloud Stack',
  },
  description:
    'Cloud Stack designs and builds fast, modern, animated websites and web applications for ambitious businesses.',
  openGraph: {
    title: 'Cloud Stack — We build the web, layer by layer.',
    description:
      'Custom Next.js websites, web applications, UI/UX systems, and 60fps motion engineering.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Cloud Stack',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloud Stack — Web Engineering & Motion Studio',
    description:
      'Fast, modern, animated websites and web applications built to scale.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-bg text-text-primary antialiased selection:bg-spectrum-blue/30 selection:text-white">
        <div className="grain-overlay" aria-hidden="true" />
        <Cursor />
        <SiteReadyProvider>
          <Preloader />
          <SmoothScrollProvider>
          <AmbientGlow />
          <ScrollProgress />
          <SectionIndicator />
          <SectionCounter />
          <BackToTop />
          <Navbar />
          {children}
        </SmoothScrollProvider>
        </SiteReadyProvider>
      </body>
    </html>
  );
}
