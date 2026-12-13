// Visualising Data Structures 


// Geometry - Vector
// Features - Geometry + metadata/dictionary of properties dictornary, FeatureCollection e.g., multiple shapes/points in 1 dataset
//Image - Raster, ImageCollection = stack of images e.g., time series (data over months)


// Set up Map / Configuration)
//Map.setOptions('Satellite');
//Map.setCenter(174.0638, -39.2891, 10);//boarder of protected area


//Import SRTM data: Search bar "places and datasets for data" 
var srtm = ee.Image("CGIAR/SRTM90_V4")
print(srtm)

// Add image to current map: Inspector shows elevation of pixel selected
//Map.addLayer(srtm, {palette: ['blue','green', 'red'],min: 0, max: 2500}, 'strm');
// {color: [''], min: 0, max: 2500}, 'layer name'
// color setting e.g., color{'blue'} or {palette: ['colour', 'hex code'], min: , max:}


// Set up visualisation parameters
var elevationVis = {
  min: 0, 
  max:2500, 
  palette:['blue','green','yellow', 'red']};
//Add data elevation layer to map w/ cuvtom vis
// focus vis interest on above sea level 
// every value outside of the max will be same colour as max 
//Map.addLayer(srtm, elevationVis, 'Elevation');

//Features
var protected_areas = ee.FeatureCollection("WCMC/WDPA/current/polygons");
Map.addLayer(protected_areas, {color: 'yellow'}, 'Protected Areas');

// How many Protected Areas on Earth based on IUCN List
//.size() function reports the number of rows in the Feature Collection.
var no_pas = protected_areas.size()
print ('Number of protected areas:',no_pas)

//First PA
var first_pa = protected_areas.sort('STATUS_YR').first()
print ('First PA:', first_pa)

//Latest PA
var latest_pa = protected_areas.sort('STATUS_YR', false).first()
print ('Latest PA:', latest_pa)

//How many national parks in level II IUCN
var national_parks = protected_areas.filter(ee.Filter.eq('IUCN_CAT', 'II'));
print('National Park Size', national_parks.size());
Map.addLayer(national_parks, {color: 'lime'}, 'National Parks');

//Temporal Filter
var iucn_pa = national_parks.filter(ee.Filter.lte('STATUS_YR', 2000))
Map.addLayer (iucn_pa, {color: 'white'}, 'PAs in 2000')

//Spatial Filter 
//Import countries data
var countries = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017");
print('countries', countries);
Map.addLayer(countries, {}, 'countries');

//NZ country only
var nz = countries.filter(ee.Filter.eq('country_co', 'NZ'));
Map.addLayer(nz, {color:'white'}, 'NZ');

//Filter.bounds : does it occur within set boundary
var nz_pas = protected_areas.filter(ee.Filter.bounds(nz))
print('Number of PAs in NZ:', nz_pas.size())
Map.addLayer(nz_pas, {color: '#a12a88'}, 'NZ PAs only')

//Filter by location 
var nz_nps = national_parks.filter(ee.Filter.bounds(nz))
print('Number of NPs in NZ:', nz_nps.size())
Map.addLayer(nz_nps, {color: '#4a87f2'}, 'NZ NPs only')

//OR

//Chain scripts together (pipeline)
var nz = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017") //Import countries data
        .filter(ee.Filter.eq('country_co', 'NZ')) // spatial filter to country boarder
var nz_nps = ee.FeatureCollection("WCMC/WDPA/current/polygons") //Import PA data 
        .filter(ee.Filter.eq('IUCN_CAT', 'II')) //text filter to NP category iucn II
        .filter(ee.Filter.bounds(nz))         // NPs within NZ boundry only 
print('Number NPs in NZ', nz_nps.size())
Map.addLayer(nz_nps, {color: '#4a87f2'}, 'NZ National Parks')
