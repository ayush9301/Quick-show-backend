const Movie = require("../Models/MovieModel");

const addMovies = async (req, res) => {
  let {
    title,
    description,
    duration,
    rating,
    genre,
    price,
    language,
    releaseDate,
    isActive,
    poster,
    trailerUrl,
  } = req.body;

  if (
    !title ||
    !description ||
    !duration ||
    !rating ||
    !genre ||
    !price ||
    !language ||
    !releaseDate ||
    !poster ||
    !trailerUrl
  ) {
    res.status(404);
    throw new Error("Please Fill All Details");
  }

  const languageArr = req.body.language.toString().split(",");

  const addMovie = await Movie.create({
    title,
    description,
    duration,
    rating,
    genre,
    price,
    language: languageArr,
    releaseDate,
    poster,
    isActive,

    trailerUrl,
  });

  if (!addMovie) {
    res.status(404);
    throw new Error("Movie Not Created");
  }

  res.status(200).json({
    msg: "Movie Created",

    addMovie,
  });
};
const getAllMovies = async (req, res) => {
  const getallmovies = await Movie.find();

  if (!getallmovies) {
    res.status(404);
    throw new Error("Movie Not Found");
  }

  res.status(200).json({
    msg: "All Movies Hear",

    getallmovies,
  });
};

const getSingelMovie = async (req, res) => {
  const getsingelmovie = await Movie.findById(req.params.id);
  if (!getsingelmovie) {
    res.status(404);
    throw new Error("Movie Not Found");
  }

  res.status(200).json({
    msg: "Single Movie Hear",

    getsingelmovie,
  });
};

const updateMovie = async (req, res) => {
  // req.body.language = convertToArray(req.body.language);

  const updatemovie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updatemovie) {
    res.status(404);
    throw new Error("Movie Not Found");
  }

  res.status(200).json({
    msg: " Movie Updated",
    updatemovie,
  });
};

module.exports = { getAllMovies, getSingelMovie, addMovies, updateMovie };
