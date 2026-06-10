'use client';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CookieConsent } from '@/components/compliance/cookie-consent';
import { useScrollTracking } from '@/hooks/useScrollTracking';

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Track scroll depth for engagement metrics
  useScrollTracking();
  return (
    <>
      {/* Skip to main content link for keyboard navigation - WCAG 2.1 AA */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className="min-h-screen pt-[72px] bg-[#FAF6EE]"
        tabIndex={-1}
        role="main"
        aria-label="Main content"
      >
        {children}
      </main>
      <Footer />
      <CookieConsent />
    </>
  );
}
