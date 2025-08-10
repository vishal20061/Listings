const Listing = require("./models/model.js");
const Review = require("./models/review.js");
const { listingSchema, reviewSchema } = require("./Schema.js");
const ExpressError = require("./utils/ExpressError.js");

isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create listings!");
        res.redirect("/login");
    }
    else {
        next();
    }
};

saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

isOwner = async (req, res, next) => {
    let { id } = req.params;
    const list = await Listing.findById(id);
    if (!list.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of the listing!");
        return res.redirect(`/listings/${id}`)
    }
    next();
}

validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, error);
    } else {
        next();
    }
};

validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, error);
    } else {
        next();
    }
};


module.exports = { isLoggedIn, saveRedirectUrl, isOwner, validateListing, validateReview};