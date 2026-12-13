//Assignment. Mapping the world’s deep ocean ecosystems.
//Recently, the IUCN has established the global ecosystem typology. 
//This typology now allows us to map all ecosystems on Earth. 
//However, there is no reliable map yet of the world’s deep ocean ecosystems. 
//This means it’s impossible to assess global conservation targets set by the Convention on Biological Diversity
//which require information on how much of each ecosystem type on earth is within a protected area. 
//Your task is to build this map of the world’s major deep ocean ecosystems.


//Part 1. Import the data. Here I suggest you use ETOPO1, though there may be some other datasets available in Earth Engine. 
//You can use the ‘bedrock’ band of this dataset.


//Part 2. Build a raster map of each of the following major ecosystem types. 
//You will need to use the gt and lt functions for images. 
//Hint, you can even combine them into one statement using the .and() function. Don’t forget .selfMask() can help remove the ‘not’ areas from your map, like land.


//Part 3. Add at least one vector dataset to your map. 
//Search the Earth Engine catalogue (or the internet) for at least one useful vector dataset that helps a user understand the distribution of some other key feature of the ocean. 
//Examples of this include protected areas, country EEZ’s, fishing area, high seas, hydrothermal vents and so on. Explain it in the text of your site.


//Part 3. Visualise your map in a standalone earth engine script. 
//We will turn your map into an app for our e-portfolios. 
//That means visualising it in a nice way is a high priority. 
//Remember you can get colour codes from color brewer, coolors, or anywhere else you like to build a categorical map of ecosystem types. 
//Code on your github.