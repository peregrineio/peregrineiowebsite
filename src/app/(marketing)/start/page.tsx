'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, Phone, FileText, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FormSkeleton } from '@/components/ui/skeleton';

// Dynamically import the heavy questionnaire form (uses react-hook-form, zod, etc.)
const QuestionnaireForm = dynamic(
  () => import('@/components/start/questionnaire-form').then(mod => ({ default: mod.QuestionnaireForm })),
  {
    loading: () => <FormSkeleton />,
    ssr: false, // Form doesn't need SSR - improves initial bundle
  }
);

const WHAT_HAPPENS_NEXT = [
  {
    icon: FileText,
    title: "We'll review your responses",
    description: 'Within 24 hours',
  },
  {
    icon: Phone,
    title: 'Schedule a discovery call',
    description: '30 minutes',
  },
  {
    icon: Clock,
    title: 'Provide a detailed quote',
    description: 'Within 48 hours',
  },
];

export default function StartPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="min-h-screen py-12 md:py-20">
      <div className="container max-w-4xl">
        <AnimatePresence mode="wait">
          {!showForm ? (
            // Introduction Screen
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              {/* Header */}
              <div className="text-center space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground">
                  Let&apos;s Build Something Great Together
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Tell us about your business and needs. This questionnaire takes 5-7 minutes
                  and helps us understand exactly what you&apos;re looking for.
                </p>
              </div>

              {/* What Happens Next */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-foreground text-center">
                  What Happens Next
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {WHAT_HAPPENS_NEXT.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={index}
                        className="relative flex flex-col items-center text-center p-6 rounded-xl border bg-card hover:border-primary/30 transition-colors"
                      >
                        {/* Step number */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                          {index + 1}
                        </div>

                        {/* Icon */}
                        <div className="p-3 rounded-lg bg-primary/10 mb-4">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>

                        {/* Content */}
                        <h3 className="font-semibold text-foreground mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Privacy Note */}
              <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border max-w-xl mx-auto">
                <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Your information is secure and confidential.</strong>{' '}
                  We&apos;ll never share or sell your data.
                </p>
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <Button
                  size="lg"
                  onClick={() => setShowForm(true)}
                  className="gap-2 px-8 py-6 text-lg"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>

              {/* Time estimate */}
              <p className="text-center text-sm text-muted-foreground">
                Takes approximately 5-7 minutes to complete
              </p>
            </motion.div>
          ) : (
            // Questionnaire Form
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Back to intro link */}
              <div className="mb-8">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  &larr; Back to introduction
                </button>
              </div>

              {/* Form Card */}
              <div className="p-6 md:p-8 rounded-2xl border bg-card shadow-sm">
                <QuestionnaireForm />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
