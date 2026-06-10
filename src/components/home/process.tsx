interface ProcessStep {
  num: string;
  title: string;
  duration: string;
  body: string;
  deliverable: string;
}

const steps: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery',
    duration: '2 WEEKS',
    body:
      'We sit with you and your team. Map every workflow. Pull every PDF. Read your contracts. Watch how dispatch actually works on a Tuesday.',
    deliverable: 'Operational map + scoped problem statement',
  },
  {
    num: '02',
    title: 'Blueprint',
    duration: '1 WEEK',
    body:
      'Pixel-faithful spec. Interaction Matrix. Compliance pass. You sign off on the build before we write a line of code.',
    deliverable: 'Blueprint + cost + timeline lock',
  },
  {
    num: '03',
    title: 'Build',
    duration: '4–12 WEEKS',
    body:
      'You see progress weekly. QA tests every build before it touches your data. Production-grade from day one — no "we’ll fix that later" technical debt.',
    deliverable: 'Live system + documentation + handover',
  },
  {
    num: '04',
    title: 'Retain',
    duration: 'MONTHLY',
    body:
      "Software is alive. We keep it shipping. You keep the money it earns you. Most clients are on year three, four, or five with us.",
    deliverable: 'Continuous improvement + monthly reporting',
  },
];

export function Process() {
  return (
    <section
      className="relative bg-[#FAF6EE]"
      aria-labelledby="process-headline"
    >
      <div className="container">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 05 — PROCESS</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">4 STEPS · DISCOVERY TO RETAINER</span>
        </div>

        <h2 id="process-headline" className="text-display-l text-[#1A1B1E] max-w-3xl">
          Four weeks to live. Four years to retired.
        </h2>

        <p className="text-body-l text-[#4A4B4F] mt-5 max-w-2xl">
          Nothing about how we work is mysterious. Here&rsquo;s the whole sequence, end to end.
        </p>

        {/* Steps */}
        <div className="mt-14 relative">
          {/* Connecting line (desktop only) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[42px] left-[5%] right-[5%] h-px border-t border-dashed border-[#D8D2C2]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {steps.map((step, i) => (
              <article key={step.num} className="relative">
                {/* Step number circle (visual anchor) */}
                <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FAF6EE] border-2 border-[#1A1B1E] mb-6">
                  <span className="num-mono text-[#1A1B1E] font-bold text-[16px]">
                    {step.num}
                  </span>
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-[#F59E0B] text-lg"
                    >
                      →
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-display-s text-[#1A1B1E]">{step.title}</h3>
                </div>

                <p className="text-spec-s text-[#C2410C] mb-4">{step.duration}</p>

                <p className="text-body-s text-[#4A4B4F] leading-relaxed">{step.body}</p>

                <p className="mt-5 pt-4 border-t border-[#D8D2C2] text-spec-s text-[#6B6C70]">
                  <span className="text-[#C2410C]">DELIVERABLE&nbsp;·&nbsp;</span>
                  <span className="text-[#1A1B1E]">{step.deliverable}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
