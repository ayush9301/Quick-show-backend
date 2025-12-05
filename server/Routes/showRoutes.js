const express = require("express");
const {
  addShow,
  getSingelShow,
  getAllShow,
  updateShow,
  DeleteShow,
} = require("../controller/showController");
const protect = require("../middlewear/authMIddlerwear");
const adminprotect = require("../middlewear/adminMiddlewear");

const router = express.Router();

router.post("/", adminprotect, addShow);
router.get("/:id", getSingelShow);
router.get("/", getAllShow);
router.put("/:id", adminprotect, updateShow);
router.delete("/:id", adminprotect, DeleteShow);

module.exports = router;
