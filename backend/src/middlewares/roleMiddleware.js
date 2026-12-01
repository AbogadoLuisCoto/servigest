const AppError = require("../utils/appError");

function roleMiddleware(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.user || !req.user.rol) {
      return next(new AppError("No autenticado.", 401));
    }

    if (!rolesPermitidos.includes(req.user.rol)) {
      return next(
        new AppError("No tienes permisos para realizar esta acción.", 403),
      );
    }

    return next();
  };
}

module.exports = roleMiddleware;
