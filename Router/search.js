const express = require("express");
const router = express.Router({ mergeParams: true });
const searchController = require("../controllers/search.js");
const wrapAsync = require("../utils/wrapAsync.js");

router.post("/",wrapAsync(searchController.search));

module.exports = router;