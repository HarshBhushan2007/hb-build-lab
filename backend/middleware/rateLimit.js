'use strict';

const rateLimit = require('express-rate-limit');
const config = require('../config/env');
const { fail } = require('../utils/response');

function rateLimitHandler(req, res) {
  return res
    .status(429)
    .json(fail('RATE_LIMITED', 'Too many requests. Please try again later.'));
}

const sharedOptions = {
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => config.isTest,
  handler: rateLimitHandler,
};

const contactLimiter = rateLimit({
  ...sharedOptions,
  windowMs: config.contactRateLimit.windowMs,
  max: config.contactRateLimit.max,
});

const apiLimiter = rateLimit({
  ...sharedOptions,
  windowMs: config.apiRateLimit.windowMs,
  max: config.apiRateLimit.max,
});

module.exports = { contactLimiter, apiLimiter };
