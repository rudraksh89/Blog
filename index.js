const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const userRoute = require("./routes/user");
const blogRoute = require("./routes/blog");
const cookieParser = require('cookie-parser');
const { checkForAuthenticationCookie } = require("./middleware/authentication");
const Blog = require('./models/blog');

const app = express();
const port = 2000;

mongoose.connect('mongodb://localhost:27017/blogify')
  .then(() => console.log("Mongo connected"))
  .catch((err) => console.error("Mongo connection error:", err));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Middleware to parse form data - MUST come before routes
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie('token'));
app.use(express.static(path.resolve("./public")));
app.use('/user', userRoute);
app.use("/blog",blogRoute);


app.get('/', async(req, res) => {
  const allBlogs = await Blog.find({})
  res.render("home",{
    user : req.user,
    blogs : allBlogs,
  });
});

app.listen(port, () => console.log(`Server started at http://localhost:${port}`));