const jwt = require("jsonwebtoken");
const env = require("../config/env");
const AppError = require("../utils/appError");
const {
  hashPassword,
  comparePassword,
  generateResetToken,
  hashResetToken,
} = require("../utils/hash");
const usuarioRepository = require("../repositories/usuarioRepository");
const tokenRepository = require("../repositories/tokenRepository");

async function login({ email, password }) {
  const usuario =
    await usuarioRepository.buscarUsuarioPorEmailConPassword(email);

  if (!usuario) {
    throw new AppError("Credenciales inválidas.", 401);
  }

  if (!usuario.activo) {
    throw new AppError(
      "El usuario se encuentra inactivo. Contacte al administrador.",
      403,
    );
  }

  const passwordValida = await comparePassword(password, usuario.passwordHash);
  if (!passwordValida) {
    throw new AppError("Credenciales inválidas.", 401);
  }

  const payload = {
    sub: usuario.id,
    email: usuario.email,
    rol: usuario.rol.nombre,
  };

  const token = jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

  return {
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      activo: usuario.activo,
      rol: usuario.rol.nombre,
    },
  };
}

async function logout() {
  return {
    mensaje: "Sesión cerrada correctamente.",
  };
}

async function obtenerPerfil(usuarioId) {
  const usuario = await usuarioRepository.buscarUsuarioPorIdPublico(usuarioId);
  if (!usuario) {
    throw new AppError("Usuario no encontrado.", 404);
  }
  return usuario;
}

async function recuperarPassword({ email }) {
  const usuario =
    await usuarioRepository.buscarUsuarioPorEmailConPassword(email);

  if (!usuario) {
    return {
      mensaje:
        "Si el correo está registrado, se ha generado una solicitud de restablecimiento.",
    };
  }

  await tokenRepository.invalidarTokensAnterioresUsuario(usuario.id);

  const { rawToken, tokenHash } = generateResetToken();
  const expiraEn = new Date(Date.now() + 15 * 60 * 1000); // 15 minutos

  await tokenRepository.crearTokenRestablecimiento({
    usuarioId: usuario.id,
    tokenHash,
    expiraEn,
  });

  const respuesta = {
    mensaje:
      "Token de restablecimiento generado (válido por 15 minutos, un solo uso).",
  };

  if (env.nodeEnv !== "production") {
    respuesta.token = rawToken;
    respuesta.expiraEn = expiraEn;
  }

  return respuesta;
}

async function restablecerPassword({ token, nuevaPassword }) {
  const tokenHash = hashResetToken(token);
  const registroToken = await tokenRepository.buscarTokenPorHash(tokenHash);

  if (!registroToken) {
    throw new AppError("Token de restablecimiento inválido.", 400);
  }

  if (registroToken.usadoEn) {
    throw new AppError("Este token de restablecimiento ya fue utilizado.", 400);
  }

  if (new Date() > new Date(registroToken.expiraEn)) {
    throw new AppError("El token de restablecimiento ha expirado.", 400);
  }

  if (!registroToken.usuario || !registroToken.usuario.activo) {
    throw new AppError("La cuenta asociada no está disponible.", 400);
  }

  const passwordHash = await hashPassword(nuevaPassword);

  await usuarioRepository.actualizarPasswordUsuario(
    registroToken.usuarioId,
    passwordHash,
  );
  await tokenRepository.marcarTokenComoUsado(registroToken.id);

  return {
    mensaje: "Contraseña restablecida correctamente.",
  };
}

module.exports = {
  login,
  logout,
  obtenerPerfil,
  recuperarPassword,
  restablecerPassword,
};
