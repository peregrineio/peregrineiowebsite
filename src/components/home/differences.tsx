'use client';

import { Key, Zap, DollarSign, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface DifferenceCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const differenceCards: DifferenceCard[] = [
  {
    title: 'You Own Everything',
    description:
      'Your code, your data, your business. We build solutions you completely control, not licensed SaaS with vendor lock-in.',
    icon: <Key className="h-8 w-8 text-[#F59E0B]" />,
  },
  {
    title: 'Fast Delivery',
    description:
      'Get your platform live in 4-12 weeks, not 6+ months. Our streamlined process means you start seeing results quickly.',
    icon: <Zap className="h-8 w-8 text-[#F59E0B]" />,
  },
  {
    title: 'Transparent Pricing',
    description:
      'No hidden fees or surprise bills. Setup from $2,000, monthly from $500. You know exactly what you\'re paying for.',
    icon: <DollarSign className="h-8 w-8 text-[#F59E0B]" />,
  },
  {
    title: 'Ongoing Partnership',
    description:
      'We don\'t disappear after launch. Continuous support, updates, and optimization to help your business grow.',
    icon: <Heart className="h-8 w-8 text-[#F59E0B]" />,
  },
];

export function Differences() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B]">
              What Sets Us Apart
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re different because we focus on what matters most to growing businesses.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {differenceCards.map((card, index) => (
            <Card
              key={index}
              className="group p-8 border-l-4 border-l-[#F59E0B] bg-gradient-to-br from-[#F59E0B]/2 to-transparent shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-[4px] cursor-default animate-in fade-in duration-500"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
            >
              <div className="flex flex-col h-full">
                {/* Icon */}
                <div className="mb-6 p-3 w-fit bg-[#F59E0B]/10 rounded-lg group-hover:bg-[#F59E0B]/20 group-hover:scale-110 transition-all duration-300">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-3 transition-colors">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed flex-grow">
                  {card.description}
                </p>
              </div>
            </Card>
          ))}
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
