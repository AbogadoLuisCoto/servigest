const app = require("./src/app");
const env = require("./src/config/env");
const prisma = require("./src/config/prisma");

async function start() {
  try {
    await prisma.$connect();
    console.log("Conexión a PostgreSQL establecida con Prisma.");

    app.listen(env.port, () => {
      console.log(
        `Servidor ServiGest escuchando en http://localhost:${env.port}`,
      );
      console.log(
        `Documentación Swagger en http://localhost:${env.port}/api/docs`,
      );
    });
  } catch (err) {
    console.error("Error al iniciar el servidor:", err);
    process.exit(1);
  }
}

start();
