'use client';

export function ProcessHero() {
  const phases = [
    { number: 1, name: 'Discovery', duration: 'Week 1-2' },
    { number: 2, name: 'Development', duration: 'Week 3-10' },
    { number: 3, name: 'Launch', duration: 'Week 11' },
    { number: 4, name: 'Evolution', duration: 'Week 12+' },
  ];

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
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Headline */}
          <div className="text-center space-y-6 animate-in fade-in duration-1000">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Our Proven 4-Phase Process
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              A streamlined approach to building your Trio Platform in 8-12 weeks. Transparent,
              collaborative, and results-driven.
            </p>
          </div>

          {/* Timeline Visual */}
          <div className="relative animate-in fade-in duration-1000 delay-200">
            {/* Mobile: Vertical Timeline */}
            <div className="md:hidden space-y-6">
              {phases.map((phase, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-lg">
                      {phase.number}
                    </div>
                    {index < phases.length - 1 && (
                      <div className="w-1 h-16 bg-gradient-to-b from-primary to-primary/50 my-2" />
                    )}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-semibold text-foreground">{phase.name}</h3>
                    <p className="text-sm text-primary">{phase.duration}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: Horizontal Timeline */}
            <div className="hidden md:flex items-center justify-between gap-4">
              {phases.map((phase, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  {/* Phase Badge */}
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shadow-lg mb-4">
                    {phase.number}
                  </div>

                  {/* Phase Info */}
                  <h3 className="font-semibold text-foreground text-center mb-1">
                    {phase.name}
                  </h3>
                  <p className="text-sm text-primary font-semibold text-center">{phase.duration}</p>

                  {/* Connector Line */}
                  {index < phases.length - 1 && (
                    <div className="absolute w-full h-1 bg-gradient-to-r from-primary to-primary/50 top-8 -z-10"
                      style={{
                        left: `calc(${(index + 1) * 25}% - 2rem)`,
                        width: `calc(25% - 1rem)`,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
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
      `}</style>
    </section>
  );
}
