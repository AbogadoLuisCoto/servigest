const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");
const validateMiddleware = require("../middlewares/validateMiddleware");
const {
  loginSchema,
  recuperarSchema,
  restablecerSchema,
} = require("../validators/authValidator");
const { actualizarPerfilSchema } = require("../validators/usuarioValidator");

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Iniciar sesión y obtener JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso
 */
router.post("/login", validateMiddleware(loginSchema), authController.login);

/**
 * @openapi
 * /api/auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Cerrar sesión
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sesión cerrada
 */
router.post("/logout", authMiddleware, authController.logout);

/**
 * @openapi
 * /api/auth/perfil:
 *   get:
 *     tags: [Auth]
 *     summary: Ver perfil del usuario autenticado
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil obtenido
 *   patch:
 *     tags: [Auth]
 *     summary: Editar nombre del propio perfil (no permite cambiar rol)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre]
 *             properties:
 *               nombre:
 *                 type: string
 *     responses:
 *       200:
 *         description: Perfil actualizado
 */
router.get("/perfil", authMiddleware, authController.perfil);
router.patch(
  "/perfil",
  authMiddleware,
  validateMiddleware(actualizarPerfilSchema),
  authController.actualizarPerfil,
);

/**
 * @openapi
 * /api/auth/recuperar:
 *   post:
 *     tags: [Auth]
 *     summary: Solicitar token de restablecimiento de contraseña
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Solicitud procesada
 */
router.post(
  "/recuperar",
  validateMiddleware(recuperarSchema),
  authController.recuperar,
);

/**
 * @openapi
 * /api/auth/restablecer:
 *   post:
 *     tags: [Auth]
 *     summary: Restablecer contraseña usando un token válido de un solo uso
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token, nuevaPassword]
 *             properties:
 *               token:
 *                 type: string
 *               nuevaPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Contraseña actualizada
 */
router.post(
  "/restablecer",
  validateMiddleware(restablecerSchema),
  authController.restablecer,
);

module.exports = router;
