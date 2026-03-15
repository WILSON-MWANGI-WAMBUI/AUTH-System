"use strict";

const { verifyAccessToken } = require("../services/tokenService");
const { ApiError } = require("../utils/errorHandler");

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new ApiError(401, "Authorization token missing or malformed"));
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = {
      id: payload.sub,
      email: payload.email,
      roles: payload.roles
    };
    next();
  } catch (err) {
    next(err);
  }
}

function authorize(allowedRoles = []) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, "Not authenticated"));
    }

    if (
      allowedRoles.length &&
      !req.user.roles.some((role) => allowedRoles.includes(role))
    ) {
      return next(new ApiError(403, "Forbidden"));
    }

    next();
  };
}

module.exports = {
  authenticate,
  authorize
};

