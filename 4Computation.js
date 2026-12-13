// Computation in Earth Engine 

//Scenario: fix srtm by *0.1 to the data.
//Import SRTM data
//Map.setOptions('Satellite');
//Map.setCenter(174.0638, -39.2891, 10);
var srtm = ee.Image("CGIAR/SRTM90_V4");
//Map.addLayer(srtm, {palette: ['black', '#f84001', '#ff9407', 'yellow', 'white'],}, 'srtm')

var srtm_fixed = srtm.add(10) //adds 10 to each pixel: check inspector before and after
//Map.addLayer(srtm_fixed, {palette: ['black', '#f84001', '#ff9407', 'yellow', 'white'], min:0, max:2500}, 'srtm_fixed')


// Thresholding operation 
var elevGt1500 = srtm.gt(1500).selfMask()
//Map.addLayer(elevGt1500) // Binary white == true
//Map.addLayer(elevGt1500.selfMask(), {palette:'fuchsia'}, 'gt 1500m', true, 0.7) 
//.selfMask() removes zeros from computation e.g., <1800 = 0 i.e., not mapped

// Distribution of snow line at Mt. T (strm)
// Map pixels categorised as snow (logic: pixel value >  output = 1 or 0)
var snow_line = srtm.gt(1800).selfMask() //height limit
var tree_line = srtm.gt(1015).selfMask()
//Map.addLayer(snow_line, {palette:['black', 'pink']}, 'snow threshold')
//Map.addLayer(tree_line, {palette:['black', 'green']}, 'tree threshold')
// applied to every elevation on a global scale
// RQ: movement of tree lines as climate warms? e.g., up mountain or at higher elevations



//TERRAIN
// Use terrain, an algorithm that returns several topographic variables from an elevation image

//Import data
var elevation = ee.Image("CGIAR/SRTM90_V4");
var protected_areas = ee.FeatureCollection("WCMC/WDPA/current/polygons");

//Slope
var  slope = ee.Terrain.slope(elevation)

//Add data to map 
//Map.addLayer(elevation,{palette: ['black', 'lime', 'yellow'], min:0, max:2500}, 'elevation')
//Map.addLayer(protected_areas,{color:'darkgreen'}, 'protected_areas' )

//Set center
//Map.setCenter(174.0638, -39.2891, 10);
//Set Map Options
//Map.setOptions('Satellite');



//Region Reducers
//1. calculate the average slope of the national park.

//Find taranaki only 
var taranaki = protected_areas.filter(ee.Filter.eq('NAME','Egmont National Park'))
//Map.addLayer(taranaki, {color: 'orange'}, 'Mt Taranaki')

//Mean slope - spatial reducer
var mean_slope = slope.reduceRegion({
reducer: ee.Reducer.mean(), //compute mean of all slope pixel values in NP
geometry: taranaki, 
scale: 90 //pixel size in meatres; from metadata
})
print('mean_slope', mean_slope)


var protected_areas = ee.FeatureCollection("WCMC/WDPA/current/polygons");
var taranaki = protected_areas.filter(ee.Filter.eq('NAME', 'Egmont National Park'));
//Map.addLayer(taranaki, {color: 'orange'}, 'Mt Taranaki') 
// Apply a spatial reducer to estimate mean slope
var slopeOutput = slope.reduceRegion({reducer: ee.REducer.mean(),
  geomerty : taranaki, 
  scale: 90
})
print ('slopeOutput', slopeOutput)


// Try clipping to see if it's any different.
var taranakiSlope = slope.clip(taranaki)
//Map.addLayer (taranakiSlope, {palette: ['white', 'darkred', 'black'], min:0, max:45}, 'taranaki slope')

var slopeOutput2 = taranakiSlope.reduceRegion({
  reducer: ee.Reducer.mean(), // we compute the mean of all slope pixel values in the national park
  geometry: taranaki,
  scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
})
print ('slopeOutput2', slopeOutput2) // same answer



//2. calculate the maximum and minimum elevation of the park.
// Max elevation - spatial reducer  e.g., Reducer.minMax or Reducer.count
var max_elevation = elevation.reduceRegion({
reducer: ee.Reducer.minMax(), 
geometry: taranaki, 
scale: 90
})
print('max_elevation', max_elevation)


//3. calculate area above 1500m occurs inside the national park.
// Get area of >1500m
var areaGt1500m = elevGt1500 // binary 1 == yes
  .multiply (ee.Image.pixelArea()) // get the area of each pixel
  .reduceRegion({
  reducer: ee.Reducer.sum(), // sum all pixel areas together
  geometry: taranaki,
  scale:90 
})
print ('The area of Taranaki above 1500m (m2)', areaGt1500m) // in square metres
print ('The area of Taranaki above 1500m (km2)', ee.Number(areaGt1500m.get('elevation')).divide(1000 * 1000)) // in square metres



//Image Reducer
var dataset = ee.ImageCollection('WORLDCLIM/V1/MONTHLY');
print (dataset) // 12 images where each one is a month


// Get two months
var jan_climate = ee.Image ("WORLDCLIM/V1/MONTHLY/01")
var july_climate = ee.Image ("WORLDCLIM/V1/MONTHLY/07")


// Select their average temperature bands
var jan_climate_avg = jan_climate.select('tavg') // get average band
  .multiply(0.1);
var july_climate_avg = july_climate.select('tavg')
  .multiply(0.1);

// Set vis parameters
var meanTemperatureVis = {
  min: -40,
  max: 30,
  palette: ['blue', 'purple', 'cyan', 'green', 'yellow', 'red'],
};

Map.addLayer(jan_climate_avg, meanTemperatureVis, 'janClimate')
Map.addLayer(july_climate_avg, meanTemperatureVis, 'julyClimate')
// Inspect them!

// Note the pixel scaling error and fix temp
// Need to divide all pixel values by 10, or multiply by .1 (.multiply(0.1)


// We want to reduce to get the yearly average
var annualMeanTemperature = dataset
  .select('tavg')
  .mean() // this is the reducer
  .multiply(0.1); // scale pixels to real values 
//Map.setCenter(71.7, 52.4, 3);
Map.addLayer(annualMeanTemperature, meanTemperatureVis, 'Mean Annual Temperature');



//Problem of clouds; import Landsat images from 2017
var dataset = ee.ImageCollection('LANDSAT/LC08/C02/T1_TOA')
  .filterDate('2017-01-01', '2017-12-31'); // only images from 2017
var trueColour = dataset.select(['B4', 'B3', 'B2']);
var trueColourVis = {
  min: 0.0,
  max: 0.4,
};
Map.setCenter(146.746, -19.529, 9);
Map.addLayer(trueColour, trueColourVis, 'True Colour Landsat');

// Using median reducer to remove clouds from small image collection for tsv
var LandsatMedian = trueColour.median()
Map.addLayer(LandsatMedian, trueColourVis, 'True Color Median');
