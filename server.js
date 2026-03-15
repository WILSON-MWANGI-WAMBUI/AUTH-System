"use strict";

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const hpp = require("hpp");
const authRoutes = require("./src/routes/authRoutes");
const { errorHandler, notFoundHandler } = require("./src/utils/errorHandler");
const { logger, httpLogger } = require("./src/utils/logger");
const { connectDB } = require("./src/config/db");

const app = express();

// Security & parsing middleware
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(hpp());
app.use(express.json({ limit: "10kb" }));

// Logging
app.use(httpLogger);
app.use(morgan("combined", { stream: { write: (message) => logger.http(message.trim()) } }));

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Routes
app.use("/api/auth", authRoutes);

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  } catch (err) {
    logger.error("Failed to start server", { error: err.message });
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = { app, start };

