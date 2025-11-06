const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage })

const listingController = require("../controllers/listing.js");

//show all listings route/ index route
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    
    upload.single('listing[image]'),
    validateListing,
    isLoggedIn,
    wrapAsync(listingController.createNewListing)
  );
  

//add new listing route
router.get("/new", isLoggedIn, listingController.newListing);

//edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.editListing)
);

//update route and delete route and show listing route
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

module.exports = router;
