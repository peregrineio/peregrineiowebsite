'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface FAQItem {
  q: string;
  a: React.ReactNode;
}

const faqs: FAQItem[] = [
  {
    q: 'Why don’t you publish a price sheet?',
    a: (
      <p>
        Because we don&rsquo;t sell packages. A four-truck lawn operation needs different software
        than a six-attorney immigration firm needs than a CPA practice handling sensitive client
        data. We scope to the operation, not to a tier. The scoped number lands in your SLA before
        you sign &mdash; never a surprise on an invoice.
      </p>
    ),
  },
  {
    q: 'What happens if I want to cancel mid-build?',
    a: (
      <p>
        You can cancel any time. If you cancel within the first 30 days of your SLA, the
        money-back guarantee applies &mdash; see the conditions on /guarantee. After that, you
        owe only for the scoped deliverables already produced under your SLA. No retainer
        clawback, no penalty.
      </p>
    ),
  },
  {
    q: 'Do I own the code?',
    a: (
      <p>
        Yes. Your engagement transfers all IP for the code we write for you, plus your data,
        configuration, and brand assets. Open-source dependencies stay under their own licenses
        (we list them in the runbook). See Section 6 of{' '}
        <a href="/terms" className="text-[#C2410C] underline underline-offset-2 min-h-0 min-w-0">
          Terms
        </a>
        .
      </p>
    ),
  },
  {
    q: 'How long does a typical engagement take?',
    a: (
      <p>
        Operations platforms: <strong>6&ndash;12 weeks</strong>. Client portals:{' '}
        <strong>4&ndash;8 weeks</strong>. Marketing systems: <strong>3&ndash;6 weeks</strong>. Your
        discovery workshop produces a concrete week-by-week timeline before you sign anything. We
        don&rsquo;t commit to a date we can&rsquo;t hit.
      </p>
    ),
  },
  {
    q: 'Can I bring my own designer / developer?',
    a: (
      <p>
        Yes. We collaborate with in-house teams or your existing agency regularly. Roles and
        ownership are written into your SLA so there&rsquo;s no ambiguity about who ships what.
      </p>
    ),
  },
  {
    q: 'Do you work with clients outside Colorado and Texas?',
    a: (
      <p>
        Yes, but Aurora and Houston operators get on-site sessions and the fastest response
        windows. Out-of-region engagements are remote-only and require a longer onboarding window.
      </p>
    ),
  },
  {
    q: 'What is your security and compliance posture?',
    a: (
      <p>
        Platforms run on Supabase + Vercel with row-level security, encrypted backups, and audit
        logs by default. We carry signed BAAs only when explicitly scoped. Privacy practices follow
        the Colorado Privacy Act and the Texas Data Privacy &amp; Security Act &mdash; see{' '}
        <a href="/privacy" className="text-[#C2410C] underline underline-offset-2 min-h-0 min-w-0">
          Privacy
        </a>
        .
      </p>
    ),
  },
];

export function ServicesFAQ() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="services-faq-headline">
      <div className="container max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 04 — FAQ</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">{faqs.length} QUESTIONS</span>
        </div>

        <h2 id="services-faq-headline" className="text-display-l text-[#1A1B1E]">
          Common questions.
        </h2>

        <div className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${i}`}
                className="border border-[#D8D2C2] rounded-lg bg-[#FAF6EE] px-5 last:border-b hover:border-[#1A1B1E]/20 transition-colors"
              >
                <AccordionTrigger className="text-[#1A1B1E] font-display font-semibold text-[17px] hover:text-[#1A1B1E] [&_svg]:text-[#F59E0B] [&_svg]:size-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#4A4B4F] text-[15px] leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
