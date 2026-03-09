import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { questionnaireSchema, QuestionnaireFormData } from '@/lib/validations';
import { ZodError } from 'zod';

// Initialize Resend (will be undefined if API key is missing)
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

// Team email address
const TEAM_EMAIL = process.env.TEAM_EMAIL || 'contact@peregrineio.com';

// Industry display names
const industryNames: Record<string, string> = {
  hvac: 'HVAC',
  plumbing: 'Plumbing',
  electrical: 'Electrical',
  landscaping: 'Landscaping',
  cleaning: 'Cleaning Services',
  'pest-control': 'Pest Control',
  roofing: 'Roofing',
  'general-contractor': 'General Contractor',
  'home-services': 'Home Services',
  automotive: 'Automotive',
  healthcare: 'Healthcare',
  legal: 'Legal Services',
  accounting: 'Accounting',
  'real-estate': 'Real Estate',
  consulting: 'Consulting',
  'e-commerce': 'E-commerce',
  'fitness-wellness': 'Fitness & Wellness',
  restaurant: 'Restaurant/Food Service',
  'salon-spa': 'Salon/Spa',
  photography: 'Photography/Videography',
  other: 'Other',
};

// Team size display names
const teamSizeNames: Record<string, string> = {
  '1': 'Just me (1)',
  '2-5': '2-5 employees',
  '6-10': '6-10 employees',
  '11-25': '11-25 employees',
  '26-50': '26-50 employees',
  '51-100': '51-100 employees',
  '100+': '100+ employees',
};

// Revenue display names
const revenueNames: Record<string, string> = {
  'pre-revenue': 'Pre-revenue / Just starting',
  'under-100k': 'Under $100,000',
  '100k-250k': '$100,000 - $250,000',
  '250k-500k': '$250,000 - $500,000',
  '500k-1m': '$500,000 - $1 million',
  '1m-5m': '$1 million - $5 million',
  '5m-10m': '$5 million - $10 million',
  '10m+': '$10 million+',
};

// Timeline display names
const timelineNames: Record<string, string> = {
  'asap': 'ASAP - As soon as possible',
  '1-2-months': 'Within 1-2 months',
  '3-4-months': 'Within 3-4 months',
  '6-months': 'Within 6 months',
  'exploring': 'Just exploring options',
};

// Budget display names
const budgetNames: Record<string, string> = {
  'under-10k': 'Under $10,000',
  '10k-25k': '$10,000 - $25,000',
  '25k-50k': '$25,000 - $50,000',
  '50k-100k': '$50,000 - $100,000',
  '100k-plus': '$100,000+',
  'not-sure': 'Not sure yet',
};

// Monthly subscription display names
const monthlyNames: Record<string, string> = {
  'under-500': 'Under $500/month',
  '500-1000': '$500 - $1,000/month',
  '1000-2500': '$1,000 - $2,500/month',
  '2500-5000': '$2,500 - $5,000/month',
  '5000-plus': '$5,000+/month',
  'not-sure': 'Not sure yet',
};

// Best time to call display names
const bestTimeNames: Record<string, string> = {
  'morning': 'Morning (9am - 12pm)',
  'afternoon': 'Afternoon (12pm - 5pm)',
  'evening': 'Evening (5pm - 8pm)',
  'anytime': 'Anytime',
};

// Referral source display names
const referralNames: Record<string, string> = {
  'google': 'Google Search',
  'social-media': 'Social Media',
  'referral': 'Referral from a friend/colleague',
  'linkedin': 'LinkedIn',
  'podcast': 'Podcast',
  'blog': 'Blog/Article',
  'other': 'Other',
};

function formatArrayItems(items: string[]): string {
  if (!items || items.length === 0) return 'None selected';
  return items.map(item => `<li>${item}</li>`).join('');
}

