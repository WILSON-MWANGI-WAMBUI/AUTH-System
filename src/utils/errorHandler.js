"use strict";

const { logger } = require("./logger");

class ApiError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

const notFoundHandler = (req, res, next) => {
  next(new ApiError(404, "Resource not found"));
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.statusCode ? err.message : "Internal server error";

  logger.error("Request error", {
    statusCode,
    message: err.message,
    stack: err.stack
  });

  res.status(statusCode).json({
    error: {
      message,
      ...(err.details && { details: err.details })
    }
  });
};

module.exports = {
  ApiError,
  errorHandler,
  notFoundHandler
};

