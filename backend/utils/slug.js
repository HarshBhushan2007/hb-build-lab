'use strict';

/**
 * Produces a URL-safe slug. Falls back to `fallback` when the input has no
 * usable alphanumeric characters.
 */
function slugify(value, fallback = 'project') {
  const slug = String(value == null ? '' : value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)
    .replace(/-+$/g, '');

  return slug || fallback;
}

module.exports = { slugify };
