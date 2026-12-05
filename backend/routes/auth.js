'use strict';

const express = require('express');
const { login, logout, me, loginSchema } = require('../controllers/authController');
const { requireAdmin } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.post('/login', validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', requireAdmin, me);

module.exports = router;
