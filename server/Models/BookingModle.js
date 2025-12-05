const { default: mongoose } = require("mongoose");

const bookingScheema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    show: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Show",
      required: true,
    },

    // screenType: {
    //   type: String,
    //   required: true,
    // },
    // language: {
    //   type: String,
    //   required: true,
    // },
    // date: {
    //   type: String,
    //   required: true,
    // },
    // time: {
    //   type: String,
    //   required: true,
    // },

    seats: [
      {
        type: String,
        required: true,
      },
    ],

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timeStamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingScheema);
