import { NextRequest, NextResponse } from 'next/server';
import { sendEmail, sendBulkEmails, createPersonalizedEmail, EmailParams } from '@/lib/api/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, ...params } = body;

    // Validate required fields
    if (!params.to && !params.candidates) {
      return NextResponse.json(
        { error: 'Missing recipient (to or candidates)' },
        { status: 400 }
      );
    }

    if (!params.subject || !params.html) {
      return NextResponse.json(
        { error: 'Missing subject or html content' },
        { status: 400 }
      );
    }

    // Handle bulk sending to multiple candidates
    if (type === 'bulk' && params.candidates) {
      const emails: EmailParams[] = params.candidates.map((candidate: {
        firstName?: string;
        lastName?: string;
        name?: string;
        email: string;
        company?: string;
        title?: string;
      }) =>
        createPersonalizedEmail(
          {
            subject: params.subject,
            html: params.html,
            text: params.text,
          },
          candidate,
          params.variables
        )
      );

      const result = await sendBulkEmails({ emails });

      if (!result.success) {
        return NextResponse.json(
          { error: result.error || 'Failed to send bulk emails' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        sent: result.results.length,
        results: result.results,
      });
    }

    // Handle single email
    const emailParams: EmailParams = {
      to: params.to,
      subject: params.subject,
      html: params.html,
      text: params.text,
      from: params.from,
      replyTo: params.replyTo,
      cc: params.cc,
      bcc: params.bcc,
      tags: params.tags,
    };

    const result = await sendEmail(emailParams);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to send email' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: result.id,
    });
  } catch (error) {
    console.error('Email API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
