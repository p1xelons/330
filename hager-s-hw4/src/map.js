// I. Variables & constants
const accessToken = "pk.eyJ1IjoicDF4ZWxvbnMiLCJhIjoiY213Y2Zrd200MDF5ejJ5cHYzNGFscHg3cSJ9.PeOrmQxuD4ZPBW4d5Vum9w";
let map;

// An example of how our GeoJSON is formatted
// This will be replaced by the GeoJSON loaded from parks.geojson
let geojson = {
	type: "FeatureCollection",
	features: [{
		"type": "Feature",
		"id" : "p79",
		"properties": {
			"title": "Letchworth State Park",
			"description": "Letchworth State Park, renowned as the \"Grand Canyon of the East,\".",
			"url": "https://parks.ny.gov/parks/letchworth",
			"address": "1 Letchworth State Park, Castile, NY 14427",
			"phone": "(585) 493-3600"
		},
		"geometry": {
			"coordinates": [
				-78.051170,
				42.570148
			],
			"type": "Point"
		}
	}]
};

// II. "private" - will not be exported
const initMap = (center) => {
	mapboxgl.accessToken = accessToken;

	map = new mapboxgl.Map({
		container: "map",
		style: "mapbox://styles/mapbox/light-v11",
		center: center,
		zoom: 5.2
	});
	map.addControl(new mapboxgl.NavigationControl({showCompass:false}));
};

const addMarker = (feature, className, clickHandler) => {
	// marker is dic, class name is poi
	const el = document.createElement(`div`);
	el.className = className;
	el.id = feature.id;

	// html for popup
	const html = `
	<b>${feature.properties.title}</b>
	<p>${feature.properties.address}</p>
	<p>${feature.properties.phone}</p>
	`;

	// make marker and popup, add to map
	const marker = new mapboxgl.Marker(el)
		.setLngLat(feature.geometry.coordinates)
		.setPopup(new mapboxgl.Popup({offset:10})
		.setHTML(html))
		.addTo(map);

	// call when marker is clicked
	el.addEventListener("click", () => clickHandler(marker._element.id));
}


// III. "public" - will be exported


const flyTo = (center = [0,0]) => {
	//https://docs.mapbox.com/mapbox-gl-js/api/#map#flyto
	map.flyTo({ center: center });
};

const setZoomLevel = (value=0) => {
	// https://docs.mapbox.com/help/glossary/zoom-level/
	map.setZoom(value);
};

const setPitchAndBearing = (pitch=0,bearing=0) => {
	// https://docs.mapbox.com/mapbox-gl-js/example/live-update-feature/
	// https://docs.mapbox.com/mapbox-gl-js/example/set-perspective/
	map.setPitch(pitch);
	map.setBearing(bearing);
};

const addMarkersToMap = (json, clickHandler) => {
	geojson = json;

	// loop through features
	for (const feature of geojson.features){
		addMarker(feature, "poi", clickHandler);
	}
}

export { initMap, flyTo, setZoomLevel, setPitchAndBearing, addMarkersToMap };