const Listing = require("../models/model.js");

module.exports.trending = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"trending"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.rooms = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"rooms"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.mountainCity = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"mountain-city"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.swimingPool = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"swiming-pool"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.castle = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"castle"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.mountain = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"mountain"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.camping = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"camping"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.farms = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"farms"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.arctic = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"arctic"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.domes = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"domes"} });
    res.render("./listings/home.ejs" , {allListing});
}

module.exports.playGames = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"play-games"} });
    res.render("./listings/home.ejs" , {allListing});
}
module.exports.boatHome = async(req,res)=>{
    let allListing = await Listing.find({ options: { $in:"boat-home"} });
    res.render("./listings/home.ejs" , {allListing});
}