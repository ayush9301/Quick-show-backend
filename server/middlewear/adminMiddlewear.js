//  check if token  comming with request object //////////////
//  chech if token it is valide
//  if token  is valide extract id frome token\
//   use that id to search user in db
// if user found then run next() to allow authentication
// if anything failse that means unauthorized access

const jwt = require("jsonwebtoken");
const User = require("../Models/Usermodel");
const adminprotect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      console.log(token);

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      //   console.log(decoded);
      let user = await User.findById(decoded.id).select("-password");

      if (!user) {
        res.status(401);
        throw new Error("unauthorize access");
      }

      //   console.log(user);
      req.user = user;

      if (user.isAdmin) {
        next();
      } else {
        res.status(401);
        throw new Error("unauthorize access : admin only");
      }
    } catch (error) {
      res.status(401);
      throw new Error("unauthorize access");
    }
  } else {
    res.status(401);
    throw new Error("unauthorize access");
  }
};

module.exports = adminprotect;
