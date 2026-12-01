const { z } = require("zod");

const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .trim()
      .email("Debe ingresar un correo electrónico válido."),
    password: z.string().min(1, "La contraseña es requerida."),
  }),
});

const recuperarSchema = z.object({
  body: z.object({
    email: z
      .string()
      .trim()
      .email("Debe ingresar un correo electrónico válido."),
  }),
});

const restablecerSchema = z.object({
  body: z.object({
    token: z
      .string()
      .trim()
      .min(10, "El token de restablecimiento es inválido."),
    nuevaPassword: z
      .string()
      .min(8, "La nueva contraseña debe tener al menos 8 caracteres.")
      .max(100, "La contraseña es demasiado larga."),
  }),
});

module.exports = {
  loginSchema,
  recuperarSchema,
  restablecerSchema,
};
