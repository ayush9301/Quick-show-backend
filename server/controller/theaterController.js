const Theater = require("../Models/TheaterModel");

const addTheater = async (req, res) => {
  const { name, location, screenTypes, isActive } = req.body;

  if (!name || !location || !screenTypes || screenTypes.length === 0) {
    res.status(404);
    throw new Error("Please Fill All Details");
  }
  const screensArray = req.body.screenTypes.toString().split(",");

  const addtheater = await Theater.create({
    name,
    location,
    screenTypes: screensArray,
    isActive,
  });

  if (!addtheater) {
    res.status(404);
    throw new Error("Theater Not Created");
  }

  res.status(200).json({
    msg: "Theater Created",
    addtheater,
  });
};

const getSingelTheater = async (req, res) => {
  const getsingeltheater = await Theater.findById(req.params.id);
  if (!getsingeltheater) {
    res.status(404);
    throw new Error("Theater Not Found");
  }

  res.status(200).json({
    msg: "Single Theater Hear",
    getsingeltheater,
  });
};

const updateTheater = async (req, res) => {
  req.body.screenTypes = req.body.screenTypes?.toString().split(",") || [];

  const updatetheater = await Theater.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
    }
  );
  if (!updatetheater) {
    res.status(404);
    throw new Error("Theater Not Updated");
  }

  res.status(200).json({
    msg: "Theater Updated",
    updatetheater,
  });
};

const getAllTheater = async (req, res) => {
  const getalltheater = await Theater.find();

  if (!getalltheater) {
    res.status(404);
    throw new Error("Theater Not Found");
  }

  res.status(200).json({
    msg: "All Theater Hear",

    getalltheater,
  });
};

module.exports = { addTheater, getSingelTheater, getAllTheater, updateTheater };
