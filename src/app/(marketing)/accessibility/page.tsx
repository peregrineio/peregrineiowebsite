import { Metadata } from 'next';
import { LegalPageLayout, type LegalSection } from '@/components/legal/page-layout';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description:
    'Peregrine IO targets WCAG 2.1 Level AA across our public marketing pages, ops platform, and customer portal. Conformance status, known limitations, and how to report issues.',
  alternates: { canonical: 'https://peregrineio.com/accessibility' },
};

const sections: LegalSection[] = [
  {
    id: 'commitment',
    number: '1',
    title: 'Our commitment',
    content: (
      <div className="my-2 rounded-xl bg-cyan-50 border-l-[3px] border-cyan-500 p-5">
        <p className="text-slate-800 text-[15px] leading-relaxed">
          Peregrine IO targets <strong>WCAG 2.1 Level AA</strong> across our public marketing pages
          and the products we build for our clients (ops.peregrineio.com, portal.peregrineio.com).
          Accessibility is a shipping requirement, not a post-launch checklist.
        </p>
        <p className="mt-3 text-slate-800 text-[15px] leading-relaxed">
          We test with keyboard-only navigation, screen readers (VoiceOver and NVDA), and
          contrast/colorblind simulation tooling on every release.
        </p>
      </div>
    ),
  },
  {
    id: 'conformance',
    number: '2',
    title: 'Conformance status',
    content: (
      <>
        <p>
          The table below reflects our self-assessed conformance status. WCAG 2.1 AA self-assessment
          uses the W3C&apos;s WCAG Conformance Statement methodology.
        </p>
        <table>
          <thead>
            <tr>
              <th>Surface</th>
              <th>Status</th>
              <th>Last audited</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>peregrineio.com marketing pages</td>
              <td>Partial conformance (self-assessed)</td>
              <td>June 2026</td>
            </tr>
            <tr>
              <td>ops.peregrineio.com (Operations Platform)</td>
              <td>Partial conformance (self-assessed)</td>
              <td>June 2026</td>
            </tr>
            <tr>
              <td>portal.peregrineio.com (Customer Portal)</td>
              <td>Pending third-party audit</td>
              <td>Scheduled Q3 2026</td>
            </tr>
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: 'limitations',
    number: '3',
    title: 'Known limitations',
    content: (
      <ul>
        <li>
          Decorative gradient mesh elements use color cues that pass our contrast check but may
          render as low-contrast under custom OS color filters — target fix Q3 2026.
        </li>
        <li>
          PDF case-study downloads are remediated as we publish them; older PDFs may not be tagged
          per PDF/UA — target full remediation Q3 2026.
        </li>
        <li>
          Embedded third-party widgets (e.g., Stripe billing portal) inherit their providers&apos;
          accessibility status; we track and pressure vendors but cannot directly remediate.
        </li>
      </ul>
    ),
  },
  {
    id: 'assistive-tech',
    number: '4',
    title: 'Assistive technology compatibility',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-display text-slate-900" style={{ fontWeight: 600, fontSize: '17px' }}>
            Browsers
          </h3>
          <ul className="mt-3 space-y-1 text-slate-700 text-[14px] leading-relaxed">
            <li>· Chrome (latest two versions)</li>
            <li>· Safari (latest two versions)</li>
            <li>· Firefox (latest two versions)</li>
            <li>· Edge (latest two versions)</li>
          </ul>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-display text-slate-900" style={{ fontWeight: 600, fontSize: '17px' }}>
            Assistive tech tested
          </h3>
          <ul className="mt-3 space-y-1 text-slate-700 text-[14px] leading-relaxed">
            <li>· VoiceOver on macOS / iOS</li>
            <li>· NVDA on Windows</li>
            <li>· TalkBack on Android (in progress)</li>
            <li>· Keyboard-only navigation</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'reporting',
    number: '5',
    title: 'Reporting accessibility issues',
    content: (
      <div className="my-2 rounded-xl bg-cyan-50 border-l-[3px] border-cyan-500 p-5">
        <p className="text-slate-800 text-[15px] leading-relaxed">
          If you encounter an accessibility barrier, please tell us. We aim to acknowledge within{' '}
          <strong>2 business days</strong> and provide a remediation plan.
        </p>
        <ul className="mt-3 space-y-1 text-slate-800 text-[15px] leading-relaxed">
          <li>
            Email:{' '}
            <a href="mailto:accessibility@peregrineio.com" className="text-cyan-700 underline">
              accessibility@peregrineio.com
            </a>
          </li>
          <li>Phone: [TBD]</li>
        </ul>
        <p className="mt-3 text-slate-700 text-[14px] leading-relaxed">
          Please include the URL of the page, a description of the barrier, the assistive tech and
          browser you&apos;re using, and any screenshots or recordings that help us reproduce it.
        </p>
      </div>
    ),
  },
  {
    id: 'standards',
    number: '6',
    title: 'Standards referenced',
    content: (
      <ul>
        <li>WCAG 2.1 Level AA (W3C)</li>
        <li>ADA Title III — Public accommodations</li>
        <li>Section 508 (where we contract with federal-adjacent buyers)</li>
        <li>EN 301 549 (for European-facing portal modules — future)</li>
      </ul>
    ),
  },
];

export default function AccessibilityPage() {
  return (
    <LegalPageLayout
      eyebrow="ACCESSIBILITY"
      title="Accessibility statement"
      lastUpdated="June 5, 2026"
      effective="June 5, 2026"
      sections={sections}
    />
  );
}
