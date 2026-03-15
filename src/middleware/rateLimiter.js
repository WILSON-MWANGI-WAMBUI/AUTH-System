"use strict";

const rateLimit = require("express-rate-limit");

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: { message: "Too many requests, please try again later." }
  }
});

module.exports = { authRateLimiter };

