const mongoose = require("mongoose");
const Review = require("./reviews.js");
const { ref } = require("joi");
const Schema = mongoose.Schema;
const DEFAULT_IMAGE_URL =
  "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60";

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: {
      type: String,
      default: "default-image",
    },
    url: {
      type: String,
      set: (v) => (v && v.trim() !== "" ? v : DEFAULT_IMAGE_URL),
      default: DEFAULT_IMAGE_URL,
    },
  },
  price: Number,
  location: String,
  country: String,

  reviews:[
    {
      type:Schema.Types.ObjectId,
      ref:"Review",
    }
  ]
});

listingSchema.post("findOneAndDelete", async(listing)=>{
  await Review.deleteMany({_id:{$in: listing.reviews}});
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;