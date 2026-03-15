"use strict";

const Joi = require("joi");
const { register, login, refreshTokens } = require("../services/authService");

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required(),
  name: Joi.string().max(100).optional()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const refreshSchema = Joi.object({
  refreshToken: Joi.string().required()
});

async function registerHandler(req, res, next) {
  try {
    const { error, value } = registerSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });
    if (error) return next(error);

    const result = await register(value);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

async function loginHandler(req, res, next) {
  try {
    const { error, value } = loginSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });
    if (error) return next(error);

    const result = await login(value);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

async function refreshHandler(req, res, next) {
  try {
    const { error, value } = refreshSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });
    if (error) return next(error);

    const tokens = await refreshTokens(value.refreshToken);
    res.status(200).json(tokens);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  registerHandler,
  loginHandler,
  refreshHandler
};

