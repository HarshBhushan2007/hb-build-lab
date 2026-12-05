'use strict';

const { z } = require('zod');
const DevLog = require('../models/DevLog');
const store = require('../utils/store');
const { isMongoEnabled } = require('../config/db');
const { ok } = require('../utils/response');

const sectionSchema = z
  .object({
    title: z.string().trim().min(1).max(160),
    body: z.string().trim().max(20000).default(''),
    items: z.array(z.string().trim().min(1).max(500)).max(100).default([]),
    order: z.number().int().min(0).max(9999).default(0),
  })
  .strict();

const entrySchema = z
  .object({
    date: z.string().trim().max(40).optional().default(''),
    title: z.string().trim().min(1).max(160),
    summary: z.string().trim().max(5000).optional().default(''),
    tags: z.array(z.string().trim().min(1).max(40)).max(20).optional().default([]),
    link: z
      .string()
      .trim()
      .max(2048)
      .refine((value) => value === '' || /^https?:\/\/[^\s]+$/i.test(value), {
        message: 'Link must be an empty string or a valid http(s) URL.',
      })
      .optional()
      .default(''),
  })
  .strict();

const devLogSchema = z
  .object({
    intro: z.string().trim().max(20000).optional().default(''),
    sections: z.array(sectionSchema).max(50).optional().default([]),
    entries: z.array(entrySchema).max(200).optional().default([]),
  })
  .strict();

async function getDevLog(req, res, next) {
  try {
    if (isMongoEnabled()) {
      const doc = await DevLog.findOne({ key: 'main' });
      if (!doc) {
        return res.json(ok({ intro: '', sections: [], entries: [], updatedAt: null }));
      }

      const content = doc.content || {};
      return res.json(
        ok({
          intro: content.intro || '',
          sections: Array.isArray(content.sections) ? content.sections : [],
          entries: Array.isArray(content.entries) ? content.entries : [],
          updatedAt: doc.updatedAt,
        })
      );
    }

    return res.json(ok(await store.getDevLog()));
  } catch (error) {
    return next(error);
  }
}

async function replaceDevLog(req, res, next) {
  try {
    const content = req.body;

    if (isMongoEnabled()) {
      const doc = await DevLog.findOneAndUpdate(
        { key: 'main' },
        { $set: { content } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );

      return res.json(
        ok({
          intro: content.intro || '',
          sections: content.sections,
          entries: content.entries,
          updatedAt: doc.updatedAt,
        })
      );
    }

    return res.json(ok(await store.setDevLog(content)));
  } catch (error) {
    return next(error);
  }
}

module.exports = { getDevLog, replaceDevLog, devLogSchema };
