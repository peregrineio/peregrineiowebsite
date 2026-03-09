'use client';

import Link from 'next/link';
import { Layers, CreditCard, Shield, ArrowRight } from 'lucide-react';

export function PlatformHero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden pt-16">
      {/* Dot Grid Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(245, 158, 11, 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Radial Gradient Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(245, 158, 11, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Content Container */}
      <div className="container relative z-10 py-16 md:py-0">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in duration-1000">
          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight text-foreground">
              The Trio Platform Package
            </h1>
            {/* Gold Accent Line */}
            <div className="flex justify-center">
              <div className="h-1 w-20 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full"></div>
            </div>
          </div>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto animate-in fade-in duration-1000 delay-200">
            Everything your business needs: CRM, Customer Portal, and Website. Built together,
            integrated seamlessly.
          </p>

          {/* Value Props with Icons */}
          <div className="pt-8 animate-in fade-in duration-1000 delay-400">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12 mb-12">
              <div className="flex items-center gap-3">
                <Layers className="w-6 h-6 text-[#F59E0B] flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="font-semibold text-foreground">3 Platforms</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-border" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-[#F59E0B] flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="font-semibold text-foreground">1 Subscription</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-border" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#F59E0B] flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="font-semibold text-foreground">100% Ownership</span>
              </div>
            </div>

            {/* CTA Button */}
            <Link href="#platform-details">
              <button className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-black font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[0_0_24px_rgba(245,158,11,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2">
                Explore Full Platform
                <ArrowRight className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Add CSS for animations */}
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
          animation: fadeIn 1s ease-out forwards;
          opacity: 0;
        }

        .delay-200 {
          animation-delay: 200ms;
        }

        .delay-400 {
          animation-delay: 400ms;
        }
      `}</style>
    </section>
  );
}
