const authService = require("../services/authService");
const usuarioService = require("../services/usuarioService");

async function login(req, res, next) {
  try {
    const data = await authService.login(req.validated.body);
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

async function logout(req, res, next) {
  try {
    const data = await authService.logout();
    return res.status(200).json({ ok: true, ...data });
  } catch (err) {
    return next(err);
  }
}

async function perfil(req, res, next) {
  try {
    const data = await authService.obtenerPerfil(req.user.id);
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

async function actualizarPerfil(req, res, next) {
  try {
    const data = await usuarioService.actualizarPerfilPropio(
      req.user.id,
      req.validated.body,
    );
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

async function recuperar(req, res, next) {
  try {
    const data = await authService.recuperarPassword(req.validated.body);
    return res.status(200).json({ ok: true, ...data });
  } catch (err) {
    return next(err);
  }
}

async function restablecer(req, res, next) {
  try {
    const data = await authService.restablecerPassword(req.validated.body);
    return res.status(200).json({ ok: true, ...data });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  login,
  logout,
  perfil,
  actualizarPerfil,
  recuperar,
  restablecer,
};
