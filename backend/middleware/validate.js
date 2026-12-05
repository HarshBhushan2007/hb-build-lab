'use strict';

const { fail } = require('../utils/response');

/**
 * Validates a request section with a Zod schema and stores the parsed value.
 * `body` replaces req.body; `query` and `params` are exposed on req.validated*.
 */
function validate(schema, source = 'body') {
  return function validateRequest(req, res, next) {
    const target =
      source === 'query' ? req.query : source === 'params' ? req.params : req.body;

    const result = schema.safeParse(target);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
      return res
        .status(422)
        .json(fail('VALIDATION_ERROR', 'Request validation failed.', details));
    }

    if (source === 'body') req.body = result.data;
    else if (source === 'query') req.validatedQuery = result.data;
    else req.validatedParams = result.data;

    return next();
  };
}

module.exports = { validate };
