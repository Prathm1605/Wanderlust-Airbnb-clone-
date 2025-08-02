const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const port = 8080;
const methodOverride = require('method-override');
const ExpressError = require("./utils/ExpressError.js");
const ejsMate = require("ejs-mate");
const listings = require("./routes/listings.js");
const reviews = require("./routes/reviews.js");
const session = require("express-session");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// console.log("--- Debugging Schema Import ---");
// console.log("Type of reviewSchema:", typeof reviewSchema);
// console.log("Value of reviewSchema:", reviewSchema);
// console.log("--- End Debugging Schema Import ---");

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const sessionOption = {
  secret:"MySecretSessionCode",
  resave:false,
  saveUninitialized:true,
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")))

app.use(methodOverride('_method'))
app.use(express.urlencoded({ extended: true }))

app.engine("ejs", ejsMate);


app.get("/", (req, res) => {
  res.send("Hi i am root");
})

app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);

/*All the things are noted in the routes folder */
/*Server side listing validation */
// const validateListing = (req, res, next) => {
//   let { error } = listingSchema.validate(req.body);
//   if (error) {
//     let errMsg = error.details.map((el) => el.message).join(",");
//     throw new ExpressError(404, errMsg);
//   } else {
//     next();
//   }
// }

// /*Server side review validations */
// const validateReview = (req, res, next) => {
//   // console.log("Validating review. req.body:", req.body); // Debugging
//   let { error } = reviewSchema.validate(req.body);
//   if (error) {
//     let errMsg = error.details.map((el) => el.message).join(",");
//     // Changed status to 400 (Bad Request) for validation errors
//     throw new ExpressError(400, errMsg);
//   } else {
//     next();
//   }
// };

// //Index route
// app.get("/listings", wrapAsync(async (req, res) => {
//   const dataSet = await Listing.find({})
//   res.render("listings/index.ejs", { dataSet });
// }));

// //New Route --> Grab the info from new route and add that to database show in index route
// app.get("/listings/new", wrapAsync(async (req, res) => {
//   res.render("listings/new.ejs");
// }))

// app.post("/listings", validateListing, wrapAsync(async (req, res, next) => {
//   let newListings = new Listing(req.body.listings);
//   await newListings.save();
//   res.redirect("/listings");
// }))

// //Show route
// app.get("/listings/:id", wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   const listing = await Listing.findById(id).populate("reviews");
//   res.render("listings/show.ejs", { listing });
// }))

// //Edit Route
// app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   const listing = await Listing.findById(id);
//   res.render("listings/edit.ejs", { listing });
// }))
// //Update the edited value
// app.put("/listings/:id", wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   //console.log(req.body.listings)
//   await Listing.findByIdAndUpdate(id, { ...req.body.listings });
//   res.redirect("/listings");
// }))

// //Destroy the route
// app.delete("/listings/:id", wrapAsync(async (req, res) => {
//   let { id } = req.params;
//   let deletedListing = await Listing.findByIdAndDelete(id);
//   console.log(deletedListing);
//   res.redirect("/listings")
// }))

// /*Reviews */
// //Reviews POST route
// app.post("/listings/:id/reviews", validateReview, wrapAsync(async (req, res) => {
//   // console.log("--- DEBUGGING REVIEW SUBMISSION ---");
//   // console.log("Full req.body:", req.body); // This will show you exactly what the form sent
//   // console.log("req.body.review:", req.body.review); // This will confirm if it's undefined
//   let listing = await Listing.findById(req.params.id);
//   let newReview = new Review(req.body.review);

//   listing.reviews.push(newReview);

//   await newReview.save();
//   await listing.save();

//   console.log("Review saved!!");
//   res.redirect(`/listings/${req.params.id}`);
// }))
// //Delete review 
// app.delete("/listings/:id/reviews/:reviewId", wrapAsync(async(req,res)=>{
//   let{id, reviewId} = req.params;

//   await Listing.findByIdAndUpdate(id, {$pull:{reviews:reviewId}});
//   await Review.findByIdAndDelete(reviewId);

//   res.redirect(`/listings/${id}`);
// }))

//Review Route
//1. Use a named wildcard parameter
//Change your catch-all route to include a parameter name:
app.all("/*splat", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found!!"));
});

//Cast validation error middleware
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something Went Wrong!!" } = err;
  res.status(statusCode).render("listings/error.ejs", { message });
})

app.listen(port, () => {
  console.log(`Listening to the port ${port}`);
})