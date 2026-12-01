require("dotenv").config();

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "8h",
};

if (!env.databaseUrl) {
  throw new Error("DATABASE_URL no está definida en el entorno.");
}

if (!env.jwtSecret) {
  throw new Error("JWT_SECRET no está definida en el entorno.");
}

module.exports = env;
