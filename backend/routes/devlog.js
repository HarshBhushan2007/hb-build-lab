'use strict';

const express = require('express');
const {
  getDevLog,
  replaceDevLog,
  devLogSchema,
} = require('../controllers/devlogController');
const { requireAdmin } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.get('/', getDevLog);
router.put('/', requireAdmin, validate(devLogSchema), replaceDevLog);

module.exports = router;
