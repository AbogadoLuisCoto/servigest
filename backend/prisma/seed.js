require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const ROLES_FIJOS = [
  {
    nombre: "ADMINISTRADOR",
    descripcion: "Acceso total a usuarios, roles y administración del sistema",
  },
  { nombre: "COORDINADOR", descripcion: "Coordinación operativa del sistema" },
  { nombre: "TECNICO", descripcion: "Atención técnica asignada" },
  { nombre: "CLIENTE", descripcion: "Usuario cliente del sistema" },
];

async function main() {
  for (const rolData of ROLES_FIJOS) {
    await prisma.rol.upsert({
      where: { nombre: rolData.nombre },
      update: { descripcion: rolData.descripcion },
      create: rolData,
    });
  }

  const rolAdmin = await prisma.rol.findUnique({
    where: { nombre: "ADMINISTRADOR" },
  });

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminNombre = process.env.ADMIN_NOMBRE || "Administrador ServiGest";

  if (!adminEmail || !adminPassword) {
    throw new Error(
      "Faltan ADMIN_EMAIL o ADMIN_PASSWORD en las variables de entorno.",
    );
  }

  const existingAdmin = await prisma.usuario.findUnique({
    where: { email: adminEmail.toLowerCase().trim() },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await prisma.usuario.create({
      data: {
        nombre: adminNombre,
        email: adminEmail.toLowerCase().trim(),
        passwordHash,
        activo: true,
        rolId: rolAdmin.id,
      },
    });
    console.log(`Administrador inicial creado: ${adminEmail}`);
  } else {
    console.log(`Administrador inicial ya existe: ${adminEmail}`);
  }

  console.log("Seed completado con éxito.");
}

main()
  .catch((err) => {
    console.error("Error en seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
