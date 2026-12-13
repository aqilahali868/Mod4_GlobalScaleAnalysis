// =========================================================================
// MB5370 Module 05 — Global Coastal Change (Step 1: Compute & Export Asset)
// =========================================================================

// 1. Import Population (2000 vs 2015) & Nighttime Lights (2000 vs 2013)
var pop2000 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2000_30_sec');
var pop2015 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2015_30_sec');

var nl2000 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000').select(['avg_vis'], ['nightlight']);
var nl2013 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013').select(['avg_vis'], ['nightlight']);

// 2. Compute Temporal Change (End Year minus Start Year)
var popChange = pop2015.subtract(pop2000).rename('pop_change');
var nlChange  = nl2013.subtract(nl2000).rename('nl_change');

// 3. Filter 5-Degree Global Grid to Coastal Bounds Only (856 cells)
var coast = ee.FeatureCollection('projects/UQ_intertidal/dataMasks/naturalEarthCoastline_v1');
var grid5deg = ee.FeatureCollection('users/murrnick/mb5370/worldgrid_5deg')
  .filterBounds(coast.geometry());

// 4. Region Reducers (Mean change per 5-degree coastal cell)
var nlChangeGrid = nlChange.reduceRegions({
  collection: grid5deg,
  reducer: ee.Reducer.mean(),
  scale: 1000
});

var popChangeGrid = popChange.reduceRegions({
  collection: grid5deg,
  reducer: ee.Reducer.mean(),
  scale: 1000
});

// 5. Export Tables to Earth Engine Assets (Click 'Run' in the Tasks tab)
Export.table.toAsset({
  collection: nlChangeGrid,
  description: 'nl_change_coastal_5deg',
  assetId: 'nl_change_coastal_5deg'
});

Export.table.toAsset({
  collection: popChangeGrid,
  description: 'population_change_coastal_5deg',
  assetId: 'population_change_coastal_5deg'
});