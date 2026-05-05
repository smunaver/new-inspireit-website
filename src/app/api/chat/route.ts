import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, mobile, service, chatHistory, attachment, filename } = await request.json();

    if (!name || !mobile) {
      return NextResponse.json({ error: 'Name and Mobile are required' }, { status: 400 });
    }

    // Configure the transporter with environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions: any = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER || '"Inspireit Chatbot" <noreply@inspireit.in>',
      // Added process.env.SMTP_USER to the recipients so you also get a copy in the Gmail account you are testing from
      to: `sultan@inspireit.in, mohan.r@inspireit.in, info@inspireit.in, ${process.env.SMTP_USER}`,
      subject: `New Lead: ${name} (${service || 'General Inquiry'})`,
      text: `A new lead has submitted an enquiry via the website chatbot.\n\nName: ${name}\nMobile: ${mobile}\nService: ${service}\n\nChat Transcript:\n-------------------\n${chatHistory.map((msg: any) => `[${msg.role.toUpperCase()}]: ${msg.text}`).join('\n\n')}\n-------------------`,
      html: `
        <h2>New Business Enquiry</h2>
        <table style="width:100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Name:</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${name}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Mobile:</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${mobile}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Service:</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${service}</td></tr>
        </table>
        
        <h3>Chat Transcript:</h3>
        <div style="background: #f4f4f4; padding: 15px; border-radius: 5px; font-family: sans-serif;">
          ${chatHistory.map((msg: any) => `
            <p style="margin: 0 0 10px 0;">
              <strong>${msg.role === 'bot' ? 'Bot' : 'Lead'}:</strong> ${msg.text}
            </p>
          `).join('')}
        </div>
      `,
    };

    if (attachment && filename) {
      mailOptions.attachments = [
        {
          filename: filename,
          path: attachment, // path can be a base64 string
        }
      ];
    }

    // If SMTP_USER is set, send the email. Otherwise, log a warning (so it doesn't crash in local dev without env vars)
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      await transporter.sendMail(mailOptions);
      console.log('Lead notification email sent successfully for:', name);
    } else {
      console.warn('⚠️ SMTP_USER and SMTP_PASS are not set in .env. Lead notification email was NOT sent.');
      console.log('Would have sent to:', mailOptions.to);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending chat lead email:', error);
    return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 });
  }
}
