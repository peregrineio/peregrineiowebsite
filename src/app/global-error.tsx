'use client';

import { useEffect } from 'react';
import { AlertOctagon, RefreshCw } from 'lucide-react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    // Log the critical error
    console.error('Critical error in root layout:', error);

    // TODO: Send to error tracking service
    // Example: Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          backgroundColor: '#fafafa'
        }}>
          <div style={{ textAlign: 'center', maxWidth: '28rem' }}>
            {/* Critical Error Icon */}
            <div style={{
              margin: '0 auto 1.5rem',
              width: '5rem',
              height: '5rem',
              backgroundColor: '#fee2e2',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertOctagon style={{ width: '2.5rem', height: '2.5rem', color: '#dc2626' }} />
            </div>

            {/* Heading */}
            <h1 style={{
              fontSize: '1.875rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              color: '#0a0a0a'
            }}>
              Critical Error
            </h1>

            {/* Message */}
            <p style={{
              color: '#737373',
              marginBottom: '2rem',
              lineHeight: 1.6
            }}>
              Something went seriously wrong. We have been notified and are working to fix it.
            </p>

            {/* Error digest for debugging */}
            {error.digest && (
              <p style={{
                fontSize: '0.75rem',
                color: '#a3a3a3',
                marginBottom: '1.5rem'
              }}>
                Error ID: {error.digest}
              </p>
            )}

            {/* Development-only: Show error details */}
            {process.env.NODE_ENV === 'development' && (
              <div style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '0.5rem',
                padding: '1rem',
                marginBottom: '1.5rem',
                textAlign: 'left'
              }}>
                <p style={{
                  fontSize: '0.875rem',
                  fontFamily: 'monospace',
                  color: '#0a0a0a',
                  wordBreak: 'break-word'
                }}>
                  {error.message || 'Unknown error'}
                </p>
                {error.stack && (
                  <pre style={{
                    fontSize: '0.75rem',
                    color: '#737373',
                    marginTop: '0.5rem',
                    whiteSpace: 'pre-wrap',
                    maxHeight: '8rem',
                    overflow: 'auto'
                  }}>
                    {error.stack}
                  </pre>
                )}
              </div>
            )}

            {/* Try Again Button */}
            <button
              onClick={reset}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                backgroundColor: '#0066FF',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0052CC'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0066FF'}
            >
              <RefreshCw style={{ width: '1rem', height: '1rem' }} />
              Try Again
            </button>

            {/* Contact */}
            <p style={{
              fontSize: '0.875rem',
              color: '#737373',
              marginTop: '2rem'
            }}>
              Need help? Email us at{' '}
              <a
                href="mailto:contact@peregrineio.com"
                style={{ color: '#0066FF', textDecoration: 'none' }}
              >
                contact@peregrineio.com
              </a>
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}
