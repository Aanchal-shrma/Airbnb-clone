const Review = require("../models/reviews");
const Listing = require("../models/listing.js");

//Added review

module.exports.addedReview = async (req, res) => {
  let listing = await Listing.findById(req.params.id).populate("reviews");
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  listing.reviews.push(newReview);
  await listing.save();
  await newReview.save();

  listing = await Listing.findById(req.params.id).populate("reviews");

  req.flash("success", "review added");
  res.redirect(`/Listings/${listing._id}`);
};

//Delete review

module.exports.deleteReview = async (req, res) => {
  let { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

  await Review.findByIdAndDelete(reviewId);

  req.flash("success", "review deleted");
  res.redirect(`/Listings/${id}`);
};
