'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { trackCTAClicked } from '@/lib/analytics';

export function MarketingHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      container.style.setProperty('--mouse-x', `${x}%`);
      container.style.setProperty('--mouse-y', `${y}%`);
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToResults = () => {
    const resultsSection = document.getElementById('results-section');
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '50%',
      } as React.CSSProperties}
    >
      {/* Blueprint Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245, 158, 11, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Subtle radial glow following mouse */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-700"
        style={{
          background: `radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(245, 158, 11, 0.15), transparent 40%)`,
        }}
      />

      {/* Technical Corner Brackets */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-amber-500/20" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-amber-500/20" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-amber-500/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-amber-500/20" />

      {/* Content */}
      <div className="container relative z-10 py-20 md:py-0">
        <div className="max-w-5xl mx-auto">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8 animate-fadeIn">
            <div className="h-px w-12 bg-amber-500" />
            <span className="font-mono text-sm text-amber-500 tracking-wider uppercase">
              Digital Marketing
            </span>
          </div>

          {/* Main Headline - Massive Display Type */}
          <h1
            className="font-[family-name:var(--font-sora)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6 animate-fadeInUp"
            style={{ animationDelay: '100ms' }}
          >
            Marketing that
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500">
              fills your calendar.
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-12 leading-relaxed animate-fadeInUp"
            style={{ animationDelay: '200ms' }}
          >
            AI-powered Facebook ads and Google Business optimization for HVAC,
            lawn care, and home service businesses. Leads flow directly into
            your CRM—no manual entry.
          </p>

          {/* Hero Stats Row */}
          <div
            className="flex flex-wrap gap-8 md:gap-16 mb-12 animate-fadeInUp"
            style={{ animationDelay: '300ms' }}
          >
            <div>
              <div className="font-mono text-4xl md:text-5xl font-bold text-white mb-1">
                $991K<span className="text-amber-500">+</span>
              </div>
              <div className="text-sm text-neutral-500 uppercase tracking-wider">
                Business value generated
              </div>
            </div>
            <div className="hidden sm:block w-px h-16 bg-neutral-800" />
            <div>
              <div className="font-mono text-4xl md:text-5xl font-bold text-white mb-1">
                $25
              </div>
              <div className="text-sm text-neutral-500 uppercase tracking-wider">
                Average cost per lead
              </div>
            </div>
            <div className="hidden sm:block w-px h-16 bg-neutral-800" />
            <div>
              <div className="font-mono text-4xl md:text-5xl font-bold text-white mb-1">
                0
              </div>
              <div className="text-sm text-neutral-500 uppercase tracking-wider">
                Long-term contracts
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-start gap-4 animate-fadeInUp"
            style={{ animationDelay: '400ms' }}
          >
            {/* Primary CTA */}
            <Link
              href="/start?service=marketing"
              onClick={() => trackCTAClicked('Get Free Marketing Audit', 'marketing_hero', '/start?service=marketing')}
              className="group relative inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold px-8 py-4 text-lg transition-all duration-300 hover:translate-x-1"
            >
              Get Free Marketing Audit
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              {/* Corner accents */}
              <div className="absolute -top-1 -left-1 w-3 h-3 border-l-2 border-t-2 border-amber-300" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-r-2 border-b-2 border-amber-300" />
            </Link>

            {/* Secondary CTA */}
            <button
              onClick={scrollToResults}
              className="group inline-flex items-center gap-3 text-neutral-400 hover:text-white font-medium px-4 py-4 transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-full border border-neutral-700 group-hover:border-amber-500/50 flex items-center justify-center transition-colors duration-300">
                <Play className="w-4 h-4 ml-0.5" />
              </div>
              See our results
            </button>
          </div>

          {/* Trust Line */}
          <div
            className="mt-16 pt-8 border-t border-neutral-800 animate-fadeInUp"
            style={{ animationDelay: '500ms' }}
          >
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-neutral-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                No contracts required
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Weekly performance reports
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Integrates with your CRM
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-neutral-700 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-neutral-500 rounded-full animate-pulse" />
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-fadeIn,
          .animate-fadeInUp {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
