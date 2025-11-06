const Listing = require("../models/listing");

//index route
module.exports.index = async (req, res) => {
  let allListings = await Listing.find();
  res.render("listings/listing.ejs", { allListings });
};

//add new listing route
module.exports.newListing = (req, res) => {
  res.render("listings/new.ejs");
};

//create new listing route
module.exports.createNewListing = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;

  let newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };
  await newListing.save();
  req.flash("success", "New listing created");
  res.redirect("/Listings");
};

//Edit listing
module.exports.editListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "listing not exist");
    res.redirect("/Listings");
  }

  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload/ w_250")
  req.flash("success", "listing updated");
  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

//update listing

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;

    listing.image = { url, filename };
    await listing.save();
  }

  req.flash("success", "Listing updated");
  res.redirect(`/listings/${id}`);
};

//delete listing

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let deleted = await Listing.findByIdAndDelete(id);
  req.flash("success", "listing deleted");
  res.redirect("/Listings");
};

//show listing route

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "listing not exist");
    res.redirect("/Listings");
  }
  res.render("listings/show.ejs", { listing });
};