function generateTeamEmailHtml(data: QuestionnaireFormData): string {
  const { businessBasics, currentSituation, platformNeeds, featurePriorities, integrations, timelineBudget, contactInfo } = data;

  const industryDisplay = businessBasics.industry === 'other'
    ? businessBasics.otherIndustry || 'Other (not specified)'
    : industryNames[businessBasics.industry] || businessBasics.industry;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Project Inquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 700px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #0066FF, #0052CC); padding: 30px; border-radius: 12px 12px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 24px;">New Project Inquiry</h1>
    <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">from ${contactInfo.firstName} ${contactInfo.lastName} at ${businessBasics.companyName}</p>
  </div>

  <div style="border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; padding: 30px; background: #fff;">

    <!-- Contact Info (Priority) -->
    <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #0066FF;">
      <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #0066FF;">Contact Information</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 5px 0; font-weight: 600; width: 140px;">Name:</td>
          <td style="padding: 5px 0;">${contactInfo.firstName} ${contactInfo.lastName}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Email:</td>
          <td style="padding: 5px 0;"><a href="mailto:${contactInfo.email}" style="color: #0066FF;">${contactInfo.email}</a></td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Phone:</td>
          <td style="padding: 5px 0;"><a href="tel:${contactInfo.phone}" style="color: #0066FF;">${contactInfo.phone}</a></td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Best Time to Call:</td>
          <td style="padding: 5px 0;">${bestTimeNames[contactInfo.bestTimeToCall] || contactInfo.bestTimeToCall}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Referral Source:</td>
          <td style="padding: 5px 0;">${referralNames[contactInfo.howDidYouHear] || contactInfo.howDidYouHear}</td>
        </tr>
      </table>
    </div>

    <!-- Business Basics -->
    <div style="margin-bottom: 25px;">
      <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #1a1a1a; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Business Basics</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 5px 0; font-weight: 600; width: 140px;">Company:</td>
          <td style="padding: 5px 0;">${businessBasics.companyName}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Industry:</td>
          <td style="padding: 5px 0;">${industryDisplay}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Team Size:</td>
          <td style="padding: 5px 0;">${teamSizeNames[businessBasics.teamSize] || businessBasics.teamSize}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Annual Revenue:</td>
          <td style="padding: 5px 0;">${revenueNames[businessBasics.annualRevenue] || businessBasics.annualRevenue}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Location:</td>
          <td style="padding: 5px 0;">${businessBasics.location}</td>
        </tr>
        ${businessBasics.websiteUrl ? `
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Website:</td>
          <td style="padding: 5px 0;"><a href="${businessBasics.websiteUrl}" style="color: #0066FF;">${businessBasics.websiteUrl}</a></td>
        </tr>
        ` : ''}
      </table>
    </div>

    <!-- Current Situation -->
    <div style="margin-bottom: 25px;">
      <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #1a1a1a; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Current Situation</h2>

      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Current Tools:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(currentSituation.currentTools)}
        ${currentSituation.otherCurrentTools ? `<li>Other: ${currentSituation.otherCurrentTools}</li>` : ''}
      </ul>

      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Pain Points:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(currentSituation.painPoints)}
        ${currentSituation.otherPainPoints ? `<li>Other: ${currentSituation.otherPainPoints}</li>` : ''}
      </ul>

      ${currentSituation.whatsWorking ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">What's Working:</h3>
      <p style="margin: 0 0 15px 0; padding: 10px; background: #f0fdf4; border-radius: 6px;">${currentSituation.whatsWorking}</p>
      ` : ''}

      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">What's Not Working:</h3>
      <p style="margin: 0; padding: 10px; background: #fef2f2; border-radius: 6px;">${currentSituation.whatsNotWorking}</p>
    </div>

    <!-- Platform Needs -->
    <div style="margin-bottom: 25px;">
      <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #1a1a1a; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Platform Needs</h2>
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Selected Platforms:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(platformNeeds.platforms)}
      </ul>

      ${featurePriorities.crmFeatures.length > 0 ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">CRM Features:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(featurePriorities.crmFeatures)}
      </ul>
      ` : ''}

      ${featurePriorities.portalFeatures.length > 0 ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Portal Features:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(featurePriorities.portalFeatures)}
      </ul>
      ` : ''}

      ${featurePriorities.websiteFeatures.length > 0 ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Website Features:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(featurePriorities.websiteFeatures)}
      </ul>
      ` : ''}
    </div>

    <!-- Integrations -->
    <div style="margin-bottom: 25px;">
      <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #1a1a1a; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Integrations</h2>

      ${integrations.accounting.length > 0 ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Accounting:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(integrations.accounting)}
        ${integrations.accountingOther ? `<li>Other: ${integrations.accountingOther}</li>` : ''}
      </ul>
      ` : ''}

      ${integrations.paymentProcessing.length > 0 ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Payment Processing:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(integrations.paymentProcessing)}
        ${integrations.paymentProcessingOther ? `<li>Other: ${integrations.paymentProcessingOther}</li>` : ''}
      </ul>
      ` : ''}

      ${integrations.emailMarketing.length > 0 ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Email Marketing:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(integrations.emailMarketing)}
        ${integrations.emailMarketingOther ? `<li>Other: ${integrations.emailMarketingOther}</li>` : ''}
      </ul>
      ` : ''}

      ${integrations.communication.length > 0 ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Communication:</h3>
      <ul style="margin: 0 0 15px 20px; padding: 0;">
        ${formatArrayItems(integrations.communication)}
        ${integrations.communicationOther ? `<li>Other: ${integrations.communicationOther}</li>` : ''}
      </ul>
      ` : ''}

      ${integrations.otherTools ? `
      <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #4b5563;">Other Tools:</h3>
      <p style="margin: 0; padding: 10px; background: #f8fafc; border-radius: 6px;">${integrations.otherTools}</p>
      ` : ''}
    </div>

    <!-- Timeline & Budget -->
    <div style="background: #fffbeb; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b;">
      <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #1a1a1a;">Timeline & Budget</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 5px 0; font-weight: 600; width: 140px;">Timeline:</td>
          <td style="padding: 5px 0;">${timelineNames[timelineBudget.desiredTimeline] || timelineBudget.desiredTimeline}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Budget Range:</td>
          <td style="padding: 5px 0;">${budgetNames[timelineBudget.budgetRange] || timelineBudget.budgetRange}</td>
        </tr>
        <tr>
          <td style="padding: 5px 0; font-weight: 600;">Monthly Budget:</td>
          <td style="padding: 5px 0;">${monthlyNames[timelineBudget.monthlySubscription] || timelineBudget.monthlySubscription}</td>
        </tr>
      </table>
    </div>

  </div>

  <div style="text-align: center; padding: 20px; color: #6b7280; font-size: 12px;">
    <p>This inquiry was submitted via the Peregrine IO website questionnaire.</p>
  </div>
