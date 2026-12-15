// ============================================================================
// MB5370 Module 05 Workshop 4: Allen Coral Atlas Reef Station Feasibility
// ============================================================================

// 1. Global variable: max unsupported snorkelling radius (800 m)
var distance = 800;

// 2. Define Research Stations as a FeatureCollection (Table 4 + 5 additional stations)
var stations = ee.FeatureCollection([
  ee.Feature(ee.Geometry.Point([151.91400746, -23.44100605]), {Station: 'Heron Island', Region: 'GBR, Australia'}),
  ee.Feature(ee.Geometry.Point([148.95757924, -20.34639327]), {Station: 'Hamilton Island', Region: 'GBR, Australia'}),
  ee.Feature(ee.Geometry.Point([145.44647541, -14.66767257]), {Station: 'Lizard Island', Region: 'GBR, Australia'}),
  ee.Feature(ee.Geometry.Point([148.81555647, -20.25161732]), {Station: 'Daydream Island', Region: 'GBR, Australia'}),
  ee.Feature(ee.Geometry.Point([146.49992691, -18.63411616]), {Station: 'Orpheus Island', Region: 'GBR, Australia'}),
  ee.Feature(ee.Geometry.Point([147.2833, -9.5333]),          {Station: 'Motupore Island', Region: 'Papua New Guinea'}),
  ee.Feature(ee.Geometry.Point([-149.8267, -17.4908]),        {Station: 'Gump Station (Moorea)', Region: 'French Polynesia'}),
  ee.Feature(ee.Geometry.Point([-88.0815, 16.8027]),          {Station: 'Carrie Bow Cay', Region: 'Belize'}),
  ee.Feature(ee.Geometry.Point([-82.2573, 9.3516]),           {Station: 'Bocas del Toro (STRI)', Region: 'Panama'}),
  ee.Feature(ee.Geometry.Point([123.7583, -5.4667]),          {Station: 'Hoga Island (Wakatobi)', Region: 'Indonesia'})
]);

// 3. Load Allen Coral Atlas (ACA) Benthic Habitat Map (Pixel value 15 = Coral/Algae)
var aca = ee.Image('ACA/reef_habitat/v2_0').select('benthic');
var coralMask = aca.eq(15).selfMask();

// Convert binary coral pixels to area in square meters (m²)
var coralAreaImg = coralMask.multiply(ee.Image.pixelArea()).rename('coral_area_m2');

// 4. Map buffer function across all stations
var bufferStations = function(feature) {
  return feature.buffer(distance);
};
var bufferedStations = stations.map(bufferStations);

// 5. Sum coral area within each 800 m buffer
var coralStats = coralAreaImg.reduceRegions({
  collection: bufferedStations,
  reducer: ee.Reducer.sum(),
  scale: 5
});

// Sort descending by coral area (sum) and print to Console
var sortedStations = coralStats.sort('sum', false);
print('Research Stations Ranked by Coral Area (m² within 800m):', sortedStations);

// Visualise on Map (centered on Heron Island)
Map.setOptions('SATELLITE');
Map.setCenter(151.914, -23.441, 15);
Map.addLayer(coralMask, {palette: ['#ff6f61']}, 'ACA Coral/Algae Habitat');
Map.addLayer(bufferedStations, {color: 'yellow'}, '800m Snorkel Buffer');

// 6. Export sorted results to Google Drive as CSV
Export.table.toDrive({
  collection: sortedStations,
  description: 'ACA_Coral_Stations_Ranked',
  fileNamePrefix: 'aca_coral_stations_ranked',
  fileFormat: 'CSV',
  selectors: ['Station', 'Region', 'sum']
});
