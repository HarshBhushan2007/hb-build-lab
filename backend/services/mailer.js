'use strict';

const nodemailer = require('nodemailer');
const config = require('../config/env');

let transporter = null;

function isMailEnabled() {
  return Boolean(config.smtp.host && config.smtp.user && config.smtp.pass);
}

function getTransporter() {
  if (!isMailEnabled()) return null;

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: { user: config.smtp.user, pass: config.smtp.pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
  }

  return transporter;
}

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return character;
    }
  });
}

/**
 * Sends a contact notification when SMTP is configured. Missing SMTP settings
 * are not an error — the message is already stored by the caller.
 */
async function sendContactNotification({ name, email, subject, message }) {
  const recipient = config.adminEmail || config.smtp.user;

  if (!isMailEnabled() || !recipient) {
    if (!config.isTest) {
      console.info(
        `[mailer] SMTP is not configured — contact message from ${email} was stored without an email notification.`
      );
    }
    return { sent: false, reason: 'smtp_not_configured' };
  }

  try {
    const text = [
      'New contact message for HB — THE BUILD LAB',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      '',
      message,
    ].join('\n');

    const html = [
      '<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111">',
      '<h2 style="margin:0 0 16px">New contact message</h2>',
      `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
      `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
      `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>`,
      '<hr style="border:none;border-top:1px solid #ddd;margin:20px 0">',
      `<p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>`,
      '</div>',
    ].join('');

    const info = await getTransporter().sendMail({
      from: config.mailFrom,
      to: recipient,
      replyTo: email,
      subject: `[HB Build Lab] ${subject}`,
      text,
      html,
    });

    return { sent: true, messageId: info.messageId };
  } catch (error) {
    console.error('[mailer] Failed to send contact notification:', error.message);
    return { sent: false, reason: 'send_failed' };
  }
}

module.exports = { sendContactNotification, isMailEnabled };
