"use strict";

const jwt = require("jsonwebtoken");
const { ApiError } = require("../utils/errorHandler");

function getAccessTokenPayload(user) {
  return {
    sub: user.id,
    email: user.email,
    roles: user.roles
  };
}

function signAccessToken(user) {
  const secret = process.env.JWT_ACCESS_SECRET;
  const expiresIn = process.env.JWT_ACCESS_EXPIRES_IN || "15m";

  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET is not defined");
  }

  return jwt.sign(getAccessTokenPayload(user), secret, { expiresIn });
}

function signRefreshToken(user) {
  const secret = process.env.JWT_REFRESH_SECRET;
  const expiresIn = process.env.JWT_REFRESH_EXPIRES_IN || "7d";

  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is not defined");
  }

  return jwt.sign({ sub: user.id }, secret, { expiresIn });
}

function verifyAccessToken(token) {
  try {
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) throw new Error("JWT_ACCESS_SECRET is not defined");
    return jwt.verify(token, secret);
  } catch (err) {
    throw new ApiError(401, "Invalid or expired access token");
  }
}

function verifyRefreshToken(token) {
  try {
    const secret = process.env.JWT_REFRESH_SECRET;
    if (!secret) throw new Error("JWT_REFRESH_SECRET is not defined");
    return jwt.verify(token, secret);
  } catch (err) {
    throw new ApiError(401, "Invalid or expired refresh token");
  }
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken
};

