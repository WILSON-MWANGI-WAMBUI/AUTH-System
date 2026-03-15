"use strict";

const User = require("../models/User");
const { ApiError } = require("../utils/errorHandler");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken
} = require("./tokenService");

async function register({ email, password, name }) {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, "Email already in use");
  }

  const passwordHash = await User.hashPassword(password);
  const user = await User.create({ email, passwordHash, name });

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      roles: user.roles
    },
    tokens: {
      accessToken,
      refreshToken
    }
  };
}

async function login({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const valid = await user.verifyPassword(password);
  if (!valid) {
    throw new ApiError(401, "Invalid credentials");
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      roles: user.roles
    },
    tokens: {
      accessToken,
      refreshToken
    }
  };
}

async function refreshTokens(token) {
  const payload = verifyRefreshToken(token);
  const user = await User.findById(payload.sub);
  if (!user) {
    throw new ApiError(401, "Invalid refresh token");
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  return {
    accessToken,
    refreshToken
  };
}

module.exports = {
  register,
  login,
  refreshTokens
};

