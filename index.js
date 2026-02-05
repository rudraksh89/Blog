const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const userRoute = require("./routes/user");

const app = express();
const port = 2000;

mongoose.connect('mongodb://localhost:27017/blogify')
  .then(() => console.log("Mongo connected"))
  .catch((err) => console.error("Mongo connection error:", err));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Middleware to parse form data - MUST come before routes
app.use(express.urlencoded({ extended: false }));

app.use('/user', userRoute);

app.get('/', (req, res) => {
  res.render("home");
});

app.listen(port, () => console.log(`Server started at http://localhost:${port}`));