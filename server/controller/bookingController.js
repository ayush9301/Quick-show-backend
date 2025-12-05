const Booking = require("../Models/BookingModle");
const Show = require("../Models/ShowModel");

const addBooking = async (req, res) => {
  const { show, seats, status } = req.body;

  if (!show || !seats || seats.length === 0) {
    res.status(400);
    throw new Error("Please Fill All Details");
  }

  const seatsArray = Array.isArray(seats) ? seats : seats.toString().split(",");

  const addbooking = await Booking.create({
    user: req.user.id,
    show: show,
    seats: seatsArray,
    status,
  });

  if (!addbooking) {
    res.status(404);
    throw new Error("Booking Not Added");
  }

  res.status(200).json({
    msg: "Booking Added",
    addbooking,
  });
};

const getUserBookings = async (req, res) => {
  const getuserbookings = await Booking.find({ user: req.user.id })
    .populate("user")
    .populate("show");
  if (!getuserbookings) {
    res.status(404);
    throw new Error("Bookings Not Found");
  }
  res.status(200).json({
    msg: "My Bookings Hear",
    getuserbookings,
  });
};

const updateBookings = async (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(404).json({ msg: "Status Required" });
  }
  const updatebookings = await Booking.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!updatebookings) {
    res.status(404);
    throw new Error("Bookings Not Updated");
  }

  res.status(200).json({
    msg: "Bookings Updated",
    updatebookings,
  });
};

const getAllBooking = async (req, res) => {
  const getallbooking = await Booking.find().populate("user").populate("show");

  if (!getallbooking) {
    res.status(404);
    throw new Error("Bookings Not Found");
  }

  res.status(200).json({
    msg: "All Bookings Hear",
    getallbooking,
  });
};

const getBookedSeatsByShow = async (req, res) => {
  const { showId } = req.params;

  const bookings = await Booking.find({ show: showId });

  let seats = [];
  bookings.forEach((b) => {
    seats.push(...b.seats);
  });

  const uniqueSeats = [...new Set(seats)];

  res.status(200).json({
    msg: "Booked seats fetched",
    bookedSeats: uniqueSeats,
  });
};

module.exports = {
  addBooking,
  getAllBooking,
  getUserBookings,
  updateBookings,
  getBookedSeatsByShow,
};
