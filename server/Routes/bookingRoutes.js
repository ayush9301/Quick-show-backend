const express = require("express");
const { Register, Login } = require("../controller/authController");
const {
  addBooking,
  getAllBooking,
  getUserBookings,
  updateBookings,
  getBookedSeatsByShow,
} = require("../controller/bookingController");
const protect = require("../middlewear/authMIddlerwear");
const adminprotect = require("../middlewear/adminMiddlewear");

const router = express.Router();

router.post("/", protect, addBooking);
router.get("/", adminprotect, getAllBooking);
router.get("/show/:showId", getBookedSeatsByShow);

router.get("/:id", protect, getUserBookings);
router.put("/:id", adminprotect, updateBookings);

module.exports = router;
