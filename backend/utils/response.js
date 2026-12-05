'use strict';

function ok(data, meta) {
  const body = { ok: true, data };
  if (meta !== undefined) body.meta = meta;
  return body;
}

function fail(code, message, details) {
  const error = {
    code: code || 'ERROR',
    message: message || 'Request failed.',
  };
  if (details !== undefined) error.details = details;
  return { ok: false, error };
}

module.exports = { ok, fail };
