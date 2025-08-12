const Listing = require("../models/listing.js")
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const baseClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
  const dataSet = await Listing.find({})
  res.render("listings/index.ejs", { dataSet });
}

module.exports.new = async (req, res) => {
  res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({
    path: "reviews",
    populate: {
      path: "author",
    },//here we have use nested population so that reviews is populate and review author is also populate
  }).populate("owner");
  if (!listing) {
    console.log("listings doesnt exist");
    req.flash("error", "The listing your trying to see does not exist!");
    return res.redirect("/listings");
  }
  // console.log(listing.owner.username);
  res.render("listings/show.ejs", { listing });
}

module.exports.editListing = async (req, res) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "You must logged in before edit any listing");
    return res.redirect("/login");
  }
  let { id } = req.params;
  const listing = await Listing.findById(id);

  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250")
  res.render("listings/edit.ejs", { listing, originalImageUrl });
}

module.exports.createListing = async (req, res, next) => {
  let response = await baseClient.forwardGeocode({
    query: req.body.listings.location,
    limit: 1
  })
    .send();

  let url = req.file.path;
  let filename = req.file.filename;

  let newListings = new Listing(req.body.listings);
  newListings.image = { url, filename };
  newListings.owner = req.user._id;

  newListings.geometry = response.body.features[0].geometry;

  let savedListing = await newListings.save();
  console.log(savedListing);

  req.flash("success", "New listing created!!");
  res.redirect("/listings");
}

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listings });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  req.flash("success", "Listing updated!!");
  res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async (req, res) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "You must logged in before delete any listing");
    return res.redirect("/login");
  }
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "Listing deleted");
  res.redirect("/listings")
}