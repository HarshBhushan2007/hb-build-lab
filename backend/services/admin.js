'use strict';

const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const config = require('../config/env');

const DEV_EMAIL = 'dev@hblab.local';
const BCRYPT_ROUNDS = 12;

let admin = null;
let initPromise = null;

function resolveCredentials() {
  if (config.adminEmail && config.adminPassword) {
    return { email: config.adminEmail, password: config.adminPassword };
  }

  if (config.isProduction) {
    console.error(
      '[admin] ADMIN_EMAIL and ADMIN_PASSWORD must both be set in production. Admin login is disabled.'
    );
    return null;
  }

  const generated = crypto.randomBytes(12).toString('base64url');
  console.warn(
    `[admin] ADMIN_EMAIL/ADMIN_PASSWORD are not set. Temporary development login: ` +
      `${DEV_EMAIL} / ${generated} (changes on every restart). ` +
      'Set both variables in backend/.env for a stable account. Never use these in production.'
  );
  return { email: DEV_EMAIL, password: generated };
}

async function ensureDefaultAdmin() {
  if (admin) return admin;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const credentials = resolveCredentials();
    if (!credentials) return null;

    admin = {
      email: credentials.email.toLowerCase(),
      passwordHash: await bcrypt.hash(credentials.password, BCRYPT_ROUNDS),
    };

    if (!config.isTest) console.info(`[admin] Admin account ready for ${admin.email}.`);
    return admin;
  })();

  try {
    return await initPromise;
  } catch (error) {
    console.error('[admin] Failed to initialize the admin account:', error.message);
    return null;
  } finally {
    initPromise = null;
  }
}

module.exports = { ensureDefaultAdmin };
