'use strict';

const { isMongoEnabled } = require('../config/db');

function health(req, res) {
  return res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: Number(process.uptime().toFixed(3)),
    mongo: isMongoEnabled(),
    service: 'hb-build-lab-api',
  });
}

module.exports = { health };
