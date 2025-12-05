const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Booking",
    required: true,
  },

  show: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Show",
    required: true,
  },

  theater: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Theater",
    required: true,
  },

  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: false,
  },

  seats: [String],

  date: String,
  time: String,
  language: String,
  screenType: String,

  totalPrice: Number,
});

module.exports = mongoose.model("Ticket", TicketSchema);
