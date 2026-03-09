import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Start Your Project',
  description: 'Tell us about your business needs. Get a custom quote within 48 hours. No obligation, no pressure.',
  alternates: {
    canonical: 'https://peregrineio.com/start',
  },
  openGraph: {
    title: 'Start Your Project | Peregrine IO',
    description: 'Tell us about your business needs. Get a custom quote within 48 hours. No obligation, no pressure.',
    url: 'https://peregrineio.com/start',
    siteName: 'Peregrine IO',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Peregrine IO',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Start Your Project | Peregrine IO',
    description: 'Tell us about your business needs. Get a custom quote within 48 hours. No obligation, no pressure.',
    images: ['/og-image.png'],
  },
};

export default function StartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
