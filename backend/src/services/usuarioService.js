const AppError = require("../utils/appError");
const { hashPassword } = require("../utils/hash");
const usuarioRepository = require("../repositories/usuarioRepository");
const rolRepository = require("../repositories/rolRepository");

async function listarUsuarios(filtros) {
  return usuarioRepository.listarUsuarios(filtros);
}

async function obtenerUsuarioPorId(id) {
  const usuario = await usuarioRepository.buscarUsuarioPorIdPublico(id);
  if (!usuario) {
    throw new AppError("Usuario no encontrado.", 404);
  }
  return usuario;
}

async function crearUsuario({ nombre, email, password, rol, activo }) {
  const emailNormalizado = email.toLowerCase().trim();

  const existente =
    await usuarioRepository.buscarUsuarioPorEmailConPassword(emailNormalizado);
  if (existente) {
    throw new AppError(
      "Ya existe un usuario registrado con ese correo electrónico.",
      409,
    );
  }

  const rolEntidad = await rolRepository.buscarRolPorNombre(rol);
  if (!rolEntidad) {
    throw new AppError("El rol especificado no existe.", 400);
  }

  const passwordHash = await hashPassword(password);

  return usuarioRepository.crearUsuario({
    nombre,
    email: emailNormalizado,
    passwordHash,
    activo: typeof activo === "boolean" ? activo : true,
    rolId: rolEntidad.id,
  });
}

async function actualizarUsuario(id, { nombre, email, rol, password }) {
  const actual = await usuarioRepository.buscarUsuarioPorIdConPassword(id);
  if (!actual) {
    throw new AppError("Usuario no encontrado.", 404);
  }

  const dataActualizar = {};

  if (nombre !== undefined) {
    dataActualizar.nombre = nombre;
  }

  if (email !== undefined) {
    const emailNormalizado = email.toLowerCase().trim();
    if (emailNormalizado !== actual.email) {
      const duplicado =
        await usuarioRepository.buscarUsuarioPorEmailConPassword(
          emailNormalizado,
        );
      if (duplicado && duplicado.id !== id) {
        throw new AppError(
          "Ese correo electrónico ya está en uso por otro usuario.",
          409,
        );
      }
      dataActualizar.email = emailNormalizado;
    }
  }

  if (rol !== undefined) {
    const rolEntidad = await rolRepository.buscarRolPorNombre(rol);
    if (!rolEntidad) {
      throw new AppError("El rol especificado no existe.", 400);
    }
    dataActualizar.rolId = rolEntidad.id;
  }

  if (password !== undefined) {
    dataActualizar.passwordHash = await hashPassword(password);
  }

  return usuarioRepository.actualizarUsuario(id, dataActualizar);
}

async function cambiarEstadoUsuario(id, { activo }) {
  const actual = await usuarioRepository.buscarUsuarioPorIdPublico(id);
  if (!actual) {
    throw new AppError("Usuario no encontrado.", 404);
  }

  return usuarioRepository.actualizarUsuario(id, { activo });
}

async function actualizarPerfilPropio(usuarioId, { nombre }) {
  const actual = await usuarioRepository.buscarUsuarioPorIdPublico(usuarioId);
  if (!actual) {
    throw new AppError("Usuario no encontrado.", 404);
  }

  return usuarioRepository.actualizarUsuario(usuarioId, { nombre });
}

module.exports = {
  listarUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  cambiarEstadoUsuario,
  actualizarPerfilPropio,
};
