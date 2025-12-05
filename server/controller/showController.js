const Show = require("../Models/ShowModel");

const addShow = async (req, res) => {
  const { movie, theater, screenType, date, time, price, language, isActive } =
    req.body;

  if (
    !movie ||
    !theater ||
    !screenType ||
    !date ||
    !time ||
    !price ||
    !language
  ) {
    res.status(404);
    throw new Error("Please Fill All Details");
  }

  const addshow = await Show.create({
    movie,
    theater,
    screenType,
    date,
    time,
    language,
    price,
    isActive,
  });

  if (!addshow) {
    res.status(404);
    throw new Error("show Not Created");
  }

  res.status(200).json({
    msg: "Show Created",
    addshow,
  });
};

const getSingelShow = async (req, res) => {
  const getsingelshow = await Show.findById(req.params.id)
    .populate("movie")
    .populate("theater");
  if (!getsingelshow) {
    res.status(404);
    throw new Error("Show Not Found");
  }

  res.status(200).json({
    msg: "Single Show Hear",
    getsingelshow,
  });
};

const updateShow = async (req, res) => {
  const updateshow = await Show.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updateshow) {
    res.status(404);
    throw new Error("Show Not Updated");
  }

  res.status(200).json({
    msg: "Show Updated",
    updateshow,
  });
};

const getAllShow = async (req, res) => {
  const getallShow = await Show.find().populate("movie");

  if (!getallShow) {
    res.status(404);
    throw new Error("Shows Not Found");
  }

  res.status(200).json({
    msg: "All Show Hear",

    getallShow,
  });
};

const DeleteShow = async (req, res) => {
  try {
    const deletShow = await Show.findOneAndDelete({ _id: req.params.id });

    if (!deletShow) {
      return res.status(404).json({ message: "Show not found" });
    }

    res.status(200).json({
      msg: "Show Removed",
      deletShow,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addShow, getSingelShow, getAllShow, updateShow, DeleteShow };
