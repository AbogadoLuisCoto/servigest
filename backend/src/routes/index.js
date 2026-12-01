const express = require("express");
const router = express.Router();
const authRoutes = require("./authRoutes");
const usuarioRoutes = require("./usuarioRoutes");
const rolRoutes = require("./rolRoutes");

router.use("/auth", authRoutes);
router.use("/usuarios", usuarioRoutes);
router.use("/roles", rolRoutes);

module.exports = router;
