import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ZodError } from 'zod';
import { privacyRequestSchema, type PrivacyRequestData } from '@/lib/validations';
import { getServiceSupabase } from '@/lib/supabase';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const PRIVACY_EMAIL = process.env.PRIVACY_EMAIL ?? 'privacy@peregrineio.com';
const FROM_EMAIL = process.env.FROM_EMAIL ?? 'Peregrine IO <noreply@peregrineio.com>';

const requestTypeLabel: Record<PrivacyRequestData['requestType'], string> = {
  access: 'Access my data',
  correct: 'Correct my data',
  delete: 'Delete my data',
  port: 'Port my data',
  'opt-out-sale': 'Opt out of data sales',
  'opt-out-targeted-ads': 'Opt out of targeted advertising',
};

const stateLabel: Record<PrivacyRequestData['state'], string> = {
  CO: 'Colorado',
  TX: 'Texas',
  other: 'Other',
};

const escape = (s: string | undefined) =>
  (s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c,
  );

function deadlineFor(state: PrivacyRequestData['state']): '30 days' | '45 days' {
  return state === 'CO' ? '30 days' : '45 days';
}

function teamHtml(data: PrivacyRequestData) {
  return `<!doctype html><html><body style="font-family:Inter,Arial,sans-serif;background:#F8FAFC;padding:24px;color:#0F172A">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden">
      <div style="background:linear-gradient(135deg,#06B6D4,#0891B2);padding:24px;color:#FFFFFF">
        <h1 style="margin:0;font-size:20px">New Privacy Request</h1>
        <p style="margin:6px 0 0;opacity:0.9">${escape(stateLabel[data.state])} · ${escape(requestTypeLabel[data.requestType])}</p>
      </div>
      <div style="padding:20px">
        <p><strong>Requester email:</strong> ${escape(data.email)}</p>
        <p><strong>State:</strong> ${escape(stateLabel[data.state])}</p>
        <p><strong>Request type:</strong> ${escape(requestTypeLabel[data.requestType])}</p>
        <p><strong>Response deadline:</strong> ${deadlineFor(data.state)}</p>
        ${data.details ? `<p><strong>Details:</strong></p><p style="white-space:pre-wrap;background:#F8FAFC;padding:12px;border-radius:8px;border:1px solid #E2E8F0">${escape(data.details)}</p>` : ''}
      </div>
    </div>
  </body></html>`;
}

function confirmationHtml(data: PrivacyRequestData) {
  const deadline = deadlineFor(data.state);
  const jurisdiction = data.state === 'CO' ? 'Colorado Privacy Act' : data.state === 'TX' ? 'Texas Data Privacy and Security Act' : 'applicable state law';
  return `<!doctype html><html><body style="font-family:Inter,Arial,sans-serif;background:#F8FAFC;padding:24px;color:#0F172A">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden">
      <div style="background:linear-gradient(135deg,#06B6D4,#0891B2);padding:24px;color:#FFFFFF;text-align:center">
        <h1 style="margin:0;font-size:22px">We received your privacy request.</h1>
      </div>
      <div style="padding:24px">
        <p>Thanks for submitting your <strong>${escape(requestTypeLabel[data.requestType])}</strong> request.</p>
        <p>We respond within <strong>${deadline}</strong> per ${jurisdiction} requirements. You may receive a verification step from us before we fulfill the request — that's a legal requirement to make sure we're not handing your data to someone else.</p>
        <p>Questions: <a href="mailto:privacy@peregrineio.com" style="color:#0891B2">privacy@peregrineio.com</a></p>
      </div>
    </div>
  </body></html>`;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request body' }, { status: 400 });
  }

  let data: PrivacyRequestData;
  try {
    data = privacyRequestSchema.parse(body);
  } catch (err) {
    if (err instanceof ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid form data', details: 'issues' in err ? err.issues : [] },
        { status: 400 },
      );
    }
    return NextResponse.json({ success: false, error: 'Validation failed' }, { status: 400 });
  }

  // Best-effort Supabase insert (skipped silently if env not configured)
  const supabase = getServiceSupabase();
  if (supabase) {
    try {
      const { error } = await supabase.from('data_rights_requests').insert({
        requester_email: data.email,
        request_type: data.requestType,
        state: data.state,
        details: data.details ?? null,
        status: 'pending',
      });
      if (error) console.error('[privacy-request] supabase insert error', error);
    } catch (err) {
      console.error('[privacy-request] supabase write failed', err);
    }
  } else {
    console.warn('[privacy-request] Supabase env missing — request will only generate emails');
  }

  // Send notification + confirmation emails
  if (resend) {
    try {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: PRIVACY_EMAIL,
        subject: `Privacy request (${stateLabel[data.state]}): ${requestTypeLabel[data.requestType]}`,
        html: teamHtml(data),
        replyTo: data.email,
      });
    } catch (err) {
      console.error('[privacy-request] team email failed', err);
    }
    try {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: data.email,
        subject: 'We received your privacy request',
        html: confirmationHtml(data),
      });
    } catch (err) {
      console.error('[privacy-request] confirmation email failed', err);
    }
  } else {
    console.warn('[privacy-request] Resend env missing — emails not sent');
  }

  return NextResponse.json({
    success: true,
    responseDeadline: deadlineFor(data.state),
  });
}
