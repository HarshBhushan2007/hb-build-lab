'use strict';

const express = require('express');
const {
  submit,
  listMessages,
  updateMessageStatus,
  deleteMessage,
  contactSchema,
  messageListQuerySchema,
  statusSchema,
} = require('../controllers/contactController');
const { requireAdmin } = require('../middleware/auth');
const { contactLimiter } = require('../middleware/rateLimit');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.post('/', contactLimiter, validate(contactSchema), submit);

router.get(
  '/messages',
  requireAdmin,
  validate(messageListQuerySchema, 'query'),
  listMessages
);
router.patch(
  '/messages/:id',
  requireAdmin,
  validate(statusSchema),
  updateMessageStatus
);
router.delete('/messages/:id', requireAdmin, deleteMessage);

module.exports = router;
