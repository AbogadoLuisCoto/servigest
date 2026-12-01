const rolService = require("../services/rolService");

async function listar(req, res, next) {
  try {
    const data = await rolService.listarRoles();
    return res.status(200).json({ ok: true, data });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listar,
};
