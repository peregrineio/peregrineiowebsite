'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Database, Users, Globe, Check, ArrowRight, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface PlatformCard {
  title: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  accentColor: 'maroon' | 'purple' | 'cyan';
}

const platformCards: PlatformCard[] = [
  {
    title: 'Operations CRM',
    icon: <Database className="h-8 w-8 text-primary group-hover:text-[#F59E0B] group-hover:scale-110 transition-all duration-300" />,
    description:
      'Centralize your business operations with a powerful CRM designed for service-based companies.',
    features: [
      'Customer management',
      'Scheduling & calendar',
      'Invoicing & payments',
      'Project tracking',
      'Team collaboration',
      'Reporting & analytics',
    ],
    accentColor: 'maroon',
  },
  {
    title: 'Customer Portal',
    icon: <Users className="h-8 w-8 text-primary group-hover:text-[#FBBF24] group-hover:scale-110 transition-all duration-300" />,
    description:
      'Empower your customers with self-service capabilities and 24/7 access to their information.',
    features: [
      'Self-service booking',
      'Payment processing',
      'Loyalty programs',
      'Service tracking',
      'Document access',
      'Communication tools',
    ],
    accentColor: 'purple',
  },
  {
    title: 'Marketing Website',
    icon: <Globe className="h-8 w-8 text-primary group-hover:text-[#0EA5E9] group-hover:scale-110 transition-all duration-300" />,
    description:
      'Showcase your services with a professional, conversion-focused website built for results.',
    features: [
      'SEO optimized',
      'Mobile-first design',
      'Service showcases',
      'Testimonials display',
      'Contact forms',
      'Blog integration',
    ],
    accentColor: 'cyan',
  },
];

export function TrioPlatform() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-24 md:py-32 relative">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, rgba(245, 158, 11, 0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 animate-in fade-in duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B]">
              The Complete Platform Package
            </span>
          </h2>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-16 bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] rounded-full" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three integrated systems working together to run your entire business—all in one place.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {platformCards.map((card, index) => {
            const accentClasses = {
              maroon: {
                border: 'border-l-[3px] border-l-[#F59E0B]',
                gradient: 'group-hover:bg-gradient-to-br group-hover:from-[#F59E0B]/[0.03] group-hover:to-transparent',
                glow: 'group-hover:shadow-[0_0_24px_rgba(245,158,11,0.4)]',
              },
              purple: {
                border: 'border-l-[3px] border-l-[#FBBF24]',
                gradient: 'group-hover:bg-gradient-to-br group-hover:from-[#FBBF24]/[0.03] group-hover:to-transparent',
                glow: 'group-hover:shadow-[0_0_24px_rgba(124,58,237,0.4)]',
              },
              cyan: {
                border: 'border-l-[3px] border-l-[#0EA5E9]',
                gradient: 'group-hover:bg-gradient-to-br group-hover:from-[#0EA5E9]/[0.03] group-hover:to-transparent',
                glow: 'group-hover:shadow-[0_0_24px_rgba(14,165,233,0.4)]',
              },
            };

            const accent = accentClasses[card.accentColor];

            return (
              <div
                key={index}
                className="animate-in fade-in duration-700"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both',
                }}
              >
                <Card
                  className={`group overflow-hidden transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-[8px] hover:scale-[1.02] cursor-default flex flex-col ${accent.border} ${accent.gradient} ${accent.glow}`}
                >
                <div className="p-8 flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-6">{card.icon}</div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-8 leading-relaxed flex-grow">
                    {card.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {card.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center gap-3 text-sm text-muted-foreground"
                      >
                        <Check className="h-4 w-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center animate-in fade-in duration-1000 delay-500">
          <Link href="/platform">
            <div className="relative inline-block group">
              {/* Glow Background */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-lg opacity-0 group-hover:opacity-100 blur transition duration-500 group-hover:blur-lg" />

              {/* Button */}
              <button className="relative bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#A01D47] hover:to-[#C72460] text-white font-semibold py-4 px-8 rounded-lg text-lg shadow-lg hover:shadow-[0_0_24px_rgba(245,158,11,0.4)] transition-all duration-300 group-hover:scale-105 flex items-center gap-3 border-0">
                <Sparkles className="h-5 w-5" />
                See How It All Works Together
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </Link>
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

        .delay-500 {
          animation-delay: 500ms;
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
