'use client';

export function PricingHero() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden pt-16">
      {/* Radial Gradient Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.05) 0%, transparent 70%)',
        }}
      />

      {/* Content Container */}
      <div className="container relative z-10 py-16 md:py-0">
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-in fade-in duration-1000">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Transparent, Accessible Pricing
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed animate-in fade-in duration-1000 delay-200">
            No hidden fees. Just honest pricing.
          </p>

          {/* Value Statement */}
          <div className="pt-4 animate-in fade-in duration-1000 delay-400">
            <p className="text-base md:text-lg text-foreground font-semibold">
              Setup from <span className="text-primary">$2,000</span> • Monthly from{' '}
              <span className="text-primary">$500</span> • You Own <span className="text-primary">100%</span> of Code
            </p>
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
