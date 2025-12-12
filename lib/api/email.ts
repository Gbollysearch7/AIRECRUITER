// Use dynamic import to avoid build-time initialization issues
import type { Resend } from 'resend';

// Lazily initialized Resend client
let resendClient: Resend | null = null;

async function getResendClient(): Promise<Resend> {
  if (!resendClient) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }
    // Dynamic import to avoid build-time initialization
    const { Resend } = await import('resend');
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export interface EmailParams {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
  cc?: string[];
  bcc?: string[];
  attachments?: Array<{
    filename: string;
    content: Buffer | string;
    contentType?: string;
  }>;
  tags?: Array<{
    name: string;
    value: string;
  }>;
}

export interface EmailResponse {
  success: boolean;
  id?: string;
  error?: string;
}

export interface BulkEmailParams {
  emails: EmailParams[];
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  html: string;
  variables: string[];
}

// Default from email - should be configured in env
const DEFAULT_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Talist <noreply@talist.ai>';

/**
 * Send a single email using Resend
 */
export async function sendEmail(params: EmailParams): Promise<EmailResponse> {
  try {
    const resend = await getResendClient();
    const { data, error } = await resend.emails.send({
      from: params.from || DEFAULT_FROM_EMAIL,
      to: Array.isArray(params.to) ? params.to : [params.to],
      subject: params.subject,
      html: params.html,
      text: params.text,
      replyTo: params.replyTo,
      cc: params.cc,
      bcc: params.bcc,
      attachments: params.attachments?.map((att) => ({
        filename: att.filename,
        content: att.content,
      })),
      tags: params.tags,
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (err) {
    console.error('Email send error:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to send email',
    };
  }
}

/**
 * Send bulk emails using Resend batch API
 */
export async function sendBulkEmails(params: BulkEmailParams): Promise<{
  success: boolean;
  results: EmailResponse[];
  error?: string;
}> {
  try {
    const emailRequests = params.emails.map((email) => ({
      from: email.from || DEFAULT_FROM_EMAIL,
      to: Array.isArray(email.to) ? email.to : [email.to],
      subject: email.subject,
      html: email.html,
      text: email.text,
      replyTo: email.replyTo,
      tags: email.tags,
    }));

    const resend = await getResendClient();
    const { data, error } = await resend.batch.send(emailRequests);

    if (error) {
      console.error('Resend batch error:', error);
      return { success: false, results: [], error: error.message };
    }

    const results: EmailResponse[] = (data?.data || []).map((result) => ({
      success: true,
      id: result.id,
    }));

    return { success: true, results };
  } catch (err) {
    console.error('Bulk email send error:', err);
    return {
      success: false,
      results: [],
      error: err instanceof Error ? err.message : 'Failed to send bulk emails',
    };
  }
}

/**
 * Replace template variables in email content
 */
export function parseEmailTemplate(
  template: string,
  variables: Record<string, string>
): string {
  let parsed = template;

  Object.entries(variables).forEach(([key, value]) => {
    // Replace {{variable}} and {{ variable }} formats
    const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'g');
    parsed = parsed.replace(regex, value);
  });

  return parsed;
}

/**
 * Create a personalized email from a template
 */
export function createPersonalizedEmail(
  template: { subject: string; html: string; text?: string },
  candidate: {
    firstName?: string;
    lastName?: string;
    name?: string;
    email: string;
    company?: string;
    title?: string;
  },
  customVariables?: Record<string, string>
): EmailParams {
  const variables: Record<string, string> = {
    firstName: candidate.firstName || candidate.name?.split(' ')[0] || 'there',
    lastName: candidate.lastName || candidate.name?.split(' ').slice(1).join(' ') || '',
    name: candidate.name || `${candidate.firstName || ''} ${candidate.lastName || ''}`.trim() || 'there',
    email: candidate.email,
    company: candidate.company || 'your company',
    title: candidate.title || 'your role',
    ...customVariables,
  };

  return {
    to: candidate.email,
    subject: parseEmailTemplate(template.subject, variables),
    html: parseEmailTemplate(template.html, variables),
    text: template.text ? parseEmailTemplate(template.text, variables) : undefined,
    tags: [
      { name: 'type', value: 'outreach' },
      { name: 'candidate', value: candidate.email },
    ],
  };
}

/**
 * Email templates for common outreach scenarios
 */
export const emailTemplates = {
  initialOutreach: {
    id: 'initial-outreach',
    name: 'Initial Outreach',
    subject: 'Exciting opportunity at {{companyName}} - {{jobTitle}}',
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <p>Hi {{firstName}},</p>

  <p>I came across your profile and was impressed by your experience as a {{title}} at {{company}}. Your background aligns well with an exciting opportunity we have at {{companyName}}.</p>

  <p>We're looking for a <strong>{{jobTitle}}</strong> to join our team. Given your expertise, I thought you might be interested in learning more.</p>

  <p>Would you be open to a brief conversation to explore this opportunity?</p>

  <p>Best regards,<br>
  {{recruiterName}}<br>
  {{companyName}}</p>
</body>
</html>
    `,
    variables: ['firstName', 'title', 'company', 'companyName', 'jobTitle', 'recruiterName'],
  },

  followUp: {
    id: 'follow-up',
    name: 'Follow Up',
    subject: 'Following up - {{jobTitle}} opportunity',
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <p>Hi {{firstName}},</p>

  <p>I wanted to follow up on my previous message about the {{jobTitle}} position at {{companyName}}.</p>

  <p>I understand you're likely busy, but I believe this could be a great fit for your career goals. The role offers:</p>

  <ul>
    <li>Competitive compensation</li>
    <li>Remote-friendly work environment</li>
    <li>Opportunity to work on cutting-edge projects</li>
  </ul>

  <p>Would you have 15 minutes this week for a quick chat?</p>

  <p>Best,<br>
  {{recruiterName}}</p>
</body>
</html>
    `,
    variables: ['firstName', 'jobTitle', 'companyName', 'recruiterName'],
  },

  interviewInvite: {
    id: 'interview-invite',
    name: 'Interview Invitation',
    subject: 'Interview invitation - {{jobTitle}} at {{companyName}}',
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <p>Hi {{firstName}},</p>

  <p>Thank you for your interest in the {{jobTitle}} position at {{companyName}}. We were impressed with your background and would like to invite you for an interview.</p>

  <p><strong>Interview Details:</strong></p>
  <ul>
    <li><strong>Position:</strong> {{jobTitle}}</li>
    <li><strong>Format:</strong> {{interviewFormat}}</li>
    <li><strong>Duration:</strong> {{duration}}</li>
  </ul>

  <p>Please reply to this email with your availability for the next week, and we'll send you a calendar invite.</p>

  <p>Looking forward to speaking with you!</p>

  <p>Best regards,<br>
  {{recruiterName}}<br>
  {{companyName}}</p>
</body>
</html>
    `,
    variables: ['firstName', 'jobTitle', 'companyName', 'interviewFormat', 'duration', 'recruiterName'],
  },
};
