const AppError = require("../utils/appError");

function validateMiddleware(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const errores = result.error.issues.map((issue) => ({
        campo: issue.path.join(".").replace(/^(body|params|query)\./, ""),
        mensaje: issue.message,
      }));
      return next(
        new AppError(
          "Error de validación en los datos enviados.",
          400,
          errores,
        ),
      );
    }

    req.validated = result.data;
    return next();
  };
}

module.exports = validateMiddleware;
