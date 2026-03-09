'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Sparkles, Bell, Activity, Calendar, Users, CheckCircle2 } from 'lucide-react';

// Scenario data structure
const scenarios = [
  {
    id: 1,
    title: 'Smart Lead Management',
    messages: [
      {
        type: 'notification',
        icon: Bell,
        text: '🔔 New lead inquiry received',
        color: 'blue',
        delay: 0,
      },
      {
        type: 'agent',
        agent: 'CS',
        name: 'CustomerService AI',
        text: 'New inquiry: "Need carpet cleaning for 2,500 sq ft home in West Houston"',
        color: 'blue',
        delay: 1500,
      },
      {
        type: 'thinking',
        agent: 'SA',
        name: 'SchedulingAI',
        delay: 3000,
      },
      {
        type: 'agent',
        agent: 'SA',
        name: 'SchedulingAI',
        text: 'Analyzing availability... Found 3 optimal time slots for tomorrow. Recommending 2PM (best route efficiency).',
        color: 'purple',
        delay: 4500,
      },
      {
        type: 'agent',
        agent: 'SA',
        name: 'SchedulingAI',
        text: 'Estimated cost: $240 based on square footage and service type.',
        color: 'purple',
        delay: 6500,
      },
      {
        type: 'system',
        text: '✅ Quote sent • Follow-up scheduled • CRM updated',
        color: 'green',
        delay: 8000,
      },
    ],
  },
  {
    id: 2,
    title: 'Customer Intelligence',
    messages: [
      {
        type: 'notification',
        icon: Users,
        text: '🔔 Customer portal activity detected',
        color: 'blue',
        delay: 0,
      },
      {
        type: 'agent',
        agent: 'CP',
        name: 'CustomerPortal AI',
        text: 'Repeat customer just booked premium package. Client ID: #847',
        color: 'blue',
        delay: 1500,
      },
      {
        type: 'thinking',
        agent: 'BI',
        name: 'BusinessIntelligence AI',
        delay: 3000,
      },
      {
        type: 'agent',
        agent: 'BI',
        name: 'BusinessIntelligence AI',
        text: 'Analyzing customer patterns... Books every 3 months. Lifetime value: $2,400.',
        color: 'amber',
        delay: 4500,
      },
      {
        type: 'agent',
        agent: 'BI',
        name: 'BusinessIntelligence AI',
        text: '💡 Opportunity: Offer annual maintenance plan (15% discount = higher retention)',
        color: 'amber',
        delay: 6500,
      },
      {
        type: 'system',
        text: '✅ Booking confirmed • Upsell opportunity flagged • Email drafted',
        color: 'green',
        delay: 8000,
      },
    ],
  },
  {
    id: 3,
    title: 'Operations Optimization',
    messages: [
      {
        type: 'notification',
        icon: Activity,
        text: '🔔 Daily route optimization triggered',
        color: 'blue',
        delay: 0,
      },
      {
        type: 'agent',
        agent: 'OA',
        name: 'Operations AI',
        text: "Tomorrow's schedule: 8 jobs across Houston metro, 2 technicians assigned.",
        color: 'purple',
        delay: 1500,
      },
      {
        type: 'thinking',
        agent: 'OA',
        name: 'Operations AI',
        delay: 3000,
      },
      {
        type: 'agent',
        agent: 'OA',
        name: 'Operations AI',
        text: 'Route optimized using traffic patterns. Travel time reduced by 47 minutes.',
        color: 'purple',
        delay: 4500,
      },
      {
        type: 'agent',
        agent: 'BI',
        name: 'BusinessIntelligence AI',
        text: '📊 Efficiency gain creates capacity for +1 additional job. Potential revenue: $180',
        color: 'amber',
        delay: 6500,
      },
      {
        type: 'system',
        text: '✅ Routes optimized • Additional slot opened • Team notified',
        color: 'green',
        delay: 8000,
      },
    ],
  },
];

function ThinkingIndicator() {
  return (
    <div className="flex gap-1">
      <motion.div
        className="w-2 h-2 bg-neutral-500 rounded-full"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
      />
      <motion.div
        className="w-2 h-2 bg-neutral-500 rounded-full"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
      />
      <motion.div
        className="w-2 h-2 bg-neutral-500 rounded-full"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
      />
    </div>
  );
}

