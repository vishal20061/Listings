const Listing = require("../models/model.js") ;

module.exports.search = async(req,res)=>{
    let {searchKeyword} = req.body;
    let list = await Listing.find({ "title" : searchKeyword.trim()})
    let listId = list[0]._id;
    res.redirect(`/listings/${listId}`);
}