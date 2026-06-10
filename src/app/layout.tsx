import type { Metadata } from "next";
import { Space_Grotesk, Inter_Tight, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { generateOrganizationSchema, generateSoftwareApplicationSchema, generateLocalBusinessSchema, generateWebSiteSchema } from "@/lib/structured-data";

// Field Light — display
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["500", "600", "700"],
});

// Field Light — body
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

// Field Light — labels, stats, annotations
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://peregrineio.com"),
  title: {
    default: "Peregrine IO | Custom Software & Marketing for Service Businesses",
    template: "%s | Peregrine IO",
  },
  description:
    "Custom operations platforms, client portals, and marketing systems for service businesses in Aurora, Colorado and Houston, Texas. No templates. No generic CRMs.",
  keywords: [
    "Aurora Colorado",
    "custom software Aurora",
    "operations platform",
    "client portal",
    "service business software",
    "HVAC software",
    "carpet cleaning software",
    "lawn care software",
    "Houston software development",
    "custom software",
    "CRM development",
  ],
  authors: [{ name: "Peregrine IO" }],
  creator: "Peregrine IO",
  publisher: "Peregrine IO",
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://peregrineio.com",
    siteName: "Peregrine IO",
    title: "Peregrine IO | Custom Software & Marketing for Service Businesses",
    description:
      "Custom operations platforms, client portals, and marketing systems for service businesses in Aurora, Colorado and Houston, Texas. No templates. No generic CRMs.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Peregrine IO — Custom Software & Marketing for Service Businesses",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peregrine IO | Custom Software & Marketing for Service Businesses",
    description:
      "Custom operations platforms, client portals, and marketing systems for service businesses in Aurora, Colorado and Houston, Texas. No templates. No generic CRMs.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://peregrineio.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = generateOrganizationSchema();
  const softwareSchema = generateSoftwareApplicationSchema();
  const localBusinessSchema = generateLocalBusinessSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Structured Data - Organization */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* Structured Data - Software Application */}
        <Script
          id="software-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareSchema),
          }}
        />

        {/* Structured Data - Local Business */}
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        {/* Structured Data - WebSite */}
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        {/* Additional Meta Tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#FAF6EE" />

        {/* Preconnect to external resources for faster font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS prefetch for analytics */}
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${interTight.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
