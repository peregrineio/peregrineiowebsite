'use client';

import {
  Clock,
  CreditCard,
  Gift,
  Eye,
  MessageSquare,
  Star,
} from 'lucide-react';

interface Feature {
  title: string;
  icon: React.ReactNode;
  features: string[];
}

const features: Feature[] = [
  {
    title: 'Online Booking',
    icon: <Clock className="w-10 h-10" />,
    features: [
      '24/7 self-service booking',
      'Real-time availability',
      'Automated confirmations',
      'Reschedule capabilities',
      'Calendar integration',
    ],
  },
  {
    title: 'Payment Processing',
    icon: <CreditCard className="w-10 h-10" />,
    features: [
      'Secure payment processing',
      'Multiple payment methods',
      'Automatic receipts',
      'Payment history tracking',
      'Refund management',
    ],
  },
  {
    title: 'Loyalty & Rewards',
    icon: <Gift className="w-10 h-10" />,
    features: [
      'Points accumulation system',
      'Reward redemption',
      'Tiered membership levels',
      'Promotional campaigns',
      'Customer retention tools',
    ],
  },
  {
    title: 'Self-Service Access',
    icon: <Eye className="w-10 h-10" />,
    features: [
      'Service history viewing',
      'Invoice & receipt access',
      'Document library',
      'Account management',
      'Preferences customization',
    ],
  },
  {
    title: 'Messaging & Support',
    icon: <MessageSquare className="w-10 h-10" />,
    features: [
      'Two-way messaging',
      'Support ticket system',
      'Automated responses',
      'File attachments',
      'Notification preferences',
    ],
  },
  {
    title: 'Reviews & Feedback',
    icon: <Star className="w-10 h-10" />,
    features: [
      'Review collection',
      'Star rating system',
      'Feedback surveys',
      'Public testimonials',
      'Review management',
    ],
  },
];

export function PortalSection() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="mb-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Customer Portal</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Empower your customers with a self-service portal that reduces support burden while
            increasing satisfaction. Enable 24/7 access to bookings, payments, and service history—
            all branded with your company identity.
          </p>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Portal Mockup */}
          <div className="flex justify-center lg:sticky lg:top-32">
            <div className="w-full max-w-md">
              {/* Browser Frame */}
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                {/* Browser Header */}
                <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="ml-4 flex-1 text-xs text-gray-600 truncate">portal.example.com</div>
                </div>

                {/* Portal Content */}
                <div className="p-8 space-y-6 bg-gradient-to-br from-white to-gray-50">
                  {/* Header */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-900">Welcome back, Sarah</h3>
                    <p className="text-sm text-gray-600">Manage your account and services</p>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="text-xs text-gray-600">Next Booking</div>
                      <div className="text-lg font-semibold text-gray-900 mt-1">June 15</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="text-xs text-gray-600">Loyalty Points</div>
                      <div className="text-lg font-semibold text-[#F59E0B] mt-1">850</div>
                    </div>
                  </div>

                  {/* Quick Action */}
                  <button className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-black font-semibold py-2 px-4 rounded-lg transition-colors text-sm">
                    Book Next Service
                  </button>

                  {/* Recent Bookings */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-900">Recent Bookings</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-200">
                        <div className="text-xs">
                          <div className="font-medium text-gray-900">Service Visit</div>
                          <div className="text-gray-600">June 8 • 2:00 PM</div>
                        </div>
                        <div className="text-xs font-semibold text-green-600">✓ Complete</div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-200">
                        <div className="text-xs">
                          <div className="font-medium text-gray-900">Follow-up</div>
                          <div className="text-gray-600">June 22 • 10:00 AM</div>
                        </div>
                        <div className="text-xs font-semibold text-blue-600">→ Upcoming</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Features */}
          <div className="space-y-12">
            {features.map((feature, index) => (
              <div key={index} className="group">
                {/* Feature Icon & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-[#F59E0B] flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                </div>

                {/* Feature List */}
                <ul className="space-y-3 pl-14">
                  {feature.features.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start gap-3 text-muted-foreground group/item hover:text-foreground transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0 group-hover/item:scale-125 transition-transform"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Divider */}
                {index < features.length - 1 && (
                  <div className="mt-12 h-px bg-gradient-to-r from-[#F59E0B]/20 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
