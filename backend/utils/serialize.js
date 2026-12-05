'use strict';

function toPlain(doc) {
  if (!doc) return null;
  if (typeof doc.toJSON === 'function') return doc.toJSON();
  if (typeof doc.toObject === 'function') return doc.toObject();
  return doc;
}

function toPlainList(list) {
  return Array.isArray(list) ? list.map(toPlain) : [];
}

module.exports = { toPlain, toPlainList };
