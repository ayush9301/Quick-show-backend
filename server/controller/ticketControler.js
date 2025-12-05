const Ticket = require("../Models/TicketModle");
const Booking = require("../Models/BookingModle");
const Show = require("../Models/ShowModel");

const createTicket = async (req, res) => {
  const { bookingId } = req.body;
  const booking = await Booking.findById(bookingId).populate("show");
  if (!booking) return res.status(404).json({ msg: "Booking not found" });

  const show = await Show.findById(booking.show)
    .populate("movie")
    .populate("theater");

  const ticket = await Ticket.create({
    booking: booking._id,
    user: booking.user,
    show: show._id,
    theater: show.theater._id,
    movie: show.movie ? show.movie._id : null,
    seats: booking.seats,
    date: show.date,
    time: show.time,
    language: show.language,
    price: show.price,
  });

  res.status(200).json({
    msg: "Ticket Generated",
    ticket,
  });
};

const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user.id })
      .populate("user")
      .populate("movie")
      .populate("theater")
      .populate("show")
      .populate("booking");

    return res.status(200).json({
      msg: "Your Tickets",
      tickets: tickets || [],
    });
  } catch (error) {
    res.status(500).json({
      msg: "Server Error",
      error: error.message,
    });
  }
};

module.exports = { createTicket, getMyTickets };
