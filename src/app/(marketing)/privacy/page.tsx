import { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, type LegalSection } from '@/components/legal/page-layout';
import { CalloutCO, CalloutTX, CalloutGPC } from '@/components/legal/callouts';
import { ManageCookiesButton } from '@/components/legal/cookie-preferences-button';
import { PrivacyRequestForm } from '@/components/legal/privacy-request-form';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Peregrine IO collects, uses, and protects personal information — including dual-state (CO + TX) consumer rights and Global Privacy Control support.',
  alternates: { canonical: 'https://peregrineio.com/privacy' },
};

const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    number: '1',
    title: 'Who we are',
    content: (
      <>
        <p>
          Peregrine IO is a custom software development and digital marketing studio operating in
          Aurora, Colorado and Houston, Texas. This Privacy Policy explains what personal information
          we collect from visitors to our websites and customers of our services, how we use it,
          who we share it with, and the choices and rights you have over it.
        </p>
        <p>
          For Colorado residents, &quot;Peregrine IO&quot; refers to the Colorado operations of the
          business (entity registration pending). For Texas residents and clients, the contracting
          entity is <strong>Aeopic LLC</strong>, a Texas limited liability company with its registered
          office at 1919 Taylor St Ste F, Houston, TX 77007.
        </p>
        <p>You can reach us:</p>
        <ul>
          <li>Email: privacy@peregrineio.com</li>
          <li>General contact: admin@peregrineio.com</li>
          <li>Aurora, CO Office — [street address pending], Aurora, CO 80012</li>
          <li>Houston, TX Office — 1919 Taylor St Ste F, Houston, TX 77007</li>
        </ul>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    number: '2',
    title: 'Information we collect',
    content: (
      <>
        <h3>2.1 Information you give us</h3>
        <ul>
          <li>Contact form submissions — name, work email, optional phone, business name, business category, budget range, and the free-text description you write about your operation.</li>
          <li>Customer onboarding — billing contact, mailing address, payment method (processed by Stripe; we receive a token, not your full card details), SLA signature data, and the operational data you load into the platforms we build for you.</li>
          <li>Email correspondence — anything you send to our email addresses, including attachments.</li>
        </ul>
        <h3>2.2 Information we collect automatically</h3>
        <ul>
          <li>Device and browser data — IP address, browser type and version, OS, language preference.</li>
          <li>Usage data — pages visited, time on page, scroll depth, referring URL, clicks on key UI elements.</li>
          <li>Cookies and similar technologies — see Section 8.</li>
        </ul>
        <h3>2.3 Information from third parties</h3>
        <p>
          Stripe (transaction status), Resend (email delivery/bounce signals), and Supabase / Vercel
          (operational telemetry tied to your use of our software). We do not purchase personal
          information from data brokers.
        </p>
        <h3>2.4 Sensitive personal information</h3>
        <p>
          We do not knowingly collect sensitive personal information as defined under the Colorado
          Privacy Act (C.R.S. § 6-1-1303(24)). If we ever begin collecting such categories, we will
          update this policy and obtain affirmative opt-in consent as required.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    number: '3',
    title: 'How we use your information',
    content: (
      <>
        <p>We use personal information only for the following purposes:</p>
        <ul>
          <li>Respond to project inquiries (your request).</li>
          <li>Provide our services (contract performance under your SLA).</li>
          <li>Operate and improve the website (legitimate operational interest; consent for non-essential cookies).</li>
          <li>Send transactional communications — invoices, security notifications, support replies.</li>
          <li>Send marketing communications only with TCPA-compliant opt-in.</li>
          <li>Comply with law — tax, lawful subpoenas, fraud prevention.</li>
          <li>Protect rights and security.</li>
        </ul>
        <p>We do <strong>not</strong> use personal information for:</p>
        <ul>
          <li>Behavioral profiling outside the immediate purposes above.</li>
          <li>Automated decision-making with legal or similarly significant effects.</li>
          <li>Cross-site targeted advertising unless you have given prior opt-in consent.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'sharing',
    number: '4',
    title: 'Who we share your information with',
    content: (
      <>
        <h3>4.1 Service providers (processors)</h3>
        <p>
          Each processor is bound by contract that limits their use of personal information to
          providing the contracted service.
        </p>
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>What we share</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Supabase</td><td>Customer account + application data</td><td>Database / auth</td></tr>
            <tr><td>Vercel</td><td>Web traffic logs, deployment data</td><td>Hosting</td></tr>
            <tr><td>Stripe</td><td>Billing contact + payment authorization</td><td>Payments</td></tr>
            <tr><td>Resend</td><td>Email addresses for transactional + marketing email</td><td>Email delivery</td></tr>
            <tr><td>Anthropic</td><td>Conversational data through AI agents (where applicable)</td><td>AI inference</td></tr>
            <tr><td>Twilio</td><td>Phone numbers for SMS (where SMS is provisioned)</td><td>SMS delivery</td></tr>
          </tbody>
        </table>
        <h3>4.2 What we do NOT do</h3>
        <ul>
          <li>We do not sell personal information in the conventional sense.</li>
          <li>We do not participate in real-time bidding ad exchanges with visitor data.</li>
          <li>We do not share personal information with social media for cross-site advertising unless you have opted in via our cookie banner.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'colorado-rights',
    number: '5',
    title: 'Your privacy rights — Colorado residents',
    content: (
      <>
        <CalloutCO>
          <p className="mb-3">
            The Colorado Privacy Act (C.R.S. § 6-1-1301 et seq., effective July 1, 2023) gives you
            specific rights over your personal data:
          </p>
          <ul className="space-y-1">
            <li>Right to access your personal data.</li>
            <li>Right to correct inaccurate personal data.</li>
            <li>Right to delete personal data (subject to limited exceptions).</li>
            <li>Right to data portability.</li>
            <li>Right to opt out of targeted advertising and the sale of personal data.</li>
            <li>Right to appeal a denied request (45-day response).</li>
          </ul>
          <p className="mt-3">
            <strong>How to exercise these rights — two methods, both available:</strong>
          </p>
          <ul className="space-y-1">
            <li>Email: privacy@peregrineio.com (subject line &quot;CPA Request&quot;).</li>
            <li>
              Web form:{' '}
              <a href="#privacy-request-form" className="text-cyan-700 underline">
                submit a privacy request
              </a>
              .
            </li>
          </ul>
          <p className="mt-3">
            We respond within <strong>30 days</strong> of receipt under C.R.S. § 6-1-1306, extendable
            by 45 days where reasonably necessary with notice.
          </p>
        </CalloutCO>
      </>
    ),
  },
  {
    id: 'texas-rights',
    number: '6',
    title: 'Your privacy rights — Texas residents',
    content: (
      <>
        <CalloutTX>
          <p className="mb-3">
            The Texas Data Privacy and Security Act (Tex. Bus. &amp; Com. Code § 541, effective July
            1, 2024) gives you specific rights over your personal data:
          </p>
          <ul className="space-y-1">
            <li>Right to confirm processing and access.</li>
            <li>Right to correct inaccuracies.</li>
            <li>Right to delete personal data.</li>
            <li>Right to data portability.</li>
            <li>Right to opt out of targeted advertising and the sale of personal data.</li>
            <li>Right to opt out of profiling for legally significant decisions.</li>
            <li>Right to appeal a denied request (60-day response).</li>
          </ul>
          <p className="mt-3"><strong>How to exercise these rights — two methods:</strong></p>
          <ul className="space-y-1">
            <li>Email: privacy@peregrineio.com (subject line &quot;TDPSA Request&quot;).</li>
            <li>
              Web form:{' '}
              <a href="#privacy-request-form" className="text-cyan-700 underline">
                submit a privacy request
              </a>
              .
            </li>
          </ul>
          <p className="mt-3">
            We respond within <strong>45 days</strong> of receipt under Tex. Bus. &amp; Com. Code §
            541.054.
          </p>
        </CalloutTX>
      </>
    ),
  },
  {
    id: 'gpc',
    number: '7',
    title: 'Global Privacy Control (GPC)',
    content: (
      <>
        <CalloutGPC>
          <p>
            We detect and honor GPC signals from your browser. When we detect a GPC signal, we treat
            it as an opt-out of sale and targeted advertising for that browser, automatically —
            without any further action from you.
          </p>
          <p className="mt-3">
            Honoring universal opt-out mechanisms (including GPC) is mandatory under the Colorado
            Privacy Act (C.R.S. § 6-1-1313 and 4 C.C.R. § 904-3, Part 5) as of July 1, 2024.
          </p>
          <p className="mt-3">
            <a
              href="https://globalprivacycontrol.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-700 underline"
            >
              Learn about GPC →
            </a>
          </p>
        </CalloutGPC>
      </>
    ),
  },
  {
    id: 'cookies',
    number: '8',
    title: 'Cookies and tracking technologies',
    content: (
      <>
        <p>
          We use cookies and similar technologies (local storage, web beacons) in three categories:
        </p>
        <table>
          <thead>
            <tr><th>Category</th><th>Purpose</th><th>Examples</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Necessary</strong></td>
              <td>Make the site work — security, session integrity, load balancing.</td>
              <td>Supabase auth, security tokens.</td>
            </tr>
            <tr>
              <td><strong>Analytics</strong></td>
              <td>Aggregate, non-identifying usage so we can fix what&apos;s broken.</td>
              <td>Off by default — opt-in required.</td>
            </tr>
            <tr>
              <td><strong>Marketing</strong></td>
              <td>Ad measurement and re-targeting.</td>
              <td>Only set if you opt in (Meta Pixel, Google Ads tags, etc.).</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-4">
          Cookie consent preferences are stored in a first-party cookie named <code>pio_consent</code>
          {' '}for 12 months. After 12 months we re-prompt.
        </p>
        <p className="mt-4">
          <ManageCookiesButton />
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    number: '9',
    title: 'Data retention',
    content: (
      <>
        <ul>
          <li>Contact form submissions that do not become a project: 24 months.</li>
          <li>Customer records and SLA documents: engagement duration plus 7 years (tax / statute of limitations).</li>
          <li>Operational data inside platforms we build for you: per your SLA. Default — exported to you and deleted from our systems within 90 days of termination.</li>
          <li>Email correspondence: 7 years.</li>
          <li>Website analytics: aggregated 26 months; raw IP / session data discarded after 90 days.</li>
          <li>Cookie consent records: 12 months.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'security',
    number: '10',
    title: 'Security',
    content: (
      <>
        <p>
          We use commercially reasonable administrative, technical, and physical safeguards. These
          include:
        </p>
        <ul>
          <li>TLS 1.3 encryption in transit.</li>
          <li>Encryption at rest for databases and backups.</li>
          <li>Role-based access controls and MFA for staff with access to customer data.</li>
          <li>Audit logging.</li>
          <li>Vendor security reviews.</li>
          <li>Annual security review.</li>
        </ul>
        <p>
          No system is 100% secure. If we experience a data breach affecting your personal
          information, we will notify you and applicable authorities within the timeframes required
          by law (Colorado: 30 days for breaches affecting 500+ residents under C.R.S. § 6-1-716;
          Texas: without unreasonable delay under Tex. Bus. &amp; Com. Code § 521.053).
        </p>
      </>
    ),
  },
  {
    id: 'international',
    number: '11',
    title: 'International transfers',
    content: (
      <>
        <p>
          Peregrine IO operates from the United States. Our processors are primarily U.S.-based but
          may store or process data in other regions per their own infrastructure. We currently do
          not offer services to users in the European Union or United Kingdom.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    number: '12',
    title: "Children's privacy",
    content: (
      <p>
        Peregrine IO&apos;s services are directed at businesses, not consumers. We do not knowingly
        collect personal information from anyone under 18. If you believe a child under 18 has
        submitted personal information to us, contact privacy@peregrineio.com and we will delete it
        promptly.
      </p>
    ),
  },
  {
    id: 'changes',
    number: '13',
    title: 'Changes to this policy',
    content: (
      <>
        <ul>
          <li>We will update the &quot;Last updated&quot; date at the top.</li>
          <li>For material changes, post a notice on our website 30 days before the change takes effect.</li>
          <li>For changes that affect how we use data you already gave us, give you an opportunity to opt out before the change applies retroactively.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'contact',
    number: '14',
    title: 'How to contact us',
    content: (
      <>
        <ul>
          <li>Email: privacy@peregrineio.com</li>
          <li>Colorado mail: [Aurora street address — TBD]</li>
          <li>Texas mail: 1919 Taylor St Ste F, Houston, TX 77007</li>
          <li>
            Web form:{' '}
            <Link href="#privacy-request-form" className="text-cyan-700 underline">
              submit a privacy request
            </Link>
          </li>
        </ul>
        <p>
          You may also contact the{' '}
          <a href="https://coag.gov/file-complaint" target="_blank" rel="noopener noreferrer" className="text-cyan-700 underline">
            Colorado Attorney General
          </a>{' '}
          or the{' '}
          <a href="https://www.texasattorneygeneral.gov/consumer-protection" target="_blank" rel="noopener noreferrer" className="text-cyan-700 underline">
            Texas Attorney General
          </a>{' '}
          if you believe we have not honored your rights.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="June 5, 2026"
      effective="June 5, 2026"
      sections={sections}
    >
      {/* Privacy request form (CPA + TDPSA submission method) */}
      <div id="privacy-request-form" className="mt-16 scroll-mt-[96px]">
        <h2
          className="font-display text-slate-900 pl-4 border-l-4 border-cyan-500"
          style={{ fontWeight: 700, fontSize: '28px', lineHeight: 1.2 }}
        >
          Submit a privacy request
        </h2>
        <p className="mt-4 text-slate-600 text-[15px] leading-relaxed">
          We will respond within 30 days for Colorado residents (CPA) and 45 days for Texas
          residents (TDPSA). You may also email{' '}
          <a href="mailto:privacy@peregrineio.com" className="text-cyan-700 underline">
            privacy@peregrineio.com
          </a>{' '}
          directly.
        </p>
        <div className="mt-6">
          <PrivacyRequestForm />
        </div>
      </div>
    </LegalPageLayout>
  );
}
