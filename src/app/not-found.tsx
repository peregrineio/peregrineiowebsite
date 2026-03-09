import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BackButton } from '@/components/ui/back-button';
import { FileQuestion, Home, ArrowRight } from 'lucide-react';

const popularPages = [
  { name: 'Platform Overview', href: '/platform', description: 'See what we build' },
  { name: 'Pricing', href: '/pricing', description: 'Transparent pricing' },
  { name: 'Our Process', href: '/process', description: 'How we work' },
  { name: 'Case Study', href: '/work', description: 'Real results' },
  { name: 'Start Your Project', href: '/start', description: 'Get started' },
];

export const metadata = {
  title: '404 - Page Not Found | Peregrine IO',
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-2xl">
        {/* 404 Icon */}
        <div className="mx-auto w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <FileQuestion className="w-10 h-10 text-muted-foreground" />
        </div>

        {/* 404 Number */}
        <p className="text-6xl font-bold text-primary mb-4">404</p>

        {/* Heading */}
        <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>

        {/* Message */}
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
          It might have been moved or doesn&apos;t exist.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
          </Button>
          <BackButton variant="outline" size="lg" fallbackHref="/">
            Go Back
          </BackButton>
        </div>

        {/* Popular Pages */}
        <div className="text-left">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Popular Pages
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {popularPages.map((page) => (
              <Card key={page.href} className="hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <Link href={page.href} className="flex items-center justify-between group">
                    <div>
                      <p className="font-medium group-hover:text-primary transition-colors">
                        {page.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {page.description}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Help text */}
        <p className="text-sm text-muted-foreground mt-8">
          Can&apos;t find what you&apos;re looking for?{' '}
          <a href="mailto:contact@peregrineio.com" className="text-primary hover:underline">
            Contact us
          </a>
        </p>
      </div>
    </div>
  );
}
