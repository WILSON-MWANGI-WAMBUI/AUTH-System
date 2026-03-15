"use strict";

const mongoose = require("mongoose");
const { logger } = require("../utils/logger");

let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  try {
    await mongoose.connect(uri, {
      autoIndex: true
    });
    isConnected = true;
    logger.info("MongoDB connected");
  } catch (err) {
    logger.error("MongoDB connection error", { error: err.message });
    throw err;
  }
}

module.exports = { connectDB };

