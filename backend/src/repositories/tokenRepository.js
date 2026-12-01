const prisma = require("../config/prisma");

async function crearTokenRestablecimiento({ usuarioId, tokenHash, expiraEn }) {
  return prisma.tokenRestablecimiento.create({
    data: {
      usuarioId,
      tokenHash,
      expiraEn,
    },
  });
}

async function buscarTokenPorHash(tokenHash) {
  return prisma.tokenRestablecimiento.findUnique({
    where: { tokenHash },
    include: {
      usuario: {
        include: { rol: true },
      },
    },
  });
}

async function marcarTokenComoUsado(id) {
  return prisma.tokenRestablecimiento.update({
    where: { id },
    data: { usadoEn: new Date() },
  });
}

async function invalidarTokensAnterioresUsuario(usuarioId) {
  return prisma.tokenRestablecimiento.updateMany({
    where: {
      usuarioId,
      usadoEn: null,
    },
    data: {
      usadoEn: new Date(),
    },
  });
}

module.exports = {
  crearTokenRestablecimiento,
  buscarTokenPorHash,
  marcarTokenComoUsado,
  invalidarTokensAnterioresUsuario,
};
