'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'How is your pricing structured?',
    answer:
      'We offer three main packages: Essentials ($5K setup + $750/mo), Professional ($15K setup + $1,500/mo), and Enterprise (custom pricing). Each includes full access to the Trio Platform Package (CRM, Portal, Website). Setup costs are one-time investments, and monthly costs are all-inclusive with no hidden fees.',
  },
  {
    question: 'Do I own the code and my data?',
    answer:
      'Yes, you own 100% of the code and your data. This is one of our core principles. You have complete source code access, can modify or extend the platform however you want, and can migrate to another provider anytime. There is no vendor lock-in.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Yes. We believe in transparent partnerships without long-term contracts. You can cancel your subscription anytime with 30 days notice. Since you own your code and data, you have complete freedom to transition to another platform or provider.',
  },
  {
    question: 'What if I need more features than my package includes?',
    answer:
      'All packages include the same core technology. We scale features and support based on your package tier. Need more? You can upgrade to a higher tier, add custom development hours ($150/hr), or we can discuss a custom Enterprise plan tailored specifically to your needs.',
  },
  {
    question: 'What does the setup cost include?',
    answer:
      'Setup costs include platform configuration, initial data migration, team onboarding, training sessions, and deployment to production. For the Professional package, you get 90 days of training and support. Everything is designed to get you live and productive as quickly as possible.',
  },
  {
    question: 'How long does implementation take?',
    answer:
      'Typical implementation takes 4-12 weeks depending on complexity and your responsiveness. We use a streamlined process to minimize disruption. The Essentials package is generally faster (4-6 weeks), while Professional and Enterprise may take longer if you have complex requirements or existing systems to integrate.',
  },
  {
    question: 'Do you offer support after launch?',
    answer:
      'Absolutely. All packages include ongoing support, updates, and maintenance. Essentials gets email support with 30 days included. Professional includes priority support with a dedicated Slack channel and monthly check-ins. Enterprise gets a dedicated account manager and unlimited support.',
  },
  {
    question: 'What if I want custom features or integrations?',
    answer:
      'We offer several add-on services: Custom Integrations ($2.5K-$10K), Additional Training ($500/session), Extra Development ($150/hr), and Data Migration ($1K-$5K). We can also work with you on fully custom solutions. Contact us to discuss your specific needs and get a personalized quote.',
  },
];

export function FAQ() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Got questions? We&apos;ve got answers. Here are the most common questions we hear about
            pricing and our platform.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-border/50 rounded-lg px-6 data-[state=open]:border-primary data-[state=open]:bg-background transition-all"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary transition-colors py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            Still have questions? We&apos;re here to help.
          </p>
          <a
            href="/start"
            className="inline-block px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
