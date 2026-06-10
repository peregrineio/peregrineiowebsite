import { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, type LegalSection } from '@/components/legal/page-layout';
import { CalloutLiability } from '@/components/legal/callouts';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service for the Peregrine IO websites and our custom software, hosting, and marketing services — covering dual-jurisdiction (Texas + Colorado) clients.',
  alternates: { canonical: 'https://peregrineio.com/terms' },
};

const sections: LegalSection[] = [
  {
    id: 'entities',
    number: '1',
    title: 'Who we are',
    content: (
      <>
        <p>
          &quot;Peregrine IO&quot; refers to the business operations of:
        </p>
        <ul>
          <li>
            <strong>Aeopic LLC</strong>, a Texas limited liability company (registered office: 1919
            Taylor St Ste F, Houston, TX 77007) — the contracting entity for customers based in
            Texas and other states outside Colorado.
          </li>
          <li>
            <strong>[Colorado entity — registration pending]</strong>, the contracting entity for
            customers based in Colorado.
          </li>
        </ul>
        <p>
          Your Service Level Agreement (&quot;SLA&quot;) will identify which entity you are
          contracting with.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility',
    number: '2',
    title: 'Eligibility',
    content: (
      <p>
        You must be at least 18 years old and have legal authority to enter into a binding agreement
        on behalf of yourself or the entity you represent. We provide Services to businesses, not to
        consumers acting in a personal capacity.
      </p>
    ),
  },
  {
    id: 'use',
    number: '3',
    title: 'Your use of the Site',
    content: (
      <>
        <h3>3.1 Permitted use</h3>
        <p>
          You may browse the public marketing pages of the Site for evaluation, learning, and
          contacting us. Customers may use the authenticated portions (ops.peregrineio.com,
          portal.peregrineio.com) per the access we provision under your SLA.
        </p>
        <h3>3.2 Prohibited use</h3>
        <ul>
          <li>Use the Site in violation of any law or regulation.</li>
          <li>Attempt unauthorized access to any account, system, or data.</li>
          <li>Probe, scan, or test vulnerability of any system without prior written consent.</li>
          <li>Use automated means (bots, scrapers) except well-behaved search-engine crawlers respecting robots.txt.</li>
          <li>Reverse engineer, decompile, or extract source code except as expressly permitted by law.</li>
          <li>Misrepresent your identity or affiliation.</li>
          <li>Collect our pricing, methodology, or proposal content for use by a competing agency.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'services',
    number: '4',
    title: 'Services',
    content: (
      <>
        <h3>4.1 SLAs control</h3>
        <p>
          Each customer engagement is governed by an SLA. In any conflict between these Terms and
          your SLA, the SLA controls.
        </p>
        <h3>4.2 Standards of performance</h3>
        <p>
          We will perform the Services with the level of skill, care, and diligence reasonably
          expected from a competent provider of similar services. We do not warrant any specific
          business outcome, revenue impact, or lead volume.
        </p>
        <h3>4.3 Acceptance</h3>
        <p>
          Deliverables are deemed accepted if you have not delivered written notice of substantive
          deficiencies within 10 business days of delivery. Acceptance does not waive the money-back
          guarantee in Section 7.
        </p>
        <h3>4.4 Change orders</h3>
        <p>
          Any change to scope, deliverables, timeline, or fees must be documented in a written
          change order signed by both parties before work on the change begins.
        </p>
      </>
    ),
  },
  {
    id: 'payment',
    number: '5',
    title: 'Payment',
    content: (
      <>
        <h3>5.1 Fees</h3>
        <p>
          You agree to pay the fees specified in your SLA. Most engagements include a one-time setup
          fee plus a recurring monthly care fee. Fees are quoted in U.S. dollars and do not include
          applicable taxes.
        </p>
        <h3>5.2 Payment terms</h3>
        <ul>
          <li>Invoices are due net-15 unless your SLA specifies otherwise.</li>
          <li>Payment by ACH, Stripe-processed card, or check.</li>
          <li>Late payments accrue interest at 1.5% per month or the maximum rate permitted by law (whichever is lower).</li>
        </ul>
        <h3>5.3 Suspension for non-payment</h3>
        <p>
          If an invoice is more than 30 days past due, we may, after 10 business days written
          notice, suspend Services. We resume promptly upon payment of past-due amounts plus a $250
          reactivation fee.
        </p>
        <h3>5.4 Auto-renewal</h3>
        <p>
          Monthly care fees auto-renew on a month-to-month basis unless either party cancels per
          Section 11. You may cancel at any time with 30 days written notice. We will email a
          renewal reminder before any annual price change.
        </p>
        <h3>5.5 Refunds</h3>
        <p>
          Refunds are available only under the Money-Back Guarantee at{' '}
          <Link href="/guarantee" className="text-cyan-700 underline">
            /guarantee
          </Link>
          . Fees outside the guarantee window are non-refundable except where required by law.
        </p>
      </>
    ),
  },
  {
    id: 'ip',
    number: '6',
    title: 'Intellectual property',
    content: (
      <>
        <div className="my-4 rounded-xl bg-cyan-50 border-l-[3px] border-cyan-500 p-5">
          <p className="font-display text-cyan-900" style={{ fontWeight: 600, fontSize: '18px' }}>
            You own what we build for you.
          </p>
          <p className="mt-2 text-slate-800">
            Upon full payment of all fees due for an engagement, you own all custom code, designs,
            content, and documentation produced specifically as Deliverables under your SLA. We
            assign to you all right, title, and interest in the Deliverables effective upon receipt
            of full payment.
          </p>
        </div>
        <h3>6.1 Your IP, your IP</h3>
        <p>
          Any data, content, materials, trademarks, or pre-existing software you provide remains
          yours. You grant us a non-exclusive, royalty-free license to use it solely as needed to
          perform the Services.
        </p>
        <h3>6.2 Pre-existing IP and components</h3>
        <ul>
          <li>
            Pre-existing Peregrine IO IP — frameworks, libraries, utility code, methodologies. We
            retain ownership; you receive a perpetual, royalty-free, non-exclusive license to use
            them as embedded in your Deliverables.
          </li>
          <li>Open-source components — subject to their original licenses.</li>
          <li>Third-party services — subject to their own terms (Stripe, Resend, Supabase).</li>
        </ul>
      </>
    ),
  },
  {
    id: 'guarantee',
    number: '7',
    title: 'Money-back guarantee',
    content: (
      <p>
        We back every engagement with a 30-day money-back guarantee. Full conditions, eligibility,
        and the refund process are published at{' '}
        <Link href="/guarantee" className="text-cyan-700 underline">
          /guarantee
        </Link>
        . The /guarantee terms are incorporated into these Terms by reference.
      </p>
    ),
  },
  {
    id: 'warranties',
    number: '8',
    title: 'Warranties and disclaimers',
    content: (
      <>
        <p>
          We warrant that the Services will be performed in a professional manner consistent with
          industry standards. Except for the express warranties stated in these Terms or in your
          SLA, we disclaim all other warranties, express or implied, including merchantability,
          fitness for a particular purpose, and non-infringement.
        </p>
      </>
    ),
  },
  {
    id: 'liability',
    number: '9',
    title: 'Limitation of liability',
    content: (
      <CalloutLiability>
        <p>
          To the maximum extent permitted by applicable law, neither party will be liable for
          indirect, incidental, special, consequential, exemplary, or punitive damages arising out
          of or in connection with these Terms or the Services, even if advised of the possibility
          of such damages.
        </p>
        <p className="mt-3">
          Each party&apos;s aggregate liability arising out of or related to these Terms is capped
          at the total fees you paid to us in the 12 months preceding the event giving rise to the
          claim.
        </p>
      </CalloutLiability>
    ),
  },
  {
    id: 'indemnification',
    number: '10',
    title: 'Indemnification',
    content: (
      <p>
        You will indemnify and hold harmless Peregrine IO from any third-party claim arising out of
        your use of the Services in violation of these Terms, your SLA, or applicable law. We will
        indemnify you from any third-party claim that our Deliverables infringe a U.S. patent,
        copyright, or trademark, subject to standard exclusions (modifications you make, your
        combination of our Deliverables with other materials, etc.).
      </p>
    ),
  },
  {
    id: 'termination',
    number: '11',
    title: 'Termination',
    content: (
      <>
        <p>
          Either party may terminate an engagement for material breach if the breaching party fails
          to cure within 30 days after written notice. You may cancel month-to-month Services with
          30 days written notice.
        </p>
        <p>
          On termination, you remain liable for fees accrued through the effective termination
          date. We will export your data and deliver it to you within 30 days of termination.
        </p>
      </>
    ),
  },
  {
    id: 'governing-law',
    number: '12',
    title: 'Governing law and dispute resolution',
    content: (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-2">
          <div className="rounded-xl bg-cyan-50 border-l-[3px] border-cyan-500 p-5">
            <p
              className="text-cyan-700 uppercase mb-2"
              style={{
                fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
                fontWeight: 500,
                fontSize: '11px',
                letterSpacing: '0.15em',
              }}
            >
              FOR TEXAS-BASED CLIENTS
            </p>
            <p className="text-slate-800 text-[15px] leading-relaxed">
              These Terms and your engagement are governed by the laws of the State of Texas,
              without regard to its conflict of laws principles. Exclusive venue for any dispute
              lies in the state and federal courts located in <strong>Harris County, Texas</strong>.
              The contracting entity is <strong>Aeopic LLC</strong>.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border-l-[3px] border-slate-400 p-5">
            <p
              className="text-slate-700 uppercase mb-2"
              style={{
                fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
                fontWeight: 500,
                fontSize: '11px',
                letterSpacing: '0.15em',
              }}
            >
              FOR COLORADO-BASED CLIENTS
            </p>
            <p className="text-slate-800 text-[15px] leading-relaxed">
              These Terms and your engagement are governed by the laws of the State of Colorado,
              without regard to its conflict of laws principles. Exclusive venue for any dispute
              lies in the state and federal courts located in <strong>Adams County, Colorado</strong>.
              The contracting entity is the Colorado entity identified in your SLA.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'general',
    number: '13',
    title: 'General',
    content: (
      <>
        <p>
          <strong>Entire agreement.</strong> These Terms, your SLA, and any documents incorporated
          by reference constitute the entire agreement between you and us regarding their subject
          matter.
        </p>
        <p>
          <strong>Severability.</strong> If any provision is held unenforceable, the rest remains in
          full force.
        </p>
        <p>
          <strong>Assignment.</strong> You may not assign these Terms without our prior written
          consent. We may assign in connection with a merger, acquisition, or sale of assets.
        </p>
        <p>
          <strong>Force majeure.</strong> Neither party is liable for delay or failure caused by
          events beyond reasonable control.
        </p>
        <p>
          <strong>No waiver.</strong> Failure to enforce any provision is not a waiver of future
          enforcement.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    number: '14',
    title: 'How to contact us',
    content: (
      <ul>
        <li>Email: admin@peregrineio.com</li>
        <li>Texas: 1919 Taylor St Ste F, Houston, TX 77007</li>
        <li>Colorado: [Aurora street address — TBD]</li>
      </ul>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated="June 5, 2026"
      effective="June 5, 2026"
      sections={sections}
    />
  );
}
