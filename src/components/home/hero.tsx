'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BarChart3, Lock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackCTAClicked } from '@/lib/analytics';

interface Particle {
  id: number;
  left: number;
  top: number;
  opacity: number;
  glowOpacity: number;
  duration: number;
  delay: number;
}

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles only on client side
    const generatedParticles = [...Array(15)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.4 + 0.1,
      glowOpacity: Math.random() * 0.6 + 0.2,
      duration: Math.random() * 4 + 6,
      delay: Math.random() * 2,
    }));
    setParticles(generatedParticles);
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: `
              radial-gradient(circle at 20% 50%, rgba(245, 158, 11, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(76, 29, 149, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 40% 0%, rgba(185, 28, 80, 0.15) 0%, transparent 50%)
            `,
            animation: 'gradientShift 15s ease-in-out infinite',
          }}
        />
      </div>

      {/* Dot Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Floating Particles - Client side only */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                background: `rgba(245, 158, 11, ${particle.opacity})`,
                boxShadow: `0 0 ${particle.glowOpacity * 15 + 8}px rgba(245, 158, 11, ${particle.glowOpacity})`,
                animation: `float ${particle.duration}s ease-in-out infinite`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Content Container */}
      <div className="container relative z-10 py-20 md:py-0">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Headline with Animated Gradient */}
          <div className="space-y-2 animate-in fade-in duration-1000">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-foreground">
              Complete Business Platform.
            </h1>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-transparent bg-clip-text"
              style={{
                backgroundImage: 'linear-gradient(135deg, #F59E0B, #D97706, #4C1D95, #F59E0B)',
                backgroundSize: '300% 300%',
                animation: 'gradientAnimation 8s ease infinite',
              }}
            >
              Monthly Subscription.
            </h2>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-foreground">
              You Own Everything.
            </h2>
          </div>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto animate-in fade-in duration-1000 delay-200">
            CRM + Customer Portal + Website. Built for your business in 4-12 weeks, not 6 months.
          </p>

          {/* Feature Cards */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto animate-in fade-in duration-1000 delay-300">
            {[
              { title: 'CRM Dashboard', icon: <BarChart3 className="w-10 h-10 text-[#F59E0B]" strokeWidth={2} /> },
              { title: 'Customer Portal', icon: <Lock className="w-10 h-10 text-[#F59E0B]" strokeWidth={2} /> },
              { title: 'Marketing Website', icon: <Globe className="w-10 h-10 text-[#F59E0B]" strokeWidth={2} /> },
            ].map((card, idx) => (
              <div
                key={card.title}
                className="group relative p-4 rounded-lg border border-[#F59E0B]/20 bg-background/40 backdrop-blur-sm hover:border-[#F59E0B]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#F59E0B]/20"
                style={{
                  animation: `slideUp 0.8s ease-out ${0.4 + idx * 0.15}s both`,
                }}
              >
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#F59E0B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 space-y-2">
                  <div className="flex justify-center">{card.icon}</div>
                  <p className="text-sm font-semibold text-foreground">{card.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button with Glow */}
          <div className="pt-8 animate-in fade-in duration-1000 delay-400">
            <div className="relative inline-block group">
              {/* Glow Background */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-lg opacity-0 group-hover:opacity-100 blur transition duration-500 group-hover:blur-md" />

              {/* Button */}
              <Button
                asChild
                size="lg"
                className="relative bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#A01D47] hover:to-[#C72460] text-white px-10 py-7 text-lg font-semibold shadow-2xl hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] transition-all duration-300 group-hover:scale-105 border-0"
              >
                <Link
                  href="/start"
                  onClick={() => trackCTAClicked('Start Your Project', 'hero', '/start')}
                >
                  <span className="inline-block" style={{ animation: 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}>
                    ✨
                  </span>
                  {' '}Start Your Project
                </Link>
              </Button>
            </div>
          </div>

          {/* Value Props */}
          <div className="pt-8 animate-in fade-in duration-1000 delay-500">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <span className="text-[#F59E0B] font-bold text-lg">✓</span>
                <span className="text-muted-foreground">Setup from $2,000</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-border" />
              <div className="flex items-center gap-2">
                <span className="text-[#F59E0B] font-bold text-lg">✓</span>
                <span className="text-muted-foreground">Monthly from $500</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-border" />
              <div className="flex items-center gap-2">
                <span className="text-[#F59E0B] font-bold text-lg">✓</span>
                <span className="text-muted-foreground">You Own 100% of Code</span>
              </div>
            </div>
          </div>

          {/* Social Proof */}
          <div className="pt-4 animate-in fade-in duration-1000 delay-600">
            <p className="text-sm md:text-base text-muted-foreground font-medium">
              🚀 Trusted by growing businesses
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes gradientAnimation {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes gradientShift {
          0% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(30px, -30px) scale(1.1);
          }
          100% {
            transform: translate(0, 0) scale(1);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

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

        .delay-300 {
          animation-delay: 300ms;
        }

        .delay-400 {
          animation-delay: 400ms;
        }

        .delay-500 {
          animation-delay: 500ms;
        }

        .delay-600 {
          animation-delay: 600ms;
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
