# MB5370 — Global Scale Analysis (Google Earth Engine)

Cloud-based geospatial analyses and remote sensing workflows developed in **Google Earth Engine (JavaScript API)** for *MB5370: Techniques in Marine Science 1* at James Cook University.

## Background & Aims
1. **Global Deep-Sea Ecosystems & Seabed Governance (`DeepOcean.js`):** Classifies global bathymetry and seafloor slope into four IUCN Global Ecosystem Typology benthic units (Continental/Island Slopes, Abyssal Plains, Hadal Trenches, and Submarine Canyons) and overlays external National Exclusive Economic Zone (EEZ) boundaries to evaluate habitat distribution across national waters and the High Seas (deep-sea mining context).
2. **Local-Scale Coral Habitat Accessibility (`FieldProject.js`):** Buffers 10 tropical marine research stations to an `800 m` unsupported shore-snorkel radius and quantifies benthic `Coral/Algae` area (`m²` and `ha`) to identify the highest-value site for low-cost fieldwork.
3. **Global Coastal Change (`Nightlights.js`):** Evaluates decadal shifts in human population count and nighttime light intensity across coastal 5-degree grid cells using server-side region reductions and batch exports.

## Repository Structure
* `1Intro.js` — Earth Engine JavaScript syntax, client-side vs. server-side computing (`ee.Number`), and list generation.
* `2Data Structures & Filters.js` — Vector (`FeatureCollection`) and raster (`Image`) filtering by attributes, dates, and spatial bounds.
* `3Activity.js` — Allen Coral Atlas reef extent, geomorphic zonation, and benthic habitat visualisation.
* `4Computation.js` — Terrain derivatives (`ee.Terrain.slope`), pixel thresholding, region reducers, and cloud-free Landsat median composites.
* `DeepOcean.js` — Standalone Earth Engine App script mapping IUCN deep-sea ecosystems with an external EEZ vector overlay and interactive UI legend.
* `FieldProject.js` — Multi-station `800 m` buffer analysis and CSV export ranking research stations by accessible coral area.
* `Nightlights.js` — 1&2 Coastal grid filtering (`filterBounds`) and batch asset exports for global population and nighttime light change.

## Dataset Origins
* **ETOPO1 Global Relief Model (`NOAA/NGDC/ETOPO1`):** 1 arc-minute global bathymetry (`bedrock` band) used for deep-sea ecosystem depth and slope classification.
* **Allen Coral Atlas v2.0 (`ACA/reef_habitat/v2_0`):** Global 5 m benthic habitat classification (`benthic` band, class `15` = Coral/Algae).
* **National EEZ Boundaries:** External vector shapefile sourced from *Marine Regions* and uploaded to Earth Engine Assets.
* **GPWv4.11 Population Count (`CIESIN/GPWv411/GPW_Population_Count`) & DMSP-OLS Nighttime Lights (`NOAA/DMSP-OLS/NIGHTTIME_LIGHTS`):** Global human footprint time series (2000–2015).
