// =========================================================================
// MB5370 Module 05 (Section 4.7) — Reviewing Exported Global Change Assets
// =========================================================================

// 1. Load finished Population Asset (replace with exact Table ID from the Assets tab)
var popResult = ee.FeatureCollection('users/Mod5_GlobalScaleAnalysis/population_change_coastal_5deg');

// 2. Load precomputed Nighttime Lights 5-degree asset 
var nlResult = ee.FeatureCollection('users/murrnick/mb5370/nl_change_per_5deg_grid');

// 3. Print top 5 coastal growth cells to Console (ePortfolio)
print('Top 5 Coastal Population Change Cells:', popResult.sort('mean', false).limit(5));
print('Top 5 Coastal Nightlight Change Cells:', nlResult.sort('mean', false).limit(5));

// 4. Visualise both layers using .paint()
var empty = ee.Image().byte();

var popPainted = empty.paint({featureCollection: popResult, color: 'mean'});
var nlPainted  = empty.paint({featureCollection: nlResult,  color: 'mean'});

Map.setCenter(120, 15, 3);
Map.addLayer(popPainted, {min: 0, max: 112, palette: ['green', 'yellow', 'orange', 'red']}, 'Coastal Population Change (2000–2015)');
Map.addLayer(nlPainted,  {min: 0, max: 15,  palette: ['#ffffcc', '#a1dab4', '#41b6c4', '#2c7fb8', '#253494']}, 'Coastal Nightlight Change (2000–2013)');