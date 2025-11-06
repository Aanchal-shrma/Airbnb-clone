const mongoose = require('mongoose');
const Review = require("./reviews")

const listingSchema = new mongoose.Schema({
    title: {
        type: String
    },
    description: {
        type: String
    },
    image: {
        url: String,
        filename: String,
        
        // default: "C:\Users\ACER\OneDrive\Desktop\apnaCollege\img4.jpg",//
        // set: (v) => v === ""? "default value" : v
    },
    price: {
        type: Number
    },
    location: {
        type: String
    },
    country: {
        type: String
    },
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing){
        await Review.deleteMany({_id : {$in: listing.reviews}})
    }
})

const listing = new mongoose.model("listing", listingSchema);

module.exports = listing;