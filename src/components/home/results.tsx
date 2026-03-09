'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, DollarSign, PhoneOff, Zap, Users, CheckCircle2, Star, Database, Lock, Globe, TrendingUp, Quote } from 'lucide-react';
import { Card } from '@/components/ui/card';
import CountUp from 'react-countup';

interface StatCard {
  value: string;
  label: string;
  highlight?: boolean;
  icon: React.ReactNode;
  endValue: number;
  suffix: string;
  prefix: string;
}

interface ContentSection {
  title: string;
  items: string[];
}

const stats: StatCard[] = [
  { value: '$991,000/year', label: 'Business Value Generated', highlight: true, icon: <DollarSign className="h-6 w-6 text-[#F59E0B]" />, endValue: 991000, prefix: '$', suffix: '/year' },
  { value: '60-70%', label: 'Reduction in Phone Calls', icon: <PhoneOff className="h-6 w-6 text-[#F59E0B]" />, endValue: 65, prefix: '', suffix: '%' },
  { value: '3-5x', label: 'Faster Payment Collection', icon: <Zap className="h-6 w-6 text-[#F59E0B]" />, endValue: 4, prefix: '', suffix: 'x' },
  { value: '20-30%', label: 'Increase in Retention', icon: <Users className="h-6 w-6 text-[#F59E0B]" />, endValue: 25, prefix: '', suffix: '%' },
];

const whatWeBuilt: ContentSection = {
  title: 'What We Built',
  items: [
    'Complete CRM system with customer database, scheduling, and invoicing',
    'Customer portal with self-service booking, payments, and loyalty programs',
    'Marketing website with SEO optimization and service showcases',
  ],
};

const results: ContentSection = {
  title: 'Results',
  items: [
    'Automated customer workflows reducing administrative overhead by 60%',
    'Online booking system eliminating 70% of phone inquiries',
    'Payment automation resulting in 5x faster cash collection',
    'Self-service portal increasing customer satisfaction and retention',
    'Unified platform consolidating 4 different tools into one system',
  ],
};

const timeline = 'Built and deployed in 8 months with zero service interruption';

export function Results() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          // Only observe once
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section className="py-16 md:py-24" ref={sectionRef}>
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B]">
              Real Results, Real Impact
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how we transformed Dirt Free Carpet&apos;s operations with the complete platform package.
          </p>
        </div>

        {/* Featured Case Study Card */}
        <Card className="border-2 border-[#F59E0B] border-t-4 bg-gradient-to-br from-background via-background to-[#F59E0B]/3 overflow-hidden shadow-2xl animate-in fade-in duration-700 delay-200" style={{ borderTopColor: '#F59E0B' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left Content */}
            <div className="p-8 md:p-12 flex flex-col justify-between">
              {/* Company Header */}
              <div>
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
                    Featured Case Study
                  </h3>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                    Dirt Free Carpet
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Complete Trio Platform Package
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-10">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className={`p-6 rounded-lg border-l-4 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-[4px] group cursor-default animate-in fade-in duration-500 ${
                        stat.highlight
                          ? 'border-l-[#F59E0B] bg-gradient-to-br from-[#F59E0B]/8 to-transparent'
                          : 'border-l-[#F59E0B] bg-gradient-to-br from-[#F59E0B]/5 to-transparent'
                      }`}
                      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 bg-[#F59E0B]/15 rounded-lg group-hover:bg-[#F59E0B]/25 transition-all duration-300 group-hover:scale-110">
                          {stat.icon}
                        </div>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                        {inView ? (
                          <>
                            {stat.prefix}
                            <CountUp
                              start={0}
                              end={stat.endValue}
                              duration={2.5}
                              separator={stat.endValue >= 1000 ? ',' : ''}
                              preserveValue
                            />
                            {stat.suffix}
                          </>
                        ) : (
                          stat.value
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-3 pt-4 animate-in fade-in duration-700 delay-400">
                <div className="relative inline-block group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-lg opacity-0 group-hover:opacity-100 blur transition duration-500 group-hover:blur-md" />
                  <Link
                    href="/work"
                    className="relative px-8 py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#A01D47] hover:to-[#C72460] text-white font-semibold rounded-lg transition-all duration-300 group-hover:scale-105 inline-flex items-center gap-2 shadow-lg hover:shadow-[0_0_24px_rgba(245,158,11,0.4)]"
                  >
                    View Full Case Study
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="p-8 md:p-12 bg-muted flex flex-col justify-between">
              {/* What We Built */}
              <div className="mb-8 animate-in fade-in duration-700 delay-300">
                <h4 className="text-lg font-semibold text-foreground mb-4">
                  {whatWeBuilt.title}
                </h4>
                <ul className="space-y-3">
                  {whatWeBuilt.items.map((item, index) => {
                    const icons = [Database, Lock, Globe];
                    const Icon = icons[index];
                    return (
                      <li
                        key={index}
                        className="flex gap-3 text-sm text-muted-foreground leading-relaxed hover:text-foreground transition-colors duration-300 group"
                      >
                        <div className="text-[#F59E0B] font-bold flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Results */}
              <div className="mb-8 animate-in fade-in duration-700 delay-300">
                <h4 className="text-lg font-semibold text-foreground mb-4">
                  {results.title}
                </h4>
                <ul className="space-y-3">
                  {results.items.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm text-muted-foreground leading-relaxed hover:text-foreground transition-colors duration-300 group"
                      style={{ animationDelay: `${300 + index * 50}ms` }}
                    >
                      <div className="text-[#F59E0B] font-bold flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Timeline */}
              <div className="flex items-center gap-3 text-sm text-muted-foreground pt-4 border-t border-[#F59E0B]/20 animate-in fade-in duration-700 delay-500">
                <div className="p-2 bg-[#F59E0B]/15 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-[#F59E0B]" />
                </div>
                <span className="font-medium">{timeline}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Client Testimonial */}
        <div className="mt-16 max-w-3xl mx-auto animate-in fade-in duration-700 delay-500">
          <Card className="border-2 border-[#F59E0B]/30 bg-gradient-to-br from-[#F59E0B]/5 to-transparent p-8 md:p-12 relative overflow-hidden group hover:border-[#F59E0B]/50 transition-all duration-300 hover:shadow-lg">
            {/* Accent line at top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F59E0B] via-[#F59E0B] to-transparent" />

            {/* Quote icon background */}
            <div className="absolute top-4 right-4 opacity-10 text-[#F59E0B]">
              <Quote className="h-20 w-20" />
            </div>

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="text-lg md:text-xl font-semibold text-foreground mb-6 leading-relaxed">
                &ldquo;Peregrine IO&apos;s platform has been transformative for Dirt Free Carpet. The ability to automate our operations while maintaining complete control over our systems has delivered real value. The $991K in annual benefits speaks to the ROI we&apos;ve achieved.&rdquo;
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                {/* Avatar - using initials instead of image */}
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  DC
                </div>
                <div>
                  <p className="font-semibold text-foreground">Client Representative</p>
                  <p className="text-sm text-muted-foreground">Dirt Free Carpet</p>
                </div>
              </div>
            </div>
          </Card>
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

        .delay-400 {
          animation-delay: 400ms;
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
