const express = require("express");
const router = express.Router({ mergeParams: true });
// Use mergerParams:true beacause the router does not get the id of listings to get it
/* Preserve the req.params values from the parent router. 
 If the parent and the child have conflicting param names, 
 the child’s value take precedence. */
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isOwner } = require("../middleware.js");
const { validateReview, isLoggedIn ,isReviewAuthor } = require("../middleware.js");

/*Reviews */
//Reviews POST route
const reviewController = require("../controller/review.js");

router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// Delete Review Route

router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;