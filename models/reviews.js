const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  rating: Number,
  comment: String,
    createdAt: {
        type: Date,
        default: Date.now,
    },
    author: {
      type: mongoose.Schema.ObjectId,
      ref: "User"
    }
});
module.exports = mongoose.model("Review", reviewSchema);