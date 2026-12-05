'use strict';

const { z } = require('zod');
const mongoose = require('mongoose');
const Message = require('../models/Message');
const store = require('../utils/store');
const { isMongoEnabled } = require('../config/db');
const { sendContactNotification } = require('../services/mailer');
const { ok, fail } = require('../utils/response');
const { toPlain, toPlainList } = require('../utils/serialize');

const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().toLowerCase().email().max(254),
    subject: z.string().trim().min(2).max(160),
    message: z.string().trim().min(20).max(2000),
    website: z.string().trim().max(200).optional().default(''),
  })
  .strict();

const messageListQuerySchema = z.object({
  status: z.enum(['unread', 'read']).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

const statusSchema = z.object({ status: z.enum(['unread', 'read']) }).strict();

async function submit(req, res, next) {
  try {
    const { website, ...payload } = req.body;
    const receivedAt = new Date().toISOString();

    // Honeypot: accept silently and discard so bots cannot learn the trap existed.
    if (website) {
      return res.status(201).json(ok({ id: null, receivedAt }));
    }

    let saved;
    if (isMongoEnabled()) {
      saved = toPlain(await Message.create(payload));
    } else {
      saved = await store.createMessage(payload);
    }

    await sendContactNotification(payload);

    return res.status(201).json(
      ok({
        id: saved.id,
        receivedAt: new Date(saved.createdAt).toISOString(),
      })
    );
  } catch (error) {
    return next(error);
  }
}

async function listMessages(req, res, next) {
  try {
    const { status, limit } = req.validatedQuery || {};

    if (isMongoEnabled()) {
      const filter = status ? { status } : {};
      const [docs, total, unread] = await Promise.all([
        Message.find(filter).sort({ createdAt: -1 }).limit(limit),
        Message.countDocuments(filter),
        Message.countDocuments({ status: 'unread' }),
      ]);

      return res.json(
        ok(toPlainList(docs), { total, unread, limit })
      );
    }

    const [messages, total, unread] = await Promise.all([
      store.listMessages({ status, limit }),
      store.countMessages({ status }),
      store.countMessages({ status: 'unread' }),
    ]);

    return res.json(ok(messages, { total, unread, limit }));
  } catch (error) {
    return next(error);
  }
}

async function updateMessageStatus(req, res, next) {
  try {
    const { status } = req.body;

    if (isMongoEnabled()) {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json(fail('MESSAGE_NOT_FOUND', 'Message not found.'));
      }

      const message = await Message.findByIdAndUpdate(
        req.params.id,
        { $set: { status } },
        { new: true, runValidators: true }
      );

      if (!message) {
        return res.status(404).json(fail('MESSAGE_NOT_FOUND', 'Message not found.'));
      }

      return res.json(ok(toPlain(message)));
    }

    const message = await store.updateMessage(req.params.id, { status });
    if (!message) {
      return res.status(404).json(fail('MESSAGE_NOT_FOUND', 'Message not found.'));
    }

    return res.json(ok(message));
  } catch (error) {
    return next(error);
  }
}

async function deleteMessage(req, res, next) {
  try {
    if (isMongoEnabled()) {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json(fail('MESSAGE_NOT_FOUND', 'Message not found.'));
      }

      const message = await Message.findByIdAndDelete(req.params.id);
      if (!message) {
        return res.status(404).json(fail('MESSAGE_NOT_FOUND', 'Message not found.'));
      }

      return res.json(ok({ id: req.params.id, deleted: true }));
    }

    const message = await store.deleteMessage(req.params.id);
    if (!message) {
      return res.status(404).json(fail('MESSAGE_NOT_FOUND', 'Message not found.'));
    }

    return res.json(ok({ id: message.id, deleted: true }));
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  submit,
  listMessages,
  updateMessageStatus,
  deleteMessage,
  contactSchema,
  messageListQuerySchema,
  statusSchema,
};
