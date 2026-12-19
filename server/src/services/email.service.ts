import nodemailer from 'nodemailer';
import { env } from '../config/env';

interface EnquiryNotificationPayload {
  name: string;
  phone: string;
  email: string;
  classInterest: string;
  branch: string;
  message: string;
  toEmail: string;
  academyName: string;
}

export async function sendEnquiryNotification(payload: EnquiryNotificationPayload): Promise<void> {
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    console.log(
      `[Email] SMTP not configured. Enquiry from ${payload.name} (${payload.email}) logged for ${payload.academyName}.`
    );
    return;
  }

  const transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });

  await transporter.sendMail({
    from: `"${payload.academyName}" <${env.smtp.from}>`,
    to: payload.toEmail,
    replyTo: payload.email,
    subject: `New Class Enquiry: ${payload.classInterest} — ${payload.name}`,
    html: `
      <h2>New Dance Academy Enquiry</h2>
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>Phone:</strong> ${payload.phone}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Class Interest:</strong> ${payload.classInterest}</p>
      <p><strong>Branch:</strong> ${payload.branch}</p>
      <p><strong>Message:</strong></p>
      <p>${payload.message}</p>
    `,
  });
}
