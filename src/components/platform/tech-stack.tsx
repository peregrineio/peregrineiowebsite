'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, ExternalLink, Check, Monitor, Server, Cloud, Code, Database, CreditCard, Shield, Zap, Globe, HardDrive } from 'lucide-react';

interface Technology {
  name: string;
  icon: React.ReactNode;
  bgColor: string;
  borderColor: string;
  iconColor: string;
}

interface TechStack {
  category: string;
  icon: React.ReactNode;
  technologies: Technology[];
  benefits: string[];
}


const stacks: TechStack[] = [
  {
    category: 'Frontend',
    icon: <Monitor className="w-6 h-6" />,
    technologies: [
      { name: 'Modern JavaScript Framework', icon: <Code className="w-4 h-4" />, bgColor: 'bg-blue-50', borderColor: 'border-blue-200', iconColor: 'text-blue-700' },
      { name: 'Type-Safe Development', icon: <Shield className="w-4 h-4" />, bgColor: 'bg-blue-100', borderColor: 'border-blue-300', iconColor: 'text-blue-800' },
      { name: 'Responsive Design System', icon: <Zap className="w-4 h-4" />, bgColor: 'bg-blue-50', borderColor: 'border-blue-200', iconColor: 'text-blue-700' },
      { name: 'Fast Interactive UI', icon: <Globe className="w-4 h-4" />, bgColor: 'bg-blue-100', borderColor: 'border-blue-300', iconColor: 'text-blue-800' },
    ],
    benefits: [
      'Server-side rendering for SEO',
      'Optimized performance & UX',
      'Type safety & maintainability',
      'Accessible, responsive design',
    ],
  },
  {
    category: 'Backend',
    icon: <Server className="w-6 h-6" />,
    technologies: [
      { name: 'Cloud Database Platform', icon: <Database className="w-4 h-4" />, bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200', iconColor: 'text-emerald-700' },
      { name: 'Relational Database (SQL)', icon: <Database className="w-4 h-4" />, bgColor: 'bg-emerald-100', borderColor: 'border-emerald-300', iconColor: 'text-emerald-800' },
      { name: 'Payment Processing API', icon: <CreditCard className="w-4 h-4" />, bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200', iconColor: 'text-emerald-700' },
      { name: 'Real-Time Updates', icon: <Zap className="w-4 h-4" />, bgColor: 'bg-emerald-100', borderColor: 'border-emerald-300', iconColor: 'text-emerald-800' },
    ],
    benefits: [
      'Real-time data synchronization',
      'Secure authentication & authorization',
      'Reliable & scalable transactions',
      'High-performance infrastructure',
    ],
  },
  {
    category: 'Infrastructure',
    icon: <Cloud className="w-6 h-6" />,
    technologies: [
      { name: 'Global Edge Network', icon: <Globe className="w-4 h-4" />, bgColor: 'bg-purple-50', borderColor: 'border-purple-200', iconColor: 'text-purple-700' },
      { name: 'Content Delivery Network', icon: <Cloud className="w-4 h-4" />, bgColor: 'bg-purple-100', borderColor: 'border-purple-300', iconColor: 'text-purple-800' },
      { name: 'Enterprise Security', icon: <Shield className="w-4 h-4" />, bgColor: 'bg-purple-50', borderColor: 'border-purple-200', iconColor: 'text-purple-700' },
      { name: 'Scalable Cloud Storage', icon: <HardDrive className="w-4 h-4" />, bgColor: 'bg-purple-100', borderColor: 'border-purple-300', iconColor: 'text-purple-800' },
    ],
    benefits: [
      'Worldwide low-latency performance',
      'Automatic horizontal scaling',
      'Industry-standard encryption',
      'Automated backup & recovery',
    ],
  },
];

export function TechStack() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built on Modern Technology
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We use industry-leading tools and frameworks to ensure your platform is fast, secure,
            and built to scale.
          </p>
        </div>

        {/* Tech Stack Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stacks.map((stack, index) => (
            <Card
              key={index}
              className="group p-8 flex flex-col border border-gray-200 border-l-4 border-l-[#F59E0B] bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Category with Icon */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="text-[#F59E0B]">{stack.icon}</div>
                </div>
                <h3 className="text-2xl font-semibold text-foreground">{stack.category}</h3>
              </div>

              {/* Technologies with Logos */}
              <div className="mb-8">
                <h4 className="text-xs font-semibold text-foreground/60 uppercase tracking-widest mb-4">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-3">
                  {stack.technologies.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className={`${tech.bgColor} border ${tech.borderColor} flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-transform duration-200 cursor-default group/tech text-gray-800`}
                      title={tech.name}
                    >
                      <div className={`w-4 h-4 flex items-center justify-center group-hover/tech:scale-125 transition-transform ${tech.iconColor}`}>
                        {tech.icon}
                      </div>
                      <span className="text-xs truncate font-medium">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="flex-grow">
                <h4 className="text-xs font-semibold text-foreground/60 uppercase tracking-widest mb-4">
                  Why We Use It
                </h4>
                <ul className="space-y-3">
                  {stack.benefits.map((benefit, benefitIndex) => (
                    <li
                      key={benefitIndex}
                      className="flex items-start gap-3 text-sm text-muted-foreground group/item hover:text-foreground transition-colors"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#F59E0B]/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-[#F59E0B]/20 transition-colors">
                        <Check className="w-3 h-3 text-[#F59E0B]" />
                      </div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>

        {/* Why This Stack Section */}
        <div className="max-w-3xl mx-auto mb-16 p-8 border border-gray-200 border-l-4 border-l-[#F59E0B] rounded-lg bg-white">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Why This Stack?</h3>
          <div className="space-y-4 text-muted-foreground mb-6">
            <p>
              We've carefully selected each technology to ensure your platform delivers on
              reliability, performance, and security. Every tool in our stack is:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Industry-standard and widely trusted',
              'Built for scale and reliability',
              'Actively maintained and updated',
              'Cost-effective without compromising quality',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 group/benefit hover:translate-x-1 transition-transform">
                <div className="w-6 h-6 rounded-full bg-[#F59E0B]/10 flex items-center justify-center flex-shrink-0 group-hover/benefit:bg-[#F59E0B]/20 transition-colors">
                  <Check className="w-4 h-4 text-[#F59E0B]" />
                </div>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="bg-[#F59E0B] hover:bg-[#D97706] text-black font-semibold px-8"
          >
            <Link href="/work" className="inline-flex items-center gap-2">
              View Case Study
              <ExternalLink className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B]/10 font-semibold px-8"
          >
            <Link href="/start" className="inline-flex items-center gap-2">
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
