maptilersdk.config.apiKey = mapToken;

const map = new maptilersdk.Map({
  container: "map",
  style: maptilersdk.MapStyle.STREETS,
  center: [longitude, latitude],
  zoom:9,
});

const marker = new maptilersdk.Marker({ color: 'red' })
  .setLngLat([longitude, latitude])
  .setPopup(
    new maptilersdk.Popup({ offset: 25 })
      .setHTML(`<h2>${loc}</h2><h4>Exact location will be provided after booking.</h4>`)
  )
  .addTo(map);

map.on("load", () => {
  map.addSource("circle", {
    type: "geojson",
    data: {
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [longitude, latitude],
      },
    },
  });

  map.addLayer({
    id: "circle-layer",
    type: "circle",
    source: "circle",
    paint: {
      "circle-radius":70, 
      "circle-color": "#58b8efff",
      "circle-opacity": 0.30,
    },
  });
});
