const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing");

main()
  .then(() => console.log("connection setup"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wander-lust");
}

const initDb = async () => {
  await Listing.deleteMany();
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "68dc4f94a1d036c906d8228e",
  }));
  await Listing.insertMany(initData.data);
};

initDb();