</body>
</html>
  `;
}

function generateConfirmationEmailHtml(data: QuestionnaireFormData): string {
  const { businessBasics, contactInfo } = data;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>We received your project inquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">

  <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">

    <!-- Header -->
    <div style="background: linear-gradient(135deg, #0066FF, #0052CC); padding: 40px 30px; text-align: center;">
      <h1 style="color: white; margin: 0; font-size: 28px;">Thanks for reaching out!</h1>
      <p style="color: rgba(255,255,255,0.9); margin: 15px 0 0 0; font-size: 16px;">We've received your project inquiry</p>
    </div>

    <!-- Body -->
    <div style="padding: 30px;">

      <p style="font-size: 16px; margin: 0 0 20px 0;">
        Hi ${contactInfo.firstName},
      </p>

      <p style="font-size: 16px; margin: 0 0 20px 0;">
        Thank you for taking the time to tell us about <strong>${businessBasics.companyName}</strong> and your project needs. We're excited to learn more about how we can help you build something great.
      </p>

      <!-- What happens next -->
      <div style="background: #f8fafc; border-radius: 8px; padding: 25px; margin: 25px 0;">
        <h2 style="margin: 0 0 20px 0; font-size: 18px; color: #1a1a1a;">What happens next?</h2>

        <div style="display: flex; align-items: flex-start; margin-bottom: 15px;">
          <div style="width: 32px; height: 32px; background: #0066FF; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px; flex-shrink: 0;">1</div>
          <div style="margin-left: 15px;">
            <h3 style="margin: 0 0 5px 0; font-size: 16px; font-weight: 600;">Within 24 hours</h3>
            <p style="margin: 0; color: #6b7280; font-size: 14px;">We'll review your responses and prepare preliminary recommendations.</p>
          </div>
        </div>

        <div style="display: flex; align-items: flex-start; margin-bottom: 15px;">
          <div style="width: 32px; height: 32px; background: #0066FF; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px; flex-shrink: 0;">2</div>
          <div style="margin-left: 15px;">
            <h3 style="margin: 0 0 5px 0; font-size: 16px; font-weight: 600;">Within 48 hours</h3>
            <p style="margin: 0; color: #6b7280; font-size: 14px;">We'll reach out to schedule a 30-minute discovery call to discuss your needs in detail.</p>
          </div>
        </div>

        <div style="display: flex; align-items: flex-start;">
          <div style="width: 32px; height: 32px; background: #0066FF; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px; flex-shrink: 0;">3</div>
          <div style="margin-left: 15px;">
            <h3 style="margin: 0 0 5px 0; font-size: 16px; font-weight: 600;">After the call</h3>
            <p style="margin: 0; color: #6b7280; font-size: 14px;">We'll prepare a detailed quote and project timeline tailored to your needs.</p>
          </div>
        </div>
      </div>

      <p style="font-size: 16px; margin: 0 0 20px 0;">
        In the meantime, feel free to explore our work and learn more about our process:
      </p>

      <div style="text-align: center; margin: 25px 0;">
        <a href="https://peregrineio.com/work" style="display: inline-block; background: #0066FF; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin: 5px;">View Our Work</a>
        <a href="https://peregrineio.com/process" style="display: inline-block; background: white; color: #0066FF; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; border: 2px solid #0066FF; margin: 5px;">Our Process</a>
      </div>

      <p style="font-size: 16px; margin: 25px 0 0 0;">
        We look forward to speaking with you soon!
      </p>

      <p style="font-size: 16px; margin: 20px 0 0 0;">
        Best regards,<br>
        <strong>The Peregrine IO Team</strong>
      </p>

    </div>

    <!-- Footer -->
    <div style="background: #f8fafc; padding: 20px 30px; border-top: 1px solid #e5e7eb;">
      <p style="margin: 0; color: #6b7280; font-size: 14px; text-align: center;">
        Have questions? Reply to this email or reach us at <a href="mailto:contact@peregrineio.com" style="color: #0066FF;">contact@peregrineio.com</a>
      </p>
    </div>

  </div>

  <div style="text-align: center; padding: 20px; color: #9ca3af; font-size: 12px;">
    <p style="margin: 0;">Peregrine IO - Custom Software Development</p>
    <p style="margin: 5px 0 0 0;">Houston, Texas</p>
  </div>

</body>
</html>
  `;
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      return NextResponse.json(
        { success: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }

    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Request body is required' },
        { status: 400 }
      );
    }

    // Validate data with Zod
    let validatedData: QuestionnaireFormData;
    try {
      validatedData = questionnaireSchema.parse(body);
    } catch (error) {
      if (error instanceof ZodError) {
        // Zod v4 uses 'issues' instead of 'errors'
        const issues = 'issues' in error ? error.issues : [];
        const errorMessages = (issues as Array<{ message: string }>).map((e) => e.message).join(', ');
        console.error('Validation error:', errorMessages);
        return NextResponse.json(
          {
            success: false,
            error: 'Invalid form data',
            details: issues
          },
          { status: 400 }
        );
      }
      throw error;
    }

    // Check if Resend is configured
    if (!resend) {
      console.warn('RESEND_API_KEY not configured. Emails will not be sent.');
      // In development, we might want to still return success
      // In production, you might want to fail
      console.log('Form data received (emails not sent):', JSON.stringify(validatedData, null, 2));

      return NextResponse.json({
        success: true,
        message: 'Application submitted successfully (email service not configured)',
      });
    }

    // Track email sending results
    let teamEmailSent = false;
    let confirmationEmailSent = false;

    // Send notification email to team
    try {
      await resend.emails.send({
        from: 'Peregrine IO <noreply@peregrineio.com>',
        to: TEAM_EMAIL,
        subject: `New Project Inquiry: ${validatedData.businessBasics.companyName}`,
        html: generateTeamEmailHtml(validatedData),
      });
      teamEmailSent = true;
      console.log('Team notification email sent successfully');
    } catch (emailError) {
      console.error('Failed to send team notification email:', emailError);

      // Check if this is a Resend service error
      if (emailError instanceof Error && emailError.message.includes('Resend')) {
        return NextResponse.json(
          { success: false, error: 'Email service temporarily unavailable. Please try again later.' },
          { status: 503 }
        );
      }
      // Continue to try sending confirmation email even if team email fails
    }

    // Send confirmation email to user
    try {
      await resend.emails.send({
        from: 'Peregrine IO <noreply@peregrineio.com>',
        to: validatedData.contactInfo.email,
        subject: 'We received your project inquiry - Peregrine IO',
        html: generateConfirmationEmailHtml(validatedData),
      });
      confirmationEmailSent = true;
      console.log('Confirmation email sent to:', validatedData.contactInfo.email);
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
      // Don't fail the entire request if confirmation email fails
    }

    // If neither email was sent, return a warning
    if (!teamEmailSent && !confirmationEmailSent) {
      return NextResponse.json({
        success: true,
        message: 'Application received, but email notifications could not be sent. We will still process your inquiry.',
        warning: 'Email delivery failed'
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully',
    });

  } catch (error) {
    console.error('Questionnaire submission error:', error);

    // Handle specific error types
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { success: false, error: 'Invalid request format' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'An unexpected error occurred. Please try again.'
      },
      { status: 500 }
    );
  }
}
