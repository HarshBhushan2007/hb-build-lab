'use strict';

const { ZodError } = require('zod');
const config = require('../config/env');
const { fail } = require('../utils/response');

function notFound(req, res) {
  return res
    .status(404)
    .json(fail('NOT_FOUND', `Route ${req.method} ${req.originalUrl} not found.`));
}

function zodDetails(error) {
  return error.issues.map((issue) => ({
    path: issue.path.join('.'),
    message: issue.message,
  }));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  let status = Number.isInteger(error.status)
    ? error.status
    : Number.isInteger(error.statusCode)
      ? error.statusCode
      : 500;
  if (status < 400 || status > 599) status = 500;

  let code = 'INTERNAL_ERROR';
  let message = 'Internal server error.';
  let details;

  if (error instanceof ZodError) {
    status = 422;
    code = 'VALIDATION_ERROR';
    message = 'Request validation failed.';
    details = zodDetails(error);
  } else if (error.name === 'ValidationError' && error.errors) {
    status = 422;
    code = 'VALIDATION_ERROR';
    message = 'Validation failed.';
    details = Object.keys(error.errors).map((field) => ({
      path: field,
      message: error.errors[field].message,
    }));
  } else if (error.name === 'CastError') {
    status = 400;
    code = 'INVALID_ID';
    message = 'Invalid identifier.';
  } else if (error.code === 11000) {
    status = 409;
    code = 'DUPLICATE_KEY';
    message = 'A record with that value already exists.';
    details = error.keyValue;
  } else if (error.type === 'entity.too.large') {
    status = 413;
    code = 'PAYLOAD_TOO_LARGE';
    message = 'Request body is too large.';
  } else if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    status = 400;
    code = 'INVALID_JSON';
    message = 'Request body contains invalid JSON.';
  } else if (status >= 400 && status < 500) {
    code = error.code || 'REQUEST_ERROR';
    message = error.message || 'Request failed.';
  } else {
    code = 'INTERNAL_ERROR';
    if (!config.isTest) console.error('[error]', error);
    if (!config.isProduction && error.message) message = error.message;
  }

  return res.status(status).json(fail(code, message, details));
}

module.exports = { notFound, errorHandler };
