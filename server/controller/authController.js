const User = require("../Models/Usermodel");
const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const Register = async (req, res) => {
  let { name, email, phone, password } = req.body;

  if (!name || !email || !phone || !password) {
    res.status(404);
    throw new Error("Please Fill All Details");
  }
  const emailExist = await User.findOne({ email: email });
  const PhoneExist = await User.findOne({ phone: phone });
  if (emailExist || PhoneExist) {
    res.status(404);
    throw new Error("user already exist");
  }
  if (phone.length !== 10) {
    res.status(404);
    throw new Error("Please Enter valid Phone No.");
  }
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(password, salt);

  const user = await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
  });

  if (!user) {
    res.status(400);
    throw new Error("user Not Register");
  }

  res.status(200).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    isActive: user.isActive,
    isAdmin: user.isAdmin,
    createdAt: user.createdAt,
    token: generateToken(user.id),
  });
  //   console.log(req.body);
};
const Login = async (req, res) => {
  const { email, password } = req.body;

  if (!password || !email) {
    res.status(404);
    throw new Error("Please Fill All Details");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error(" User Not Found");
  }

  const ismatch = await bcrypt.compareSync(password, user.password);

  if (!ismatch) {
    res.status(404);
    throw new Error("Incorrect password. Please try again.");
  }
  res.status(200).json({
    message: "user Loged in",
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    isActive: user.isActive,
    isAdmin: user.isAdmin,
    createdAt: user.createdAt,
    token: generateToken(user._id),
    // password: user.password,
  });
};

const AllUser = async (req, res) => {
  const alluser = await User.find();
  if (!alluser) {
    res.status(404);
    throw new Error(" Users Not Found");
  }
  if (alluser.length === 0) {
    return res.status(404).json({ msg: "No users found" });
  }
  res.status(200).json({
    msg: "All User Hear",
    alluser,
  });
};

const privateController = (req, res) => {
  console.log(req.user);

  res.json({
    msg: "i am privateController only for loged in users acces me",
  });
};

//  Generate token

const generateToken = (id) => {
  let token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "10d" });
  return token;
};

module.exports = { Register, Login, AllUser, privateController };
