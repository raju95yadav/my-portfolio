import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, organization, message, topic } = body || {};

    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json({ success: false, error: 'Name is required' }, { status: 400 });
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ success: false, error: 'Invalid email address' }, { status: 400 });
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json({ success: false, error: 'Message is required' }, { status: 400 });
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedOrg = organization && typeof organization === 'string' ? organization.trim() : 'Not specified';
    const trimmedMessage = message.trim();
    const chosenTopic = topic && typeof topic === 'string' ? topic.trim() : 'General Inquiry';

    const smtpUser = process.env.SMTP_USER || 'rajuyadavsky489@gmail.com';
    const smtpPass = process.env.SMTP_PASS ? process.env.SMTP_PASS.replace(/\s+/g, '') : '';
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
    const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;
    const recipientEmail = process.env.CONTACT_RECEIVER_EMAIL || smtpUser;

    if (!smtpPass) {
      return NextResponse.json(
        {
          success: false,
          code: 'SMTP_NOT_CONFIGURED',
          error: 'SMTP credentials are not configured; use direct mail fallback.',
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(trimmedName);
    const safeEmail = escapeHtml(trimmedEmail);
    const safeOrg = escapeHtml(trimmedOrg);
    const safeTopic = escapeHtml(chosenTopic);
    const safeMessage = escapeHtml(trimmedMessage).replace(/\n/g, '<br/>');

    const mailOptions = {
      from: `"Raju Kumar Portfolio" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: trimmedEmail,
      subject: `[Portfolio Inquiry: ${chosenTopic}] from ${trimmedName}`,
      text: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nOrganization: ${trimmedOrg}\nTopic: ${chosenTopic}\n\nMessage:\n${trimmedMessage}\n`,
      html: `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#0f172a; color:#f8fafc; padding:24px;">
          <div style="max-width:600px; margin:0 auto; background:#1e293b; border-radius:12px; padding:24px; border:1px solid rgba(255,255,255,0.1);">
            <h2 style="margin-top:0; color:#34d399;">New Portfolio Inquiry — ${safeTopic}</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#38bdf8;">${safeEmail}</a></p>
            <p><strong>Organization:</strong> ${safeOrg}</p>
            <div style="background:#0f172a; border-radius:8px; padding:16px; margin-top:16px; line-height:1.6;">${safeMessage}</div>
            <p style="font-size:12px; color:#94a3b8; margin-top:20px;">Sent via Raju Kumar Portfolio Contact Form • ${new Date().toUTCString()}</p>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully',
    });
  } catch (error) {
    console.error('API Error in /api/contact:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to send message',
      },
      { status: 500 }
    );
  }
}
