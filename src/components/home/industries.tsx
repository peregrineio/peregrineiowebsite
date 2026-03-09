'use client';

import {
  Home,
  Stethoscope,
  Briefcase,
  Hammer,
  Factory,
  Wrench,
  Zap,
  Cog,
} from 'lucide-react';

interface IndustryBadge {
  title: string;
  icon: React.ReactNode;
}

const industries: IndustryBadge[] = [
  {
    title: 'Home Services',
    icon: <Home className="w-12 h-12 text-[#F59E0B]" />,
  },
  {
    title: 'Healthcare',
    icon: <Stethoscope className="w-12 h-12 text-[#F59E0B]" />,
  },
  {
    title: 'Professional Services',
    icon: <Briefcase className="w-12 h-12 text-[#F59E0B]" />,
  },
  {
    title: 'Construction',
    icon: <Hammer className="w-12 h-12 text-[#F59E0B]" />,
  },
  {
    title: 'Manufacturing',
    icon: <Factory className="w-12 h-12 text-[#F59E0B]" />,
  },
  {
    title: 'Field Services',
    icon: <Wrench className="w-12 h-12 text-[#F59E0B]" />,
  },
  {
    title: 'Maintenance & Repair',
    icon: <Zap className="w-12 h-12 text-[#F59E0B]" />,
  },
  {
    title: 'Custom Solutions',
    icon: <Cog className="w-12 h-12 text-[#F59E0B]" />,
  },
];

export function Industries() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Built for Service-Based Businesses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by companies across all industries. Confident, proven solutions for your unique workflow.
          </p>
        </div>

        {/* Industry Icon Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-16 animate-in fade-in duration-700 delay-200">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-5 animate-in fade-in duration-500"
              style={{
                animationDelay: `${index * 75}ms`,
                animationFillMode: 'both',
              }}
            >
              {/* Circular Icon Badge */}
              <div className="w-28 h-28 rounded-full bg-white shadow-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:scale-105 cursor-pointer group">
                <div className="group-hover:scale-125 transition-transform duration-300">
                  {industry.icon}
                </div>
              </div>

              {/* Industry Name */}
              <span className="text-center font-medium text-gray-900 text-sm group-hover:text-[#F59E0B] transition-colors duration-300">
                {industry.title}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Text */}
        <div className="text-center animate-in fade-in duration-700 delay-300">
          <p className="text-muted-foreground">
            Don&apos;t see your industry listed?{' '}
            <span className="font-semibold text-[#F59E0B] cursor-pointer hover:underline transition-colors">
              We build custom solutions
            </span>{' '}
            for any service-based business.
          </p>
        </div>
      </div>

      {/* CSS Animations for accessibility */}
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
          animation: fadeIn 0.7s ease-out forwards;
          opacity: 0;
        }

        .delay-200 {
          animation-delay: 200ms;
        }

        .delay-300 {
          animation-delay: 300ms;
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
