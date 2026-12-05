'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const config = require('./config/env');
const { connectDB } = require('./config/db');
const { ensureDefaultAdmin } = require('./services/admin');
const { apiLimiter } = require('./middleware/rateLimit');
const { notFound, errorHandler } = require('./middleware/error');
const healthRoutes = require('./routes/health');
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const contactRoutes = require('./routes/contact');
const devlogRoutes = require('./routes/devlog');

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(
  cors({
    origin: config.clientOrigins,
    credentials: true,
  })
);
app.use(compression());

if (!config.isTest) {
  app.use(morgan(config.isProduction ? 'combined' : 'dev'));
}

app.use(express.json({ limit: '32kb' }));
app.use(express.urlencoded({ extended: false, limit: '32kb' }));

app.use('/api/health', healthRoutes);

app.use('/api', apiLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/devlog', devlogRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  await connectDB();
  await ensureDefaultAdmin();

  return new Promise((resolve, reject) => {
    const server = app.listen(config.port, () => {
      if (!config.isTest) {
        console.info(
          `[server] HB Build Lab API listening on http://localhost:${config.port} (${config.nodeEnv})`
        );
      }
      resolve(server);
    });

    server.once('error', reject);
  });
}

if (require.main === module) {
  start().catch((error) => {
    console.error('[server] Failed to start:', error);
    process.exitCode = 1;
  });
}

module.exports = app;
module.exports.start = start;
