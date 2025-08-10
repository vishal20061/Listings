const mongoose = require("mongoose");
const Review = require('./review.js');

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  latitude: Number,
  longitude: Number,
  image: {
    filename: String,
    url: String
  },
  price: {
    type: Number,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  options: [{
    type: String,
    required: true
  }],
  review: [
    {
      type: mongoose.Schema.ObjectId,
      ref: 'Review'
    }
  ],
  owner: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
  }
});

listingSchema.post("findOneAndDelete", async (listing) => {
  await Review.deleteMany({ _id: { $in: listing.review } })
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;