// const mongoose = require('mongoose');
// const Listing = require("../models/model.js");
// const initData = require("./data.js");

// async function main() {
//     await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
// }
// main().then(() => {
//     console.log("Successful");
// }).catch((err) => {
//     console.log(err);
// })

// const initDB = async () => {
//     await Listing.deleteMany({});
//     initData.data = initData.data.map((obj) => ({
//         ...obj, owner: "6888506581a2802593633a45"
//     }))
//     await Listing.insertMany(initData.data);
//     console.log("Data was saved");
// }
// initDB();   

const mongoose = require("mongoose");
// const fetch = require("node-fetch"); // <-- Add this if using Node.js < v18
const Listing = require("../models/model.js");
const initData = require("./data.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

main()
  .then(() => {
    console.log("✅ MongoDB connection successful");
  })
  .catch((err) => {
    console.log("❌ MongoDB connection failed:", err);
  });

const initDB = async () => {
  await Listing.deleteMany({});

  initData.data = await Promise.all(
    initData.data.map(async (obj) => {
      const query = obj.location;
      const url = `https://api.maptiler.com/geocoding/${encodeURIComponent(query)}.json?key=RFF5kVqpH5LxQz18o8Mf`;

      try {
        const res = await fetch(url);
        const data = await res.json();

        const feature = data.features[0];
        if (feature) {
          const [lng, lat] = feature.geometry.coordinates;
          console.log(`${obj.location} → Lat: ${lat}, Lng: ${lng}`);
          return {
            ...obj,
            latitude: lat,
            longitude: lng,
            owner: "6888506581a2802593633a45",
          };
        } else {
          console.log(`❗ No coordinates found for: ${obj.location}`);
          return { ...obj };
        }
      } catch (err) {
        console.error(`❌ Error geocoding ${obj.location}:`, err.message);
        return { ...obj };
      }
    })
  );

  await Listing.insertMany(initData.data);
  console.log("✅ Data was saved");
};

initDB();
