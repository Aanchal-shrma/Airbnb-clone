const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const local = require("passport-local");
const flash = require("connect-flash");
const { saveRedirectUrl } = require("../middleware");

const userController = require("../controllers/user");

//signup route
router
  .route("/signup")
  .get(userController.signup)
  .post(wrapAsync(userController.signupPost));

//login
router
  .route("/login")
  .get(userController.login)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.loginPost
  );

//logout route
router.get("/logout", userController.logout);

module.exports = router;
