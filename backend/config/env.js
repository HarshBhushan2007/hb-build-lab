'use strict';

const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';
const isTest = nodeEnv === 'test';

function toInt(value, fallback, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(parsed, min), max);
}

const DEV_JWT_SECRET = 'hb-build-lab-dev-only-secret-change-before-deploying-2026';
const jwtSecret = process.env.JWT_SECRET || (isProduction ? '' : DEV_JWT_SECRET);

if (isProduction && jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be set to at least 32 characters in production.');
}

if (!isProduction && !process.env.JWT_SECRET && !isTest) {
  console.warn('[env] JWT_SECRET is not set; using an insecure development-only secret.');
}

const smtpPort = toInt(process.env.SMTP_PORT, 587, { min: 1, max: 65535 });

const config = {
  nodeEnv,
  isProduction,
  isTest,
  port: toInt(process.env.PORT, 4000, { min: 1, max: 65535 }),
  mongoUri: (process.env.MONGODB_URI || '').trim(),
  adminEmail: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || '',
  jwtSecret,
  jwtExpiresIn: '7d',
  cookieName: 'hb_admin_token',
  cookieMaxAgeMs: 7 * 24 * 60 * 60 * 1000,
  smtp: {
    host: (process.env.SMTP_HOST || '').trim(),
    port: smtpPort,
    secure: smtpPort === 465,
    user: (process.env.SMTP_USER || '').trim(),
    pass: process.env.SMTP_PASS || '',
  },
  mailFrom: (process.env.MAIL_FROM || 'HB Build Lab <no-reply@hblab.local>').trim(),
  clientOrigins: (
    process.env.CLIENT_ORIGIN ||
    (isProduction
      ? 'http://localhost:5173'
      : 'http://localhost:5173,http://localhost:4173')
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  contactRateLimit: {
    max: toInt(process.env.CONTACT_RATE_LIMIT_MAX, 5, { min: 1, max: 10000 }),
    windowMs:
      toInt(process.env.CONTACT_RATE_LIMIT_WINDOW, 15, { min: 1, max: 1440 }) * 60 * 1000,
  },
  apiRateLimit: {
    max: 300,
    windowMs: 15 * 60 * 1000,
  },
};

module.exports = config;
