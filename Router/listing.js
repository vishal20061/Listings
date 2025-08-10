const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const listingController = require("../controllers/listings.js");
const { isLoggedIn, isOwner, validateListing } = require("../middlewares.js");
const multer = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage })

router.route("/")
    .get(wrapAsync(listingController.showAll))
    .post(isLoggedIn, upload.single('image'),validateListing,wrapAsync(listingController.newListingPost))

router.get("/new", isLoggedIn, listingController.newListingGet);

router.route("/:id")
    .get(wrapAsync(listingController.specificListing))
    .patch(isLoggedIn, isOwner, upload.single('image'),validateListing, wrapAsync(listingController.update))
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.delete));

router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.edit));

module.exports = router;