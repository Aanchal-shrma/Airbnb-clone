const User = require("../models/user");

//Signup route

module.exports.signup = (req, res) => {
  res.render("users/signup.ejs");
};

//Signup post route

module.exports.signupPost = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    let newUser = new User({ username, email });
    let registerUser = await User.register(newUser, password);
    req.login(registerUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "welcome to wnader-lust");
      res.redirect("/Listings");
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

//Login route

module.exports.login = (req, res) => {
  res.render("users/login.ejs");
};

//Login post route

module.exports.loginPost = async (req, res) => {
  req.flash("success", "welcome to wander lust");
  let redirectUrl = res.locals.redirectUrl || "/Listings";
  res.redirect(redirectUrl);
};

//Logout route

module.exports.logout = (req, res, next) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    req.flash("success", "You are logged out successfully");
    res.redirect("/Listings");
  });
};
