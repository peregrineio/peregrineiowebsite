'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { ErrorEvents } from '@/lib/analytics';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    ErrorEvents.exception(error.message || 'Unknown error occurred', error.stack);
    console.error('Page error:', error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-[#FAF6EE]">
      <div className="text-center max-w-md">
        <div className="mx-auto w-16 h-16 bg-[#F4EFE0] border border-[#D8D2C2] rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-[#B91C1C]" aria-hidden="true" />
        </div>

        <p className="text-eyebrow text-[#C2410C] mb-4">§ ERROR · UNEXPECTED</p>

        <h1 className="text-display-l text-[#1A1B1E]">Something went wrong.</h1>

        <p className="mt-6 text-body-l text-[#4A4B4F]">
          We apologize for the inconvenience. An unexpected error occurred. Please try again or
          return to the homepage.
        </p>

        {error.digest && (
          <p className="text-spec-s text-[#6B6C70] mt-4">
            ERROR ID:{' '}
            <span className="num-mono text-[#1A1B1E]">{error.digest}</span>
          </p>
        )}

        {process.env.NODE_ENV === 'development' && error.message && (
          <div className="mt-6 bg-[#F4EFE0] border border-[#D8D2C2] border-l-4 border-l-[#B91C1C] rounded-md p-4 text-left">
            <p className="text-spec text-[#1A1B1E] break-words">{error.message}</p>
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#1A1B1E] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#1A1B1E]/25 text-[#1A1B1E] font-semibold text-sm hover:bg-[#F4EFE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            <Home className="w-4 h-4 mr-2" aria-hidden="true" />
            Go home
          </Link>
        </div>

        <p className="mt-10 text-spec-s text-[#6B6C70]">
          IF THE PROBLEM PERSISTS, EMAIL{' '}
          <a
            href="mailto:admin@peregrineio.com"
            className="text-[#06B6D4] hover:text-[#0891B2] underline underline-offset-2 min-h-0 min-w-0"
          >
            ADMIN@PEREGRINEIO.COM
          </a>
        </p>
      </div>
    </div>
  );
}
