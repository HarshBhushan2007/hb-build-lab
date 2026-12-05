'use strict';

const mongoose = require('mongoose');
const config = require('./env');

mongoose.set('strictQuery', true);

let enabled = false;
let connecting = null;

/**
 * Connects to MongoDB when MONGODB_URI is present. When it is absent (or when a
 * development connection fails) the API continues with the in-memory store.
 */
async function connectDB() {
  if (!config.mongoUri) {
    enabled = false;
    if (!config.isTest) {
      console.warn(
        '[db] MONGODB_URI is not set — using the in-memory store. Data will not persist across restarts.'
      );
    }
    return false;
  }

  if (enabled && mongoose.connection.readyState === 1) return true;
  if (connecting) return connecting;

  connecting = (async () => {
    try {
      await mongoose.connect(config.mongoUri, {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 10,
      });
      enabled = true;
      if (!config.isTest) console.info('[db] MongoDB connected.');
      return true;
    } catch (error) {
      enabled = false;
      console.error('[db] MongoDB connection failed:', error.message);
      if (config.isProduction) throw error;
      if (!config.isTest) {
        console.warn('[db] Falling back to the in-memory store. Data will not persist.');
      }
      return false;
    }
  })();

  try {
    return await connecting;
  } finally {
    connecting = null;
  }
}

function isMongoEnabled() {
  return enabled;
}

mongoose.connection.on('disconnected', () => {
  if (enabled && !config.isTest) {
    console.warn('[db] MongoDB disconnected. Mongoose will attempt to reconnect.');
  }
});

module.exports = { connectDB, isMongoEnabled };
