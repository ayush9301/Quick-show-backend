const { default: mongoose } = require("mongoose");

const userScheema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true , 'please enter name'],
    },
    email: { type: String, required: [true , 'please enter email'], unique: true },
    phone: { type: String, required: [true , 'please enter phone'], unique: true },
    password: { type: String, required: [true , 'please enter passwod'] },
    isActive: { type: Boolean, required: true, default: true },
    isAdmin: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timeStamps: true,
  }
);

module.exports = mongoose.model("User", userScheema);
