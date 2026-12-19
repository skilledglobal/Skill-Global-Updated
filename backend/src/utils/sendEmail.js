import nodemailer from 'nodemailer';
import { config } from '../config/env.js';
import { escapeHtml } from './escapeHtml.js';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (!config.smtp.host || !config.smtp.user || !config.smtp.pass) return null;

  transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.port === 465,
    auth: { user: config.smtp.user, pass: config.smtp.pass }
  });
  return transporter;
}

// "companyName" -> "Company Name"
function humanize(key) {
  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase());
}

function renderRows(data) {
  return Object.entries(data)
    .filter(([, value]) => value !== '' && value !== undefined && value !== null)
    .map(([key, value]) => {
      const text = Array.isArray(value) ? value.join(', ') : typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value;
      return `<tr>
        <td style="padding:8px 12px;border:1px solid #d6deee;background:#e4ebff;color:#050f62;font-weight:600;vertical-align:top;white-space:nowrap">${escapeHtml(humanize(key))}</td>
        <td style="padding:8px 12px;border:1px solid #d6deee;color:#02050f;white-space:pre-wrap">${escapeHtml(text)}</td>
      </tr>`;
    })
    .join('');
}

/**
 * Sends an email. Never throws: a failed email must not fail the form submission.
 * If SMTP is not configured, the email is only logged (handy in development).
 */
export async function sendEmail({ to, subject, html, replyTo, attachments }) {
  if (!to) return false;

  const mailer = getTransporter();
  if (!mailer) {
    console.log(`[email skipped - SMTP not configured] to=${to} subject="${subject}"`);
    return false;
  }

  try {
    await mailer.sendMail({ from: config.emailFrom, to, subject, html, replyTo, attachments });
    return true;
  } catch (error) {
    console.error(`[email failed] to=${to} subject="${subject}":`, error.message);
    return false;
  }
}

export function notifyTeam({ title, data, replyTo, attachments }) {
  const html = `
    <div style="font-family:Arial,sans-serif;color:#02050f;max-width:680px">
      <h2 style="margin:0 0 16px;padding:12px 16px;background:#050f62;color:#ffffff;border-left:6px solid #00e5ff">${escapeHtml(title)}</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px">${renderRows(data)}</table>
    </div>`;
  return sendEmail({ to: config.notifyEmail, subject: `[Skilled Global] ${title}`, html, replyTo, attachments });
}

export function confirmToSender({ to, name, subject, message }) {
  const html = `
    <div style="font-family:Arial,sans-serif;color:#02050f;max-width:600px;line-height:1.6">
      <p>Hello ${escapeHtml(name || 'there')},</p>
      <p>${escapeHtml(message)}</p>
      <p>Regards,<br/>Skilled Global team<br/>info@skilledglobalusa.com</p>
    </div>`;
  return sendEmail({ to, subject, html });
}
