'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { ErrorEvents } from '@/lib/analytics';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to analytics
    ErrorEvents.exception(
      error.message || 'Unknown error occurred',
      error.stack
    );

    // Log to console for debugging
    console.error('Page error:', error);

    // TODO: Add external error tracking service integration (e.g., Sentry)
    // Example: Sentry.captureException(error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Error Icon */}
        <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-destructive" />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>

        {/* Message */}
        <p className="text-muted-foreground mb-8">
          We apologize for the inconvenience. An unexpected error occurred.
          Please try again or return to the homepage.
        </p>

        {/* Error digest for debugging (production: hidden, development: visible) */}
        {error.digest && (
          <p className="text-xs text-muted-foreground mb-6">
            Error ID: {error.digest}
          </p>
        )}

        {/* Development-only: Show error message */}
        {process.env.NODE_ENV === 'development' && error.message && (
          <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4 mb-6">
            <p className="text-sm text-foreground font-mono break-words">
              {error.message}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={reset} variant="default">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
          <Button asChild variant="outline">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
          </Button>
        </div>

        {/* Help text */}
        <p className="text-sm text-muted-foreground mt-8">
          If the problem persists, please contact us at{' '}
          <a href="mailto:contact@peregrineio.com" className="text-primary hover:underline">
            contact@peregrineio.com
          </a>
        </p>
      </div>
    </div>
  );
}
