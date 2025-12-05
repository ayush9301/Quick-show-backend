const express = require("express");
const { Register, Login, AllUser } = require("../controller/authController");
const adminprotect = require("../middlewear/adminMiddlewear");
const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);
router.get("/all", adminprotect, AllUser);

module.exports = router;
