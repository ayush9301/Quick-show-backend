const express = require("express");
const {
  addTheater,
  getAllTheater,
  getSingelTheater,
  updateTheater,
} = require("../controller/theaterController");
const adminprotect = require("../middlewear/adminMiddlewear");

const router = express.Router();

router.post("/", adminprotect, addTheater);
router.get("/", getAllTheater);
router.get("/:id", getSingelTheater);
router.put("/:id", adminprotect, updateTheater);

module.exports = router;
