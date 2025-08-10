const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");

const filterController = require("../controllers/filter.js");

router.get("/trending",wrapAsync(filterController.trending));

router.get("/rooms",wrapAsync(filterController.rooms));

router.get("/mountainCity",wrapAsync(filterController.mountainCity));

router.get("/swimingPool", wrapAsync(filterController.swimingPool));

router.get("/castle", wrapAsync(filterController.castle));

router.get("/mountains", wrapAsync(filterController.mountain));

router.get("/camping",wrapAsync( filterController.camping));

router.get("/farms", wrapAsync(filterController.farms));

router.get("/arctic",wrapAsync( filterController.arctic));

router.get("/domes",wrapAsync( filterController.domes));

router.get("/playGames",wrapAsync( filterController.playGames));

router.get("/boatHome", wrapAsync(filterController.boatHome));

module.exports = router;