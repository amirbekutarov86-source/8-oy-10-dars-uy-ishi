import { Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

const logger = new Logger('Mailer');

export interface MailOptions {
  to: string;
  subject: string;
  html: string;
}

export const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

/**
 * Xat yuboradi. SMTP sozlanmagan bo'lsa (.env dagi SMTP_*), hech narsa yubormaydi
 * va `false` qaytaradi, shuning uchun login/register SMTP'siz ham ishlayveradi.
 */
export async function sendMail(options: MailOptions): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    logger.warn(`SMTP sozlanmagan, xat yuborilmadi (${options.to}: ${options.subject})`);
    return false;
  }

  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({ from: MAIL_FROM || SMTP_USER, ...options });
  return true;
}
