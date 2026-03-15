"use strict";

const express = require("express");
const router = express.Router();
const {
  registerHandler,
  loginHandler,
  refreshHandler
} = require("../controllers/authController");
const { authRateLimiter } = require("../middleware/rateLimiter");

router.post("/register", authRateLimiter, registerHandler);
router.post("/login", authRateLimiter, loginHandler);
router.post("/refresh", authRateLimiter, refreshHandler);

module.exports = router;

