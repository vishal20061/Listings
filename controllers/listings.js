const Listing = require("../models/model.js");

module.exports.showAll = async (req, res) => {
    const allListing = await Listing.find({});
    res.render("./listings/home.ejs", { allListing });
}

module.exports.newListingGet = (req, res) => {
    res.render("./listings/new.ejs");
}

module.exports.specificListing = async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id)
        .populate({
            path: 'review',
            populate: { path: 'auther' }
        })
        .populate("owner");
    if (!list) {
        req.flash("error", "This listing does not exist.");
        res.redirect("/listings");
    }
    res.render("./listings/show.ejs", { list });
}

module.exports.newListingPost = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;
    let { title, price , description,location, country } = req.body;

    let api = await fetch (`https://api.maptiler.com/geocoding/${encodeURIComponent(
        location,country
    )}.json?key=${process.env.MAP_API_KEY}`);

    let apiRes = await api.json();

    let cordinates = (apiRes.features[0].geometry.coordinates);

    let longitude = (cordinates[0]);
    let  latitude = (cordinates[1]);

    const selectOptions = req.body.options;

    const list = await Listing.insertMany([
        {
            title: title,
            image: {
                filename: filename,
                url: url,
            },
            latitude: latitude,
            longitude: longitude,
            price: price,
            options:selectOptions,
            description: description,
            location: location,
            country: country,
            owner: req.user._id,
        },
    ]);
    req.flash("success", "New Listing Created");
    res.redirect("/listings");
};

module.exports.edit = async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id);
    if (!list) {
        req.flash("error", "Listing you requested for does not exist.");
        res.redirect("/listings");
    }
    let originalUrl = list.image.url;
    let editedUrl = originalUrl.replace("/upload", "/upload/w_250");
    res.render("./listings/edit.ejs", { list, editedUrl });
}

module.exports.update = async (req, res, next) => {
    let { id } = req.params;
    let { title, image, price, description, location, country } = req.body;
    let api = await fetch (`https://api.maptiler.com/geocoding/${encodeURIComponent(
        location
    )}.json?key=${process.env.MAP_API_KEY}`);

    let apiRes = await api.json();

    let cordinates = (apiRes.features[0].geometry.coordinates);
    let longitude = (cordinates[0])
    let latitude = (cordinates[1])
    const selectOptions = req.body.options;

    let list = await Listing.findByIdAndUpdate(id, {
        title: title,
        latitude: latitude,
        longitude: longitude,
        price: price,
        options:selectOptions,
        description: description,
        location: location,
        country: country,
    });

    if (typeof req.file !== 'undefined') {
        let url = req.file.path;
        let filename = req.file.filename;
        list.image = { filename, url };
        await list.save()
    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.delete = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}