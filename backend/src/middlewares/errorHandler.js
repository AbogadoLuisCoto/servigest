const env = require("../config/env");

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const response = {
    ok: false,
    message: err.isOperational ? err.message : "Error interno del servidor.",
  };

  if (err.details) {
    response.errors = err.details;
  }

  if (env.nodeEnv !== "production" && !err.isOperational) {
    response.stack = err.stack;
  }

  return res.status(statusCode).json(response);
}

module.exports = errorHandler;
