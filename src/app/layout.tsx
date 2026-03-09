import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { generateOrganizationSchema, generateSoftwareApplicationSchema, generateLocalBusinessSchema, generateWebSiteSchema } from "@/lib/structured-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://peregrineio.com"),
  title: {
    default: "Peregrine IO | Custom Business Software Platform",
    template: "%s | Peregrine IO",
  },
  description:
    "Complete business platform with CRM, Customer Portal, and Website. Built for your workflow in 4-12 weeks. You own 100% of the code.",
  keywords: [
    "custom software",
    "CRM development",
    "web platform",
    "small business software",
    "operations management",
    "customer portal",
    "service business software",
    "SaaS development",
    "software solutions",
    "business automation",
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
    title: "Peregrine IO | Custom Business Software Platform",
    description:
      "Complete business platform with CRM, Customer Portal, and Website. Built for your workflow in 4-12 weeks. You own 100% of the code.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Peregrine IO - Custom Business Software Platform",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peregrine IO | Custom Business Software Platform",
    description:
      "Complete business platform with CRM, Customer Portal, and Website. Built for your workflow in 4-12 weeks. You own 100% of the code.",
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
        <meta name="theme-color" content="#003366" />

        {/* Preconnect to external resources for faster font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS prefetch for analytics */}
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${sora.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
