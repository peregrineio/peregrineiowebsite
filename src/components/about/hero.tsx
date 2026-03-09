'use client';

export function AboutHero() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden pt-16">
      {/* Radial Gradient Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Dot Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, hsl(var(--primary) / 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content Container */}
      <div className="container relative z-10 py-16 md:py-0">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in duration-1000">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            We Build Software That Works for{' '}
            <span className="text-primary">Small Businesses</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto animate-in fade-in duration-1000 delay-200">
            Founded by developers who believe custom software shouldn&apos;t require venture funding.
            We&apos;re making enterprise-quality platforms accessible to businesses that traditionally couldn&apos;t afford them.
          </p>

          {/* Value Props */}
          <div className="pt-8 animate-in fade-in duration-1000 delay-400">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold text-lg">4-12</span>
                <span className="text-muted-foreground">Week Delivery</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-border" />
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold text-lg">100%</span>
                <span className="text-muted-foreground">Code Ownership</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-border" />
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold text-lg">$500</span>
                <span className="text-muted-foreground">Monthly Starting</span>
              </div>
            </div>
          </div>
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
          animation: fadeIn 1s ease-out forwards;
          opacity: 0;
        }

        .delay-200 {
          animation-delay: 200ms;
        }

        .delay-400 {
          animation-delay: 400ms;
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
