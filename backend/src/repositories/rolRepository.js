const prisma = require("../config/prisma");

async function listarRoles() {
  return prisma.rol.findMany({
    orderBy: { id: "asc" },
    select: {
      id: true,
      nombre: true,
      descripcion: true,
    },
  });
}

async function buscarRolPorNombre(nombre) {
  return prisma.rol.findUnique({
    where: { nombre },
  });
}

module.exports = {
  listarRoles,
  buscarRolPorNombre,
};
