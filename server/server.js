const express = require("express");
const connectdb = require("../Dbconfig");
const errorHandler = require("./middlewear/errorHandler");
const app = express();
require("dotenv").config();

let PORT = process.env.PORT || 5000;
connectdb();


const cors = require("cors");
app.use(cors());




app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/movies", require("./Routes/movieRoutes"));
app.use("/api/theater", require("./Routes/theaterRoutes"));
app.use("/api/show", require("./Routes/showRoutes"));
app.use("/api/booking", require("./Routes/bookingRoutes"));
app.use("/api/ticket", require("./Routes/ticketRoutes"));

app.use("/", (req, res) => {
  res.send("welcome to Quick-Show");
});

app.use(errorHandler);

app.listen(PORT, (req, res) => {
  console.log(`server runing at ${PORT}`);
});
