import { CaseStudyCard } from './case-study-card';

export function CaseStudiesGrid() {
  return (
    <section className="bg-[#FAF6EE]" aria-labelledby="cases-grid-headline">
      <div className="container">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-eyebrow text-[#C2410C]">§ 01 — CASE FILES</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[#D8D2C2]" />
          <span className="text-eyebrow text-[#6B6C70]">3 SPECIMENS</span>
        </div>

        <h2 id="cases-grid-headline" className="sr-only">
          Featured case studies
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <CaseStudyCard
              id="carpet-care"
              badge="FEATURED CASE"
              name="Carpet care operator"
              industry="DALLAS · TX"
              headline="From paper tickets to $991K¹ in annual business value."
              body="A four-truck carpet care operation ran on a patchwork of paper tickets, Calendly, and Stripe. We replaced it with a unified operations platform — quote-to-cash in one app, technicians dispatched from the same screen, AI agents handling after-hours intake. Annual business value is the client's own definition combining recovered hours, billable utilization gains, and prevented revenue leakage."
              metrics={[
                { value: '$991K', label: 'Reported annual business value', footnote: '1' },
                { value: '3–5×', label: 'Lead-to-close cycle reduction', footnote: '1' },
                { value: '20–30%', label: 'Technician utilization gain', footnote: '1' },
              ]}
              footnote={
                <>
                  <sup>1</sup> CLIENT-REPORTED OVER 12 MONTHS POST-LAUNCH (Q2 2025–Q1 2026).
                  METHODOLOGY: REVENUE FROM QUICKBOOKS EXPORT; CYCLE-TIME FROM PLATFORM TIMESTAMPS;
                  UTILIZATION FROM TECHNICIAN SCHEDULE DATA. INDIVIDUAL RESULTS VARY. CURRENT
                  PEREGRINE IO CLIENT. PUBLISHED WITH WRITTEN PERMISSION JUNE 2026. CLIENT NAME
                  WITHHELD.
                </>
              }
              featured
              ctaHref="#carpet-care"
            />
          </div>
          <div className="lg:col-span-2">
            <CaseStudyCard
              id="lawn-care"
              badge="CASE STUDY"
              name="Lawn care operator"
              industry="HOUSTON · TX"
              headline="A dual-portal redesign that cut support load."
              body="A lawn-and-landscape operator's existing customers had no way to manage their service plans without calling the office. We shipped a client portal with self-serve scheduling, agreement signing, and Stripe-backed invoicing — paired with a new-customer onboarding flow that routes leads directly into the ops pipeline."
              metrics={[
                { value: '85%', label: 'Self-serve recurring changes', footnote: '2' },
                { value: '12 hr/wk', label: 'Office phone hours reclaimed', footnote: '2' },
              ]}
              footnote={
                <>
                  <sup>2</sup> CLIENT-REPORTED OVER 6 MONTHS POST-LAUNCH (Q4 2025–Q1 2026).
                  METHODOLOGY: SELF-SERVE COMPLETION FROM PORTAL SESSION LOGS; OFFICE-PHONE HOURS
                  FROM MANAGER TIME TRACKING. INDIVIDUAL RESULTS VARY. CURRENT PEREGRINE IO CLIENT.
                  PUBLISHED WITH WRITTEN PERMISSION MAY 2026. CLIENT NAME WITHHELD.
                </>
              }
              ctaHref="#lawn-care"
            />
          </div>
        </div>

        <div className="mt-6">
          <CaseStudyCard
            id="hvac"
            badge="CASE STUDY"
            name="HVAC service co"
            industry="HOUSTON · TX"
            headline="A platform built around the dispatcher, not the homeowner."
            body="An HVAC service company's dispatcher was the bottleneck — every job touched her three times. We built an ops platform that batches dispatch by zone, integrates with their phone tree, and surfaces only the decisions a human still needs to make."
            metrics={[
              { value: '38%', label: 'More completed jobs / dispatcher-hr', footnote: '3' },
              { value: '92%', label: 'On-time arrival rate', footnote: '3' },
              { value: '0', label: 'Lost truck rolls in 90 days', footnote: '3' },
            ]}
            footnote={
              <>
                <sup>3</sup> CLIENT-REPORTED OVER 90 DAYS POST-LAUNCH (Q1 2026). METHODOLOGY:
                DISPATCHER-HOUR PRODUCTIVITY FROM TIME-TRACKING SOFTWARE; ON-TIME ARRIVAL RATE FROM
                TECHNICIAN CHECK-IN TIMESTAMPS; LOST TRUCK ROLLS FROM DISPATCHER MANUAL LOG.
                INDIVIDUAL RESULTS VARY. CURRENT PEREGRINE IO CLIENT. PUBLISHED WITH WRITTEN
                PERMISSION APRIL 2026. CLIENT NAME WITHHELD.
              </>
            }
            ctaHref="#hvac"
          />
        </div>

        <p className="mt-8 text-spec-s text-[#6B6C70]">
          INDIVIDUAL RESULTS VARY. EVERY FIGURE IS A CLIENT-REPORTED NUMBER WITH METHODOLOGY ABOVE.
          CLIENT NAMES WITHHELD OUT OF RESPECT FOR THE RELATIONSHIPS.
        </p>
      </div>
    </section>
  );
}
