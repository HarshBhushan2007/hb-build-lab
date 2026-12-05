'use strict';

const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { parseCookies } = require('../utils/cookies');
const { fail } = require('../utils/response');

function signAdminToken(email) {
  return jwt.sign({ sub: 'admin', email }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

function extractToken(req) {
  const cookies = parseCookies(req.headers.cookie);
  if (cookies[config.cookieName]) return cookies[config.cookieName];

  const header = req.headers.authorization;
  if (typeof header === 'string' && /^Bearer\s+\S+/i.test(header)) {
    return header.replace(/^Bearer\s+/i, '').trim();
  }

  return null;
}

function requireAdmin(req, res, next) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json(fail('UNAUTHORIZED', 'Authentication required.'));
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    if (!payload || payload.sub !== 'admin') {
      throw new Error('Invalid token subject.');
    }

    req.admin = { email: payload.email || config.adminEmail };
    return next();
  } catch {
    return res.status(401).json(fail('UNAUTHORIZED', 'Invalid or expired session.'));
  }
}

module.exports = { requireAdmin, signAdminToken };
