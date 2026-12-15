// ============================================================================
//Mapping Global Deep Ocean Ecosystems (IUCN GET M3)
// ============================================================================

// 1. Load global bathymetry (ETOPO1 bedrock band, elevation in meters)
var etopo = ee.Image('NOAA/NGDC/ETOPO1').select('bedrock');

// Calculate seabed slope in degrees (required for Submarine Canyons M3.2)
var slope = ee.Terrain.slope(etopo);

// 2. Define IUCN Global Ecosystem Typology (GET) Deep Sea Ecosystems
// Note: Depths are negative values in ETOPO1
var hadal = etopo.lt(-6000).selfMask();                                 // M3.6: > 6000m depth
var abyssal = etopo.gte(-6000).and(etopo.lt(-3000)).selfMask();         // M3.3: 3000 - 6000m depth
var slopes = etopo.gte(-3000).and(etopo.lt(-250)).selfMask();           // M3.1: 250 - 3000m depth
var canyons = etopo.lt(-200).and(slope.gt(6)).selfMask();               // M3.2: > 200m depth & > 6 deg slope

// 3. Load uploaded external vector dataset (Marine Regions World EEZ v12)
// Replace with your actual uploaded Asset ID from the Assets tab:
var eez = ee.FeatureCollection('users/Mod5_GlobalScaleAnalysis/World_EEZ_boundaries');


// 4. Custom Categorical Colour Palette (ColorBrewer-inspired high-contrast)
Map.setOptions('SATELLITE');
Map.setCenter(155.0, -18.0, 3); // Centered on Coral Sea / Western Pacific trenches

Map.addLayer(slopes,  {palette: ['#41b6c4']}, 'Continental & Island Slopes (250–3000m)');
Map.addLayer(abyssal, {palette: ['#225ea8']}, 'Abyssal Plains (3000–6000m)');
Map.addLayer(hadal,   {palette: ['#081d58']}, 'Hadal Trenches & Troughs (>6000m)');
Map.addLayer(canyons, {palette: ['#f03b20']}, 'Submarine Canyons (>200m, >6° slope)');

// Style EEZ boundaries as hollow outlines so bathymetry remains visible
var eezOutline = ee.Image().byte().paint({
  featureCollection: eez,
  color: 1,
  width: 1.2
});
Map.addLayer(eezOutline, {palette: ['#ffeda0']}, 'Maritime Boundaries / EEZ (Marine Regions v12)');

// 5. Build UI Legend & Title Panel for the GEE App
var legend = ui.Panel({
  style: {position: 'bottom-left', padding: '10px 14px', backgroundColor: 'rgba(255, 255, 255, 0.92)'}
});

legend.add(ui.Label({
  value: 'Global Deep Ocean Ecosystems (IUCN GET)',
  style: {fontWeight: 'bold', fontSize: '14px', margin: '0 0 6px 0'}
}));

var makeRow = function(color, name) {
  var colorBox = ui.Label({style: {backgroundColor: color, padding: '8px', margin: '0 8px 4px 0'}});
  var description = ui.Label({value: name, style: {margin: '0 0 4px 0', fontSize: '12px'}});
  return ui.Panel({widgets: [colorBox, description], layout: ui.Panel.Layout.Flow('horizontal')});
};

legend.add(makeRow('#41b6c4', 'M3.1 Continental & Island Slopes (250–3000 m)'));
legend.add(makeRow('#225ea8', 'M3.3 Abyssal Plains (3000–6000 m)'));
legend.add(makeRow('#081d58', 'M3.6 Hadal Trenches & Troughs (>6000 m)'));
legend.add(makeRow('#f03b20', 'M3.2 Submarine Canyons (>200 m, >6° slope)'));
legend.add(makeRow('#ffeda0', 'Maritime Boundaries / EEZ (Marine Regions)'));

Map.add(legend);
