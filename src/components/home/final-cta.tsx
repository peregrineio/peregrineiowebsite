'use client';

import Link from 'next/link';
import { ArrowRight, Mail, CheckCircle2 } from 'lucide-react';
import { trackCTAClicked } from '@/lib/analytics';

export function FinalCTA() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      {/* Gold to Black Gradient Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, #F59E0B 0%, #1a1a1a 100%)',
        }}
      />

      {/* Subtle accent elements */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-80 h-80 rounded-full opacity-10 bg-white -z-10" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full opacity-10 bg-white -z-10" />

      {/* Content */}
      <div className="container">
        <div className="max-w-4xl mx-auto text-center space-y-10 animate-in fade-in duration-1000">
          {/* Headline */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Let&apos;s Build Your Platform
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            Stop choosing between limited tools and expensive agencies. Own your complete platform in 8-12 weeks.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8 pt-4">
            <div className="flex items-center gap-2 text-white/80 text-sm md:text-base">
              <CheckCircle2 className="h-5 w-5 text-white flex-shrink-0" />
              <span>No long-term contracts</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm md:text-base">
              <CheckCircle2 className="h-5 w-5 text-white flex-shrink-0" />
              <span>Money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm md:text-base">
              <CheckCircle2 className="h-5 w-5 text-white flex-shrink-0" />
              <span>You own everything</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-12">
            <Link
              href="/start"
              onClick={() => trackCTAClicked('Get Started', 'final_cta', '/start')}
            >
              <div className="relative inline-block group">
                <div className="absolute -inset-2 bg-white rounded-lg opacity-0 group-hover:opacity-30 blur-lg transition duration-300 group-hover:blur-xl" />
                <button className="relative px-10 py-4 bg-white hover:bg-white text-[#F59E0B] font-bold rounded-lg text-lg shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all duration-300 group-hover:scale-110 inline-flex items-center gap-3">
                  Get Started
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </Link>

            {/* Email Alternative */}
            <div className="text-white/70 text-sm md:text-base">
              or{' '}
              <a
                href="mailto:contact@peregrineio.com"
                className="inline-flex items-center gap-1 text-white hover:text-white/95 font-semibold underline decoration-white/50 hover:decoration-white transition-all duration-300 group"
              >
                <Mail className="h-4 w-4 transition-transform group-hover:scale-110" />
                contact us
              </a>
            </div>
          </div>

          {/* Bottom confidence statement */}
          <p className="text-sm text-white/60 pt-8 border-t border-white/10">
            Trusted by growing businesses across professional services, healthcare, construction, and more.
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-in {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
