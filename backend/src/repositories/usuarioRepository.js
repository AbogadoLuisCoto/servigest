const prisma = require("../config/prisma");

const usuarioPublicSelect = {
  id: true,
  nombre: true,
  email: true,
  activo: true,
  creadoEn: true,
  actualizadoEn: true,
  rol: {
    select: {
      id: true,
      nombre: true,
      descripcion: true,
    },
  },
};

async function buscarUsuarioPorEmailConPassword(email) {
  return prisma.usuario.findUnique({
    where: { email: email.toLowerCase().trim() },
    include: {
      rol: true,
    },
  });
}

async function buscarUsuarioPorIdPublico(id) {
  return prisma.usuario.findUnique({
    where: { id },
    select: usuarioPublicSelect,
  });
}

async function buscarUsuarioPorIdConPassword(id) {
  return prisma.usuario.findUnique({
    where: { id },
    include: {
      rol: true,
    },
  });
}

async function listarUsuarios({ page, limit, rol, q, activo }) {
  const where = {};

  if (rol) {
    where.rol = { nombre: rol };
  }

  if (typeof activo === "boolean") {
    where.activo = activo;
  }

  if (q && q.length > 0) {
    where.OR = [
      { nombre: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
    ];
  }

  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    prisma.usuario.findMany({
      where,
      select: usuarioPublicSelect,
      orderBy: { id: "asc" },
      skip,
      take: limit,
    }),
    prisma.usuario.count({ where }),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

async function crearUsuario(data) {
  return prisma.usuario.create({
    data,
    select: usuarioPublicSelect,
  });
}

async function actualizarUsuario(id, data) {
  return prisma.usuario.update({
    where: { id },
    data,
    select: usuarioPublicSelect,
  });
}

async function actualizarPasswordUsuario(id, passwordHash) {
  return prisma.usuario.update({
    where: { id },
    data: { passwordHash },
    select: { id: true },
  });
}

module.exports = {
  buscarUsuarioPorEmailConPassword,
  buscarUsuarioPorIdPublico,
  buscarUsuarioPorIdConPassword,
  listarUsuarios,
  crearUsuario,
  actualizarUsuario,
  actualizarPasswordUsuario,
};
