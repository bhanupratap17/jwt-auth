const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller.js");
const authMiddleware = require("../middlewares/authMiddleware");

// step 1 : register route
router.post("/register", authController.register);

// step 2 : login route
router.post("/login", authController.login);

// step 3 : protected profile route
router.get("/profile", authMiddleware, authController.profile);

module.exports = router;
