const express = require("express");
const router = express.Router({mergeParams:true});
// Use mergerParams:true beacause the router does not get the id of listings to get it
/* Preserve the req.params values from the parent router. 
 If the parent and the child have conflicting param names, 
 the child’s value take precedence. */
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

/*Server side review validations */
const validateReview = (req, res, next) => {
  // console.log("Validating review. req.body:", req.body); // Debugging
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    // Changed status to 400 (Bad Request) for validation errors
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

/*Reviews */
//Reviews POST route
router.post("/", validateReview, wrapAsync(async (req, res) => {
  // console.log("--- DEBUGGING REVIEW SUBMISSION ---");
  // console.log("Full req.body:", req.body); // This will show you exactly what the form sent
  // console.log("req.body.review:", req.body.review); // This will confirm if it's undefined
  let listing = await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);

  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

  console.log("Review saved!!");
  res.redirect(`/listings/${req.params.id}`);
}))
//Delete review 
router.delete("/:reviewId", wrapAsync(async(req,res)=>{
  let{id, reviewId} = req.params;

  await Listing.findByIdAndUpdate(id, {$pull:{reviews:reviewId}});
  await Review.findByIdAndDelete(reviewId);

  res.redirect(`/listings/${id}`);
}))

module.exports = router;