const Show = require("../models/Shows");

exports.addNewShow = async (req, res) => {
  const newShow = new Show(req.body);
  await newShow.save();
  res.json(newShow);
};

exports.updateShow = async (req, res) => {
  const showId = req.params.id;
  const show = await Show.findById(showId);

  const { title, creator, premiere_year, end_year, seasons, genre, rating } =
    req.body;

  if (title !== undefined) show.title = title;
  if (creator !== undefined) show.creator = creator;
  if (premiere_year !== undefined) show.premiere_year = premiere_year;
  if (end_year !== undefined) show.end_year = end_year;
  if (seasons !== undefined) show.seasons = seasons;
  if (genre !== undefined) show.genre = genre;
  if (rating !== undefined) show.rating = rating;

  await show.save();
  res.json(show);
};

exports.deleteShow = async (req, res) => {
  const showId = req.params.id;
  const deletedShow = await Show.findByIdAndDelete(showId);
  const shows = await Show.find();
  const response = {
    message: "Show Deleted",
    deletedShow: deletedShow,
    newShows: shows,
  };
  res.json(response);
};

//Now you can delete, you also formed your response object
//Can you add one more thing to the response object?
//Add the new set of data after deletion

exports.getAllShows = async (req, res) => {
  const show = await Show.find();
  res.json(show);
};

exports.getShowById = async (req, res) => {
  const showId = req.params.id;
  const show = await Show.findById(showId);

  res.json(show);
};

exports.getShowByGenre = async (req, res) => {
  const genre = req.query.genre;
  const show = await Show.find({ genre: genre });
  res.json(show);
};

exports.getShowByRating = async (req, res) => {
  const ratings = req.query.rating;
  const show = await Show.find({ rating: { $gte: (ratings) } });
  res.json(show);
};

exports.getShowByYear = async (req, res) => {
  const year = req.query.premiere_year;
  const show = await Show.find({premiere_year: {$gte: (year)}});

  res.json(show);
}

exports.getShows = async (req, res) =>{
  const {genre, rating, premiere_year} = req.query
  const requestQuery = {}
  if (genre !== undefined) requestQuery.genre = genre
  if (rating !== undefined) requestQuery.rating = {$gte: rating}
  if (premiere_year !== undefined) requestQuery.premiere_year = {$gte: premiere_year}
  const shows = await Show.find(requestQuery)
  res.json(shows)
}
