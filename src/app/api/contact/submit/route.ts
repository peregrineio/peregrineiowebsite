import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ZodError } from 'zod';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const TEAM_EMAIL = process.env.TEAM_EMAIL ?? 'admin@peregrineio.com';
const FROM_EMAIL = process.env.FROM_EMAIL ?? 'Peregrine IO <noreply@peregrineio.com>';

const industryLabel: Record<string, string> = {
  'carpet-floor-care': 'Carpet & Floor Care',
  'lawn-landscape': 'Lawn & Landscape',
  hvac: 'HVAC',
  automotive: 'Automotive',
  'tax-accounting': 'Tax / Accounting',
  other: 'Other',
};

const budgetLabel: Record<string, string> = {
  'under-5k': 'Under $5K setup',
  '5k-15k': '$5K – $15K',
  '15k-50k': '$15K – $50K',
  '50k-plus': '$50K+',
  'not-sure': 'Not sure yet',
};

const tierLabel: Record<string, string> = {
  marketing: 'Marketing Care',
  platform: 'Platform Build',
  fullstack: 'Full Stack',
};

const escape = (s: string | undefined) =>
  (s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c,
  );

function teamEmailHtml(data: ContactFormData) {
  const industry = industryLabel[data.industry] ?? data.industry;
  const budget = budgetLabel[data.budgetRange] ?? data.budgetRange;
  const tier = data.tier ? tierLabel[data.tier] ?? data.tier : null;
  return `<!doctype html><html><body style="font-family:-apple-system,BlinkMacSystemFont,Inter,Arial,sans-serif;background:#F8FAFC;margin:0;padding:24px;color:#0F172A">
  <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0">
    <div style="background:linear-gradient(135deg,#06B6D4,#0891B2);padding:28px;color:#FFFFFF">
      <h1 style="margin:0;font-size:22px">New Project Inquiry</h1>
      <p style="margin:6px 0 0;opacity:0.9">from ${escape(data.name)} at ${escape(data.businessName)}</p>
    </div>
    <div style="padding:24px">
      ${tier ? `<div style="background:#ECFEFF;border-left:3px solid #06B6D4;padding:12px 16px;border-radius:8px;margin-bottom:18px"><strong>Selected tier:</strong> ${escape(tier)}</div>` : ''}
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:6px 0;font-weight:600;width:160px">Name:</td><td>${escape(data.name)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600">Email:</td><td><a href="mailto:${escape(data.email)}" style="color:#0891B2">${escape(data.email)}</a></td></tr>
        ${data.phone ? `<tr><td style="padding:6px 0;font-weight:600">Phone:</td><td>${escape(data.phone)}</td></tr>` : ''}
        <tr><td style="padding:6px 0;font-weight:600">Business:</td><td>${escape(data.businessName)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600">Industry:</td><td>${escape(industry)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600">Budget range:</td><td>${escape(budget)}</td></tr>
      </table>
      <h2 style="margin:24px 0 8px;font-size:16px">Message</h2>
      <p style="white-space:pre-wrap;background:#F8FAFC;padding:14px 16px;border-radius:8px;border:1px solid #E2E8F0">${escape(data.message)}</p>
      <div style="margin-top:24px;background:#ECFEFF;border-left:3px solid #06B6D4;padding:12px 16px;border-radius:8px">
        <strong>TCPA consent:</strong> ✓ Confirmed at submission time.
      </div>
    </div>
    <div style="padding:16px 24px;border-top:1px solid #E2E8F0;color:#64748B;font-size:12px">Submitted via peregrineio.com /contact</div>
  </div>
</body></html>`;
}

function confirmationEmailHtml(data: ContactFormData) {
  return `<!doctype html><html><body style="font-family:-apple-system,BlinkMacSystemFont,Inter,Arial,sans-serif;background:#F8FAFC;margin:0;padding:24px;color:#0F172A">
  <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0">
    <div style="background:linear-gradient(135deg,#06B6D4,#0891B2);padding:32px;color:#FFFFFF;text-align:center">
      <h1 style="margin:0;font-size:24px">We got your inquiry.</h1>
      <p style="margin:8px 0 0;opacity:0.9">A real human at Peregrine IO will read it.</p>
    </div>
    <div style="padding:28px">
      <p style="margin:0 0 14px">Hi ${escape(data.name)},</p>
      <p style="margin:0 0 14px">Thanks for telling us about <strong>${escape(data.businessName)}</strong>. We'll review your message and reply within <strong>48 business hours</strong> with next steps or follow-up questions.</p>
      <h2 style="margin:22px 0 10px;font-size:16px">While you wait</h2>
      <ul style="padding-left:18px;margin:0 0 16px;line-height:1.6">
        <li><a href="https://peregrineio.com/case-studies" style="color:#0891B2">Read case studies</a> from operators we ship with.</li>
        <li><a href="https://peregrineio.com/services" style="color:#0891B2">Browse services &amp; pricing.</a></li>
        <li><a href="https://peregrineio.com/guarantee" style="color:#0891B2">Read the 30-day guarantee terms.</a></li>
      </ul>
      <p style="margin:18px 0 0">— The Peregrine IO team</p>
    </div>
    <div style="padding:16px 28px;border-top:1px solid #E2E8F0;color:#64748B;font-size:12px;line-height:1.5">
      Aurora, CO Office — [Address TBD], Aurora, CO 80012<br/>
      Houston, TX Office — 1919 Taylor St Ste F, Houston, TX 77007
    </div>
  </div>
</body></html>`;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request body' }, { status: 400 });
  }

  let data: ContactFormData;
  try {
    data = contactFormSchema.parse(body);
  } catch (err) {
    if (err instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid form data',
          details: 'issues' in err ? err.issues : [],
        },
        { status: 400 },
      );
    }
    return NextResponse.json({ success: false, error: 'Validation failed' }, { status: 400 });
  }

  // Server-side TCPA enforcement (Reg 6)
  if (data.tcpaConsent !== true) {
    return NextResponse.json(
      { success: false, error: 'Communications consent is required' },
      { status: 400 },
    );
  }

  if (!resend) {
    console.warn('[contact/submit] RESEND_API_KEY missing — accepting submission without email.');
    return NextResponse.json({ success: true, message: 'Submission received (email service not configured).' });
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: TEAM_EMAIL,
      subject: `New Project Inquiry: ${data.businessName}`,
      html: teamEmailHtml(data),
      replyTo: data.email,
    });
  } catch (err) {
    console.error('[contact/submit] team email failed', err);
    return NextResponse.json(
      { success: false, error: 'Email service temporarily unavailable' },
      { status: 503 },
    );
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: data.email,
      subject: 'We received your project inquiry — Peregrine IO',
      html: confirmationEmailHtml(data),
    });
  } catch (err) {
    console.error('[contact/submit] confirmation email failed', err);
    // Don't fail the whole request — the team got it.
  }

  return NextResponse.json({ success: true });
}
