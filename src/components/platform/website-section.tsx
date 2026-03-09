'use client';

import {
  Target,
  Search,
  Globe,
  Shield,
  Zap,
  Settings,
} from 'lucide-react';

interface Feature {
  title: string;
  icon: React.ReactNode;
  features: string[];
  description: string;
}

const features: Feature[] = [
  {
    title: 'Lead Generation',
    description: 'Capture and convert more customers with powerful lead tools',
    icon: <Target className="w-8 h-8" />,
    features: [
      'Contact forms & CTAs',
      'Lead capture automation',
      'Email notifications',
      'Lead tracking',
      'Conversion analytics',
    ],
  },
  {
    title: 'SEO Optimization',
    description: 'Rank higher and drive organic traffic with built-in optimization',
    icon: <Search className="w-8 h-8" />,
    features: [
      'Mobile-first responsive design',
      'Fast page load times',
      'Schema markup',
      'Meta optimization',
      'Sitemap generation',
    ],
  },
  {
    title: 'Service Showcases',
    description: 'Display your work beautifully with rich media galleries',
    icon: <Globe className="w-8 h-8" />,
    features: [
      'Service galleries',
      'Before & after comparisons',
      'Video integration',
      'Case study displays',
      'Portfolio management',
    ],
  },
  {
    title: 'Trust Building',
    description: 'Establish credibility with customers through social proof',
    icon: <Shield className="w-8 h-8" />,
    features: [
      'Customer testimonials',
      'Google reviews integration',
      'Trust badges & certifications',
      'Company credentials',
      'Social proof displays',
    ],
  },
  {
    title: 'Performance',
    description: 'Lightning-fast user experience that keeps visitors engaged',
    icon: <Zap className="w-8 h-8" />,
    features: [
      'Lightning-fast loading',
      'CDN delivery',
      'Image optimization',
      'Caching strategies',
      'Mobile optimization',
    ],
  },
  {
    title: 'Integration & Tools',
    description: 'Everything you need, seamlessly connected and ready to use',
    icon: <Settings className="w-8 h-8" />,
    features: [
      'Blog platform',
      'Email capture',
      'Analytics dashboard',
      'API access',
      'Custom domain support',
    ],
  },
];

export function WebsiteSection() {
  return (
    <>
      {/* Section Header */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mb-2">
            <div className="mb-6">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Marketing Website</h2>
              <div className="h-1 w-16 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full"></div>
            </div>
            <p className="text-lg text-muted-foreground">
              A professional, conversion-focused website that showcases your services and attracts
              new customers. Built for search engines and designed to convert visitors into leads
              and loyal customers.
            </p>
          </div>
        </div>
      </section>

      {/* Stacking Cards Section */}
      <section className="py-20 bg-gray-50">
        <div className="container max-w-5xl mx-auto px-6">
          <div className="space-y-8">
            {/* Card 1 - Lead Generation */}
            <div className="group sticky top-24 bg-white border border-gray-200 border-l-4 border-[#F59E0B] rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-12">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                    <div className="text-[#F59E0B] group-hover:scale-110 transition-transform duration-300">{features[0].icon}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-semibold mb-3">{features[0].title}</h3>
                  <p className="text-gray-600 mb-6">{features[0].description}</p>
                  <ul className="space-y-3">
                    {features[0].features.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 2 - SEO Optimization */}
            <div className="group sticky top-32 bg-white border border-gray-200 border-l-4 border-[#F59E0B] rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-12">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                    <div className="text-[#F59E0B] group-hover:scale-110 transition-transform duration-300">{features[1].icon}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-semibold mb-3">{features[1].title}</h3>
                  <p className="text-gray-600 mb-6">{features[1].description}</p>
                  <ul className="space-y-3">
                    {features[1].features.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 3 - Service Showcases */}
            <div className="group sticky top-40 bg-white border border-gray-200 border-l-4 border-[#F59E0B] rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-12">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                    <div className="text-[#F59E0B] group-hover:scale-110 transition-transform duration-300">{features[2].icon}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-semibold mb-3">{features[2].title}</h3>
                  <p className="text-gray-600 mb-6">{features[2].description}</p>
                  <ul className="space-y-3">
                    {features[2].features.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 4 - Trust Building */}
            <div className="group sticky top-48 bg-white border border-gray-200 border-l-4 border-[#F59E0B] rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-12">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                    <div className="text-[#F59E0B] group-hover:scale-110 transition-transform duration-300">{features[3].icon}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-semibold mb-3">{features[3].title}</h3>
                  <p className="text-gray-600 mb-6">{features[3].description}</p>
                  <ul className="space-y-3">
                    {features[3].features.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 5 - Performance */}
            <div className="group sticky top-56 bg-white border border-gray-200 border-l-4 border-[#F59E0B] rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-12">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                    <div className="text-[#F59E0B] group-hover:scale-110 transition-transform duration-300">{features[4].icon}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-semibold mb-3">{features[4].title}</h3>
                  <p className="text-gray-600 mb-6">{features[4].description}</p>
                  <ul className="space-y-3">
                    {features[4].features.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 6 - Integration & Tools */}
            <div className="group sticky top-64 bg-white border border-gray-200 border-l-4 border-[#F59E0B] rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-12">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                    <div className="text-[#F59E0B] group-hover:scale-110 transition-transform duration-300">{features[5].icon}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-semibold mb-3">{features[5].title}</h3>
                  <p className="text-gray-600 mb-6">{features[5].description}</p>
                  <ul className="space-y-3">
                    {features[5].features.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS for responsive behavior */}
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          div {
            position: relative !important;
            top: 0 !important;
          }
        }

        @media (max-width: 768px) {
          div.sticky {
            position: relative !important;
            top: 0 !important;
          }
        }
      `}</style>
    </>
  );
}
