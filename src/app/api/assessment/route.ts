import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { email, company, phone, score, answers } = await req.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER || '"Assessment Tool" <noreply@inspireit.in>',
      to: `sultan@inspireit.in, mohan.r@inspireit.in, info@inspireit.in, ${process.env.SMTP_USER}`,
      subject: `IT Health Assessment Review: ${company}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px;">
          <h2 style="color: #A855F7;">New Assessment Review Request</h2>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Diagnostic Score:</strong> ${score}/100</p>
          <hr />
          <h3>Detailed Answers:</h3>
          <ul>
            ${Object.entries(answers).map(([id, val]) => `<li>Step ${id}: ${val}</li>`).join('')}
          </ul>
        </div>
      `,
    };

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      await transporter.sendMail(mailOptions);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ error: 'Failed to send lead info' }, { status: 500 });
  }
}
