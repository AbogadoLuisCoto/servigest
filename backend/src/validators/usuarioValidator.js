const { z } = require("zod");

const ROLES_VALIDOS = ["ADMINISTRADOR", "COORDINADOR", "TECNICO", "CLIENTE"];

const idParamSchema = z.object({
  params: z.object({
    id: z.coerce
      .number()
      .int()
      .positive("El ID de usuario debe ser un número positivo."),
  }),
});

const listarUsuariosSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    rol: z.enum(ROLES_VALIDOS).optional(),
    q: z.string().trim().optional(),
    activo: z
      .enum(["true", "false"])
      .transform((val) => val === "true")
      .optional(),
  }),
});

const crearUsuarioSchema = z.object({
  body: z.object({
    nombre: z
      .string()
      .trim()
      .min(2, "El nombre debe tener al menos 2 caracteres.")
      .max(120),
    email: z
      .string()
      .trim()
      .email("Debe ingresar un correo electrónico válido."),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres.")
      .max(100),
    rol: z.enum(ROLES_VALIDOS, {
      errorMap: () => ({
        message:
          "Rol no válido. Use ADMINISTRADOR, COORDINADOR, TECNICO o CLIENTE.",
      }),
    }),
    activo: z.boolean().optional().default(true),
  }),
});

const actualizarUsuarioSchema = z.object({
  params: z.object({
    id: z.coerce
      .number()
      .int()
      .positive("El ID de usuario debe ser un número positivo."),
  }),
  body: z
    .object({
      nombre: z
        .string()
        .trim()
        .min(2, "El nombre debe tener al menos 2 caracteres.")
        .max(120)
        .optional(),
      email: z
        .string()
        .trim()
        .email("Debe ingresar un correo electrónico válido.")
        .optional(),
      rol: z.enum(ROLES_VALIDOS).optional(),
      password: z
        .string()
        .min(8, "La contraseña debe tener al menos 8 caracteres.")
        .max(100)
        .optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "Debe enviar al menos un campo para actualizar.",
    }),
});

const cambiarEstadoUsuarioSchema = z.object({
  params: z.object({
    id: z.coerce
      .number()
      .int()
      .positive("El ID de usuario debe ser un número positivo."),
  }),
  body: z.object({
    activo: z.boolean({
      required_error: "El campo activo (booleano) es obligatorio.",
      invalid_type_error: "El campo activo debe ser verdadero o falso.",
    }),
  }),
});

const actualizarPerfilSchema = z.object({
  body: z.object({
    nombre: z
      .string()
      .trim()
      .min(2, "El nombre debe tener al menos 2 caracteres.")
      .max(120),
  }),
});

module.exports = {
  idParamSchema,
  listarUsuariosSchema,
  crearUsuarioSchema,
  actualizarUsuarioSchema,
  cambiarEstadoUsuarioSchema,
  actualizarPerfilSchema,
};
