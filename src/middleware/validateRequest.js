"use strict";

const Joi = require("joi");
const { ApiError } = require("../utils/errorHandler");

function validate(schema) {
  return (req, res, next) => {
    const options = { abortEarly: false, stripUnknown: true };
    const { error, value } = schema.validate(req.body, options);

    if (error) {
      const details = error.details.map((d) => d.message);
      return next(new ApiError(400, "Validation error", details));
    }

    req.body = value;
    next();
  };
}

module.exports = { validate };

