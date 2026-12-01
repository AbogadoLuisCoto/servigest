const jwt = require("jsonwebtoken");
const env = require("../config/env");
const prisma = require("../config/prisma");
const AppError = require("../utils/appError");

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError("Token de autenticación requerido.", 401));
    }

    const token = authHeader.split(" ")[1];
    const payload = jwt.verify(token, env.jwtSecret);

    const usuario = await prisma.usuario.findUnique({
      where: { id: Number(payload.sub) },
      include: { rol: true },
    });

    if (!usuario) {
      return next(new AppError("Usuario no válido o inexistente.", 401));
    }

    if (!usuario.activo) {
      return next(
        new AppError("La cuenta de usuario se encuentra inactiva.", 403),
      );
    }

    req.user = {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol.nombre,
    };

    return next();
  } catch (err) {
    if (err.name === "TokenExpiredError" || err.name === "JsonWebTokenError") {
      return next(new AppError("Token inválido o expirado.", 401));
    }
    return next(err);
  }
}

module.exports = authMiddleware;
