const usuarioService = require("../services/usuarioService");

async function listar(req, res, next) {
  try {
    const resultado = await usuarioService.listarUsuarios(req.validated.query);
    return res.status(200).json({
      ok: true,
      data: resultado.items,
      pagination: resultado.pagination,
    });
  } catch (err) {
    return next(err);
  }
}

async function obtenerPorId(req, res, next) {
  try {
    const data = await usuarioService.obtenerUsuarioPorId(
      req.validated.params.id,
    );
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

async function crear(req, res, next) {
  try {
    const data = await usuarioService.crearUsuario(req.validated.body);
    return res.status(201).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

async function actualizar(req, res, next) {
  try {
    const data = await usuarioService.actualizarUsuario(
      req.validated.params.id,
      req.validated.body,
    );
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

async function cambiarEstado(req, res, next) {
  try {
    const data = await usuarioService.cambiarEstadoUsuario(
      req.validated.params.id,
      req.validated.body,
    );
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listar,
  obtenerPorId,
  crear,
  actualizar,
  cambiarEstado,
};
