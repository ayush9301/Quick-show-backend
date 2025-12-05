const express = require("express");
const {
  getAllMovies,
  getSingelMovie,
  updateMovie,
  addMovies,
} = require("../controller/movieController");
const adminprotect = require("../middlewear/adminMiddlewear");

const router = express.Router();

router.get("/", getAllMovies);
router.get("/:id", getSingelMovie);
router.put("/:id",adminprotect, updateMovie);
router.post("/", adminprotect, addMovies);

module.exports = router;
