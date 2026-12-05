'use strict';

const bcrypt = require('bcryptjs');
const { z } = require('zod');
const config = require('../config/env');
const { ensureDefaultAdmin } = require('../services/admin');
const { signAdminToken } = require('../middleware/auth');
const { ok, fail } = require('../utils/response');

const loginSchema = z
  .object({
    email: z.string().trim().toLowerCase().email().max(254),
    password: z.string().min(1).max(200),
  })
  .strict();

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'strict',
    secure: config.isProduction,
    path: '/',
    maxAge: config.cookieMaxAgeMs,
  };
}

async function login(req, res, next) {
  try {
    const admin = await ensureDefaultAdmin();
    if (!admin) {
      return res
        .status(503)
        .json(fail('ADMIN_NOT_CONFIGURED', 'Admin login is not configured.'));
    }

    const { email, password } = req.body;
    const passwordMatches = await bcrypt.compare(password, admin.passwordHash);

    if (email !== admin.email || !passwordMatches) {
      return res
        .status(401)
        .json(fail('INVALID_CREDENTIALS', 'Invalid email or password.'));
    }

    res.cookie(config.cookieName, signAdminToken(admin.email), cookieOptions());
    return res.json(ok({ email: admin.email }));
  } catch (error) {
    return next(error);
  }
}

function logout(req, res) {
  res.clearCookie(config.cookieName, {
    httpOnly: true,
    sameSite: 'strict',
    secure: config.isProduction,
    path: '/',
  });
  return res.json(ok({ loggedOut: true }));
}

function me(req, res) {
  return res.json(ok({ email: req.admin.email }));
}

module.exports = { login, logout, me, loginSchema };
