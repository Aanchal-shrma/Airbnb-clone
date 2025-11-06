const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const { validateReview, isLoggedIn, isAuthor } = require("../middleware.js");

const reviewConroller = require("../controllers/reviews.js");

//added review
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewConroller.addedReview)
);

//review delete

router.delete(
  "/:reviewId",
  isLoggedIn,
  isAuthor,
  wrapAsync(reviewConroller.deleteReview)
);

module.exports = router;
