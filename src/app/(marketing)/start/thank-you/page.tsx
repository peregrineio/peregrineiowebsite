import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, Clock, Calendar, FileText, Mail, ArrowRight, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Application Received',
  description: 'Thanks for your interest! We\'ll review your submission and be in touch within 24 hours.',
  alternates: {
    canonical: 'https://peregrineio.com/start/thank-you',
  },
  openGraph: {
    title: 'Application Received | Peregrine IO',
    description: 'Thanks for your interest! We\'ll review your submission and be in touch within 24 hours.',
    url: 'https://peregrineio.com/start/thank-you',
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
    title: 'Application Received | Peregrine IO',
    description: 'Thanks for your interest! We\'ll review your submission and be in touch within 24 hours.',
    images: ['/og-image.png'],
  },
};

const NEXT_STEPS = [
  {
    icon: Clock,
    title: 'Within 24 Hours',
    items: [
      "We'll review your responses",
      'Send confirmation email with summary',
      'Prepare preliminary recommendations',
    ],
  },
  {
    icon: Calendar,
    title: 'Within 48 Hours',
    items: [
      'Schedule discovery call (30 minutes)',
      'Discuss your needs in detail',
      'Answer any questions',
    ],
  },
  {
    icon: FileText,
    title: 'After Discovery Call',
    items: [
      'Prepare detailed quote',
      'Create project timeline',
      'Provide next steps',
    ],
  },
];

const HELPFUL_LINKS = [
  {
    title: 'View Our Case Study',
    description: 'See how we helped transform a business',
    href: '/work',
    icon: ArrowRight,
  },
  {
    title: 'Learn Our Process',
    description: 'Understand how we build custom software',
    href: '/process',
    icon: ArrowRight,
  },
  {
    title: 'Back to Home',
    description: 'Return to the homepage',
    href: '/',
    icon: Home,
  },
];

export default function ThankYouPage() {
  return (
    <section className="py-20 md:py-32">
      <div className="container max-w-3xl">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-16">
          {/* Success Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30">
            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground">
            Application Received!
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Thanks for taking the time to tell us about your business. We&apos;re excited to learn more about how we can help.
          </p>
        </div>

        {/* What Happens Next Section */}
        <div className="space-y-8 mb-16">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground text-center">
            What Happens Next
          </h2>

          <div className="grid gap-6 md:gap-8">
            {NEXT_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative flex gap-4 md:gap-6 p-6 rounded-xl border bg-card"
                >
                  {/* Timeline connector */}
                  {index < NEXT_STEPS.length - 1 && (
                    <div className="absolute left-[2.75rem] md:left-[3.25rem] top-[5rem] bottom-[-2rem] w-0.5 bg-border" />
                  )}

                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <ul className="space-y-2">
                      {step.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="flex items-center gap-2 text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Questions Box */}
        <div className="p-6 md:p-8 rounded-xl border bg-muted/30 mb-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Questions in the meantime?
              </h3>
              <p className="text-muted-foreground">
                Reach out to us anytime at{' '}
                <a
                  href="mailto:contact@peregrineio.com"
                  className="text-primary hover:underline font-medium"
                >
                  contact@peregrineio.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Helpful Links Section */}
        <div className="space-y-6">
          <h2 className="text-lg font-medium text-muted-foreground text-center">
            While you wait, you might find these helpful:
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            {HELPFUL_LINKS.map((link, index) => {
              const Icon = link.icon;
              return (
                <Link
                  key={index}
                  href={link.href}
                  className="group flex flex-col p-5 rounded-xl border bg-card hover:border-primary/50 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {link.title}
                    </span>
                    <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {link.description}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Back to Home Button (Mobile-friendly) */}
        <div className="mt-12 text-center sm:hidden">
          <Button asChild size="lg" variant="outline" className="w-full">
            <Link href="/" className="gap-2">
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
