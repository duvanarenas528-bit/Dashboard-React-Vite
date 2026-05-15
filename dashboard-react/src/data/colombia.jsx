const colombia = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Antioquia" },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [-76, 8], [-75, 8], [-75, 7], [-76, 7], [-76, 8]
        ]]
      }
    },
    {
      type: "Feature",
      properties: { name: "Cundinamarca" },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [-74, 5], [-73, 5], [-73, 4], [-74, 4], [-74, 5]
        ]]
      }
    }
  ]
};

export default colombia;