export function AITheatreCard() {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scenario = scenarios[currentScenario];

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [visibleMessages]);

  // Reset and show messages for current scenario
  useEffect(() => {
    setVisibleMessages([]);
    const timers: NodeJS.Timeout[] = [];

    scenario.messages.forEach((message, index) => {
      const timer = setTimeout(() => {
        setVisibleMessages((prev) => [...prev, index]);
      }, message.delay);
      timers.push(timer);
    });

    // Move to next scenario after all messages + pause
    const scenarioTimer = setTimeout(() => {
      setCurrentScenario((prev) => (prev + 1) % scenarios.length);
    }, 10000); // 10 seconds per scenario
    timers.push(scenarioTimer);

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [currentScenario]);

  const getAgentColor = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
      amber: 'bg-amber-500',
      green: 'bg-green-500',
    };
    return colors[color] || 'bg-neutral-500';
  };

  const getTextColor = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'text-blue-400',
      purple: 'text-purple-400',
      amber: 'text-amber-400',
      green: 'text-green-400',
    };
    return colors[color] || 'text-neutral-400';
  };

  const getAgentRing = (color: string) => {
    const rings: Record<string, string> = {
      blue: 'ring-blue-500/20',
      purple: 'ring-purple-500/20',
      amber: 'ring-amber-500/20',
      green: 'ring-green-500/20',
    };
    return rings[color] || 'ring-neutral-500/20';
  };

  return (
    <motion.div
      className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-0"
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
    >
      <div className="bg-neutral-950/95 backdrop-blur-xl rounded-xl shadow-2xl border border-neutral-800/50 overflow-hidden ring-1 ring-white/5">

        {/* Header */}
        <div className="p-6 border-b border-neutral-800/50 bg-gradient-to-r from-neutral-900/50 via-neutral-900/30 to-neutral-900/50 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 ring-2 ring-amber-500/20">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white/95">AI Intelligence at Work</h3>
                <p className="text-xs text-neutral-400/80">Live scenario demonstration</p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/30 backdrop-blur-sm shadow-inner">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50" />
                <span className="text-xs font-semibold text-green-400/90">Live</span>
              </div>
            </div>
          </div>

          {/* Scenario Title */}
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
            <span className="text-sm font-semibold bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
              {scenario.title}
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-500/30 to-transparent" />
          </div>
        </div>

        {/* Messages Container */}
        <div className="p-6 min-h-[280px] lg:min-h-[320px] max-h-[360px] overflow-y-auto scroll-smooth bg-gradient-to-b from-neutral-950 via-neutral-950/95 to-neutral-950 [scrollbar-width:thin] [scrollbar-color:rgb(120_113_108_/_0.5)_transparent]">
          <div className="space-y-3">
            <AnimatePresence mode="wait">
              {scenario.messages.map((message, index) => {
                if (!visibleMessages.includes(index)) return null;

                return (
                  <motion.div
                    key={`${currentScenario}-${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {message.type === 'notification' && (
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-neutral-900/50 to-neutral-900/30 border border-neutral-800/50 backdrop-blur-sm shadow-lg">
                        {message.icon && (
                          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center border border-blue-500/30 shadow-inner">
                            <message.icon className={`w-5 h-5 ${getTextColor(message.color || 'blue')}`} />
                          </div>
                        )}
                        <span className="text-sm text-neutral-200/90">{message.text}</span>
                      </div>
                    )}

                    {message.type === 'agent' && (
                      <div className="flex items-start gap-2">
                        <div
                          className={`w-7 h-7 rounded-lg ${getAgentColor(message.color || 'blue')} flex items-center justify-center flex-shrink-0 shadow-lg ring-2 ${getAgentRing(message.color || 'blue')}`}
                        >
                          <span className="text-xs font-bold text-white">{message.agent}</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-semibold text-neutral-400/80 mb-0.5">{message.name}</div>
                          <div className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/50 rounded-lg p-2.5 border border-neutral-800/50 backdrop-blur-sm shadow-lg">
                            <p className="text-sm text-neutral-200/95 leading-relaxed">{message.text}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {message.type === 'thinking' && (
                      <div className="flex items-center gap-3 pl-11">
                        <span className="text-xs text-neutral-500">{message.name} is thinking</span>
                        <ThinkingIndicator />
                      </div>
                    )}

                    {message.type === 'system' && (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-gradient-to-r from-green-500/10 via-green-500/5 to-green-500/10 border border-green-500/30 backdrop-blur-sm shadow-lg">
                        <div className="w-5 h-5 rounded-lg bg-green-500/20 flex items-center justify-center border border-green-500/30">
                          <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-green-400/90">{message.text}</span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-800/50 bg-gradient-to-r from-neutral-900/30 via-neutral-900/50 to-neutral-900/30 backdrop-blur-sm">
          <div className="flex items-center justify-between text-xs">
            <span className="text-neutral-500/80">Dirt Free Carpet • Trio Platform Package</span>
            <div className="flex items-center gap-2">
              <span className="text-neutral-500/80">Scenario {currentScenario + 1} of {scenarios.length}</span>
              <div className="flex gap-1">
                {scenarios.map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      i === currentScenario ? 'bg-amber-500 shadow-lg shadow-amber-500/50 scale-110' : 'bg-neutral-700/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
