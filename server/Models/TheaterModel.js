const { default: mongoose } = require("mongoose");

const TheaterScheema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: {
      type: String,
      required: true,
    },
    screenTypes: {
      type: [String],
      required: true,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Theater", TheaterScheema);
