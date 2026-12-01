const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const validateMiddleware = require("../middlewares/validateMiddleware");
const {
  idParamSchema,
  listarUsuariosSchema,
  crearUsuarioSchema,
  actualizarUsuarioSchema,
  cambiarEstadoUsuarioSchema,
} = require("../validators/usuarioValidator");

router.use(authMiddleware, roleMiddleware("ADMINISTRADOR"));

/**
 * @openapi
 * /api/usuarios:
 *   get:
 *     tags: [Usuarios]
 *     summary: Listar usuarios con paginación y filtros (solo ADMINISTRADOR)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: rol
 *         schema:
 *           type: string
 *           enum: [ADMINISTRADOR, COORDINADOR, TECNICO, CLIENTE]
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Listado paginado de usuarios
 *   post:
 *     tags: [Usuarios]
 *     summary: Crear usuario (solo ADMINISTRADOR)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, email, password, rol]
 *             properties:
 *               nombre:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               rol:
 *                 type: string
 *                 enum: [ADMINISTRADOR, COORDINADOR, TECNICO, CLIENTE]
 *     responses:
 *       201:
 *         description: Usuario creado
 */
router.get(
  "/",
  validateMiddleware(listarUsuariosSchema),
  usuarioController.listar,
);
router.post(
  "/",
  validateMiddleware(crearUsuarioSchema),
  usuarioController.crear,
);

/**
 * @openapi
 * /api/usuarios/{id}:
 *   get:
 *     tags: [Usuarios]
 *     summary: Obtener usuario por ID (solo ADMINISTRADOR)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *   patch:
 *     tags: [Usuarios]
 *     summary: Actualizar datos de usuario (solo ADMINISTRADOR)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario actualizado
 */
router.get(
  "/:id",
  validateMiddleware(idParamSchema),
  usuarioController.obtenerPorId,
);
router.patch(
  "/:id",
  validateMiddleware(actualizarUsuarioSchema),
  usuarioController.actualizar,
);

/**
 * @openapi
 * /api/usuarios/{id}/estado:
 *   patch:
 *     tags: [Usuarios]
 *     summary: Activar o desactivar usuario sin borrado físico (solo ADMINISTRADOR)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [activo]
 *             properties:
 *               activo:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Estado actualizado
 */
router.patch(
  "/:id/estado",
  validateMiddleware(cambiarEstadoUsuarioSchema),
  usuarioController.cambiarEstado,
);

module.exports = router;
