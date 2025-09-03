require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const connectDB = require("./db");

const announcementsRoute = require("./routes/announcements.route");
const quizzesRoute = require("./routes/quizzes.route");

const app = express();
app.use(express.json());
app.use(morgan("dev"));

// routes
app.use("/api/announcements", announcementsRoute);
app.use("/api/quizzes", quizzesRoute);

// basic error handler
app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }
  res
    .status(err.status || 500)
    .json({ message: err.message || "Server error" });
});

const port = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
  app.listen(port, () => console.log("Server listening on", port));
});
