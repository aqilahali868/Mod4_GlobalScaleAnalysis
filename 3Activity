//Class Activity 

//In a new script navigate the data catalogue and find one image data file to visualise in Earth Engine. 
//Import the image data into your script and visualise it. 
//Now do the same for a feature. 
//When you’re done, click on Get Link and then copy the https path to the Google Doc below. 
//Choose a single image (not an image collection)
//Choose a single feature (not a feature collection - try your best!)
//If you’re having trouble finding it, import it and then use Map.centerObject() to make Earth Engine zoom to it.

var dataset = ee.Image('ACA/reef_habitat/v2_0');

// Teti'aroa, an atoll in French Polynesia.
Map.setCenter(-149.56194, -17.00872, 13);
Map.setOptions('SATELLITE');

// The visualizations are baked into the image properties.

// Example mask application.
var reefExtent = dataset.select('reef_mask').selfMask();
Map.addLayer(reefExtent, {}, 'Global reef extent');

// Geomorphic zonation classification.
var geomorphicZonation = dataset.select('geomorphic').selfMask();
Map.addLayer(geomorphicZonation, {}, 'Geomorphic zonation');

// Benthic habitat classification.
var benthicHabitat = dataset.select('benthic').selfMask();
Map.addLayer(benthicHabitat, {}, 'Benthic habitat');