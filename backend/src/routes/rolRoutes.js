const express = require("express");
const router = express.Router();
const rolController = require("../controllers/rolController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

/**
 * @openapi
 * /api/roles:
 *   get:
 *     tags: [Roles]
 *     summary: Listar roles disponibles (solo ADMINISTRADOR)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de roles
 */
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMINISTRADOR"),
  rolController.listar,
);

module.exports = router;
