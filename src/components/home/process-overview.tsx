'use client';

import { useRef, useEffect, useState } from 'react';
import { Check, Search, Code2, Rocket, TrendingUp } from 'lucide-react';

interface ProcessStep {
  number: number;
  title: string;
  duration: string;
  details: string[];
  icon: React.ReactNode;
}

const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: 'Discovery',
    duration: '2 weeks',
    details: [
      'Business goals & requirements gathering',
      'User flow & wireframe design',
      'Technical architecture planning',
      'Budget & timeline confirmation',
      'Team introduction & kickoff',
    ],
    icon: <Search className="h-6 w-6 text-[#F59E0B]" />,
  },
  {
    number: 2,
    title: 'Development',
    duration: '6-10 weeks',
    details: [
      'CRM system implementation',
      'Customer portal development',
      'Website design & development',
      'Integration testing & QA',
      'Performance optimization',
    ],
    icon: <Code2 className="h-6 w-6 text-[#F59E0B]" />,
  },
  {
    number: 3,
    title: 'Launch',
    duration: '1 week',
    details: [
      'Data migration & setup',
      'Team training & documentation',
      'Go-live preparation',
      'Production deployment',
      'Post-launch support & monitoring',
    ],
    icon: <Rocket className="h-6 w-6 text-[#F59E0B]" />,
  },
  {
    number: 4,
    title: 'Evolution',
    duration: 'Ongoing',
    details: [
      'Continuous monitoring & maintenance',
      'Feature updates & enhancements',
      'Performance analytics & optimization',
      'User feedback implementation',
      'Scaling as you grow',
    ],
    icon: <TrendingUp className="h-6 w-6 text-[#F59E0B]" />,
  },
];

export function ProcessOverview() {
  const [visiblePhases, setVisiblePhases] = useState<number[]>([]);

  return (
    <section className="bg-white">
      {/* Split Screen Container */}
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] min-h-screen">
        {/* Left Side - Sticky Header */}
        <div className="bg-gradient-to-br from-[#F59E0B] to-[#6B0F2C] text-white md:sticky md:top-0 md:h-screen flex flex-col justify-center p-8 md:p-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              How It Works
            </h2>
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-lg">
              A clear, proven process designed to deliver your platform efficiently without surprises.
            </p>
            <div className="inline-block px-6 py-3 border-2 border-white/30 rounded-lg">
              <p className="text-sm font-semibold text-white/90">Total Timeline</p>
              <p className="text-3xl font-bold">8-12 weeks</p>
            </div>
          </div>
        </div>

        {/* Right Side - Scrolling Phases */}
        <div className="md:overflow-y-auto">
          {processSteps.map((step, index) => {
            const isEven = index % 2 === 0;
            const phaseRef = useRef<HTMLDivElement>(null);
            const [isVisible, setIsVisible] = useState(false);

            useEffect(() => {
              const observer = new IntersectionObserver(
                ([entry]) => {
                  if (entry.isIntersecting) {
                    setIsVisible(true);
                  }
                },
                { threshold: 0.2 }
              );

              if (phaseRef.current) {
                observer.observe(phaseRef.current);
              }

              return () => {
                if (phaseRef.current) {
                  observer.unobserve(phaseRef.current);
                }
              };
            }, []);

            return (
              <div
                key={index}
                ref={phaseRef}
                className={`px-8 md:px-12 py-16 md:py-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${
                  isEven ? 'bg-white' : 'bg-[#F59E0B]/2'
                }`}
              >
                {/* Phase Number and Icon */}
                <div className="flex items-center gap-6 mb-6">
                  <div className="text-5xl md:text-6xl font-bold text-[#F59E0B]/20">
                    {String(step.number).padStart(2, '0')}
                  </div>
                  <div className="text-[#F59E0B]">{step.icon}</div>
                </div>

                {/* Phase Title */}
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {step.title}
                </h3>

                {/* Duration Badge */}
                <div className="inline-block mb-8 px-4 py-2 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/20">
                  <p className="text-sm font-semibold text-[#F59E0B]">
                    {step.duration}
                  </p>
                </div>

                {/* Details List */}
                <ul className="space-y-4 max-w-2xl">
                  {step.details.map((detail, detailIndex) => (
                    <li
                      key={detailIndex}
                      className="flex gap-3 text-foreground/80 opacity-0 animate-in fade-in duration-400"
                      style={{
                        animationDelay: isVisible ? `${200 + detailIndex * 75}ms` : '0ms',
                        animationFillMode: 'forwards',
                      }}
                    >
                      <Check className="h-5 w-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Bottom Comparison */}
          <div className="px-8 md:px-12 py-16 md:py-20 bg-white border-t-2 border-[#F59E0B]/10">
            <div className="max-w-2xl">
              <p className="text-lg font-semibold text-foreground mb-4">
                Why our timeline is faster:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <p className="text-foreground">
                    <span className="font-semibold text-[#F59E0B]">Peregrine IO:</span> 8-12 weeks with proven methodology
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-gray-300" />
                  <p className="text-foreground/60">
                    <span className="font-semibold">Traditional Agency:</span> 6-12 months with client meetings
                  </p>
                </div>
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
          animation: fadeIn 0.4s ease-out forwards;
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
