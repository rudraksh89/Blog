const { Router } = require("express");
const User = require("../models/user");
const router = Router();

router.get("/signin", (req, res) => {
  return res.render("signin");
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body;
  console.log(email,password);
  try {
    await User.create({
      fullName,
      email,
      password,
    });
    return res.redirect("/");
  } catch (error) {
    console.error("Signup Error:", error.message);
    return res.render("signup", {
      error: "Could not create account. Email might already be in use.",
    });
  }
});

router.post("/signin",(req,res)=>{
  const {email,password} = req.body;
  const user = User.matchPassword(email,password);
  console.log('User',user);
  return res.redirect("/");
})

module.exports = router;