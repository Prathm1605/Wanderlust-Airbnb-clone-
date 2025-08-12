const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const {storage} = require("../cloudConfig.js")
const multer  = require('multer')
const upload = multer({storage})

//controller
const listingController = require("../controller/listing.js")

router
  .route("/")
  //Index route
  .get(wrapAsync(listingController.index))
  .post(validateListing,upload.single("listings[image]"), wrapAsync(listingController.createListing));

//New Route --> Grab the info from new route and add that to database show in index route
router.get("/new", isLoggedIn, wrapAsync(listingController.new))

router
  .route("/:id")
  //Show route
  .get(wrapAsync(listingController.showListing))
  //Update the edited value
  .put(isOwner,upload.single("listings[image]"), wrapAsync(listingController.updateListing))
  //Destroy the route
  .delete(isOwner, wrapAsync(listingController.deleteListing));

//Edit Route
router.get("/:id/edit", wrapAsync(listingController.editListing));
module.exports = router;