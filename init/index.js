const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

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

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({ ...obj, owner: "652d0081ae547c5d37e56b5f" }))
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();

// const updateOwner = async () => {
//   const wrongOwner = "652d0081ae547c5d37e56b5f";
//   const correctOwner = "688e5a99e9c65719f9aa7b85";

//   const result = await Listing.updateMany(
//     { owner: wrongOwner },
//     { $set: { owner: correctOwner } }
//   );
//   console.log(`Matched ${result.matchedCount}, Modified ${result.modifiedCount}`);
// };

// updateOwner()
//   .then(() => mongoose.disconnect())
//   .catch(err => {
//     console.error("Update failed:", err);
//     mongoose.disconnect();
//   });