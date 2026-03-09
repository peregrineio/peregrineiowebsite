'use client';

import { Check, Calendar, UserPlus, Database, Users, DollarSign, Star, Globe, ChevronsRight } from 'lucide-react';

interface Benefit {
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    title: 'No Duplicate Data',
    description:
      'Single source of truth across all three platforms ensures data consistency.',
  },
  {
    title: 'Unified Customer Experience',
    description:
      'Seamless experience as customers move from booking to portal to payment.',
  },
  {
    title: 'Automated Workflows',
    description:
      'Information flows automatically—no manual data entry or syncing required.',
  },
  {
    title: 'Real-Time Insights',
    description:
      'See everything happening across your business in one integrated dashboard.',
  },
  {
    title: 'Reduced Administrative Work',
    description:
      'Eliminate time spent on data management, allowing teams to focus on growth.',
  },
  {
    title: 'Scalable Architecture',
    description:
      'Built to grow with your business without performance degradation.',
  },
];

const flowSteps = [
  { label: 'Customer books', icon: Calendar },
  { label: 'Portal account', icon: UserPlus },
  { label: 'Job in CRM', icon: Database },
  { label: 'Staff manages', icon: Users },
  { label: 'Customer pays', icon: DollarSign },
  { label: 'Review left', icon: Star },
  { label: 'Website showcased', icon: Globe },
];

export function IntegrationFlow() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything Works Together
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your three platforms don't exist in silos—they're fully integrated to create a
            seamless experience for you and your customers.
          </p>
        </div>

        {/* Animated Timeline */}
        <div className="mb-20">
          <div className="relative py-12">
            {/* Connecting line background */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gray-200 rounded-full"></div>

            {/* Animated connecting line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full transition-all duration-1000"></div>

            {/* Directional arrows between nodes - more prominent */}
            <div className="hidden md:block">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={`arrow-${i}`}
                  className="absolute top-4 flex items-center justify-center z-10"
                  style={{ left: `calc((100% / 7) * ${i} - 14px)` }}
                >
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-[#F59E0B] flex items-center justify-center shadow-md">
                    <ChevronsRight className="w-5 h-5 text-[#F59E0B]" strokeWidth={3} />
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline nodes */}
            <div className="relative flex justify-between items-start px-4">
              {flowSteps.map((step, i) => {
                const IconComponent = step.icon;
                return (
                  <div key={i} className="flex flex-col items-center flex-1">
                    {/* Node circle */}
                    <div className="w-16 h-16 rounded-full bg-[#F59E0B] flex items-center justify-center shadow-lg relative z-20 mb-4 hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>
                    {/* Label */}
                    <span className="text-sm font-medium text-center max-w-[100px] text-foreground">
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group border-2 border-gray-200 border-l-4 border-l-[#F59E0B] rounded-xl p-6 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#F59E0B]" strokeWidth={3} />
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-foreground mb-2 text-lg">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
