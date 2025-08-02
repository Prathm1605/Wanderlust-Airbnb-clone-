const express = require("express");
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const router = express.Router();

const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(404, errMsg);
  } else {
    next();
  }
}

//Index route
router.get("/", wrapAsync(async (req, res) => {
  const dataSet = await Listing.find({})
  res.render("listings/index.ejs", { dataSet });
}));

//New Route --> Grab the info from new route and add that to database show in index route
router.get("/new", wrapAsync(async (req, res) => {
  res.render("listings/new.ejs");
}))

router.post("/", validateListing, wrapAsync(async (req, res, next) => {
  let newListings = new Listing(req.body.listings);
  await newListings.save();
  res.redirect("/listings");
}))

//Show route
router.get("/:id", wrapAsync(async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate("reviews");
  res.render("listings/show.ejs", { listing });
}))

//Edit Route
router.get("/:id/edit", wrapAsync(async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
}))
//Update the edited value
router.put("/:id", wrapAsync(async (req, res) => {
  let { id } = req.params;
  //console.log(req.body.listings)
  await Listing.findByIdAndUpdate(id, { ...req.body.listings });
  res.redirect("/listings");
}))

//Destroy the route
router.delete("/:id", wrapAsync(async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  res.redirect("/listings")
}))



module.exports = router;