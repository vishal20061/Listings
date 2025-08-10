const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview , isLoggedIn } = require("../middlewares.js");
const reviewController = require("../controllers/reviews.js");

// Create Review route

router.post("/", isLoggedIn ,validateReview ,wrapAsync(reviewController.createReview))

// Review delete route

router.delete("/:reviewId", wrapAsync(reviewController.deleteReview))

module.exports = router;