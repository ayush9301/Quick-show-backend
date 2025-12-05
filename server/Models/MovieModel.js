const { default: mongoose, Types } = require("mongoose");

const moviesScheema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "please enter name"],
    },

    description: {
      type: String,
      required: [true, "please enter name"],
    },
    duration: {
      type: String,
      required: [true, "please enter Movie Duration"],
    },
    rating: {
      type: Number,
      required: [true, "please enter rating"],
    },

    genre: {
      type: String,
      required: [true, "please enter movie type"],
    },
    price: {
      type: Number,
      required: [true, "please enter name"],
    },
    language: {
      type: [String],
      required: [true, "please enter language"],
    },

    releaseDate: {
      type: Date,
      required: [true, "please enter language"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },

    poster: {
      type: String,
      required: [true, "please enter posterUrl"],
    },
    trailerUrl: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", moviesScheema);
