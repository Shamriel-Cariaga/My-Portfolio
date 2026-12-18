/* ========================================
   1. INITIALIZE THE MAP
======================================== */

// Create the Leaflet map
const map = L.map("mymap");

// Set OpenStreetMap as the tile layer
L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
}).addTo(map);


/* ========================================
   2. PINNED LOCATIONS
======================================== */

// Store all locations in an array
const locations = [

    {
        id: "1",
        name: "My Home",
        description: "My place of residence in Manolo Fortich, Bukidnon.",
        lat: 8.369387199501304,
        lng: 124.86897339073991,
        zoom: 18,
        type: "home"
    },

    {
        id: "2",
        name: "Manolo Fortich Gymnasium",
        description: "Sports facility in Manolo Fortich, Bukidnon.",
        lat: 8.368502750647156,
        lng: 124.86662264123923,
        zoom: 18,
        type: "gym"
    },

    {
        id: "3",
        name: "Northern Bukidnon State College",
        description: "Educational institution in Manolo Fortich, Bukidnon.",
        lat: 8.3601644,
        lng: 124.8683384,
        zoom: 18,
        type: "school"
    },

    {
        id: "4",
        name: "Jollibee Manolo Fortich",
        description: "Jollibee branch in Manolo Fortich, Bukidnon.",
        lat: 8.3674375,
        lng: 124.8654375,
        zoom: 18,
        type: "restaurant"
    },

    {
        id: "5",
        name: "Manolo Fortich Public Market",
        description: "Local public market in Manolo Fortich, Bukidnon.",
        lat: 8.365631490598718,
        lng: 124.86520911708658,
        zoom: 18,
        type: "market"
    },

    {
        id: "6",
        name: "Manolo Fortich Plaza",
        description: "Town plaza in Manolo Fortich, Bukidnon.",
        lat: 8.368048976205568,
        lng: 124.86631150499075,
        zoom: 18,
        type: "plaza"
    },

    {
        id: "7",
        name: "Manolo Fortich Hypermart",
        description: "Large retail store in Manolo Fortich, Bukidnon.",
        lat: 8.367316567233415,
        lng: 124.86715371862226,
        zoom: 18,
        type: "hypermart"
    },

    {
        id: "8",
        name: "Pizza Kid Manolo Fortich",
        description: "Pizza Kid branch in Manolo Fortich, Bukidnon.",
        lat: 8.357501215989693,
        lng: 124.86527282360201,
        zoom: 18,
        type: "pizzaRestaurant"
    },

    {
        id: "9",
        name: "Manolo Fortich Police Station",
        description: "Police station in Manolo Fortich, Bukidnon.",
        lat: 8.369500605244069,
        lng: 124.8680624863424,
        zoom: 18,
        type: "police"
    },

    {
        id: "10",
        name: "Manolo Fortich Fire Station",
        description: "Fire station in Manolo Fortich, Bukidnon.",
        lat: 8.369372459025577,
        lng: 124.86787567049596,
        zoom: 18,
        type: "fire"
    }

];


/* ========================================
   3. CUSTOM MARKER ICONS
======================================== */

//Home marker icon
const homeIcon = L.divIcon({
    className: "",
    html: '<div class="home-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

//Gymnasium marker icon
const gymIcon = L.divIcon({
    className: "",
    html: '<div class="gym-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

// NBSC marker icon
const nbscIcon = L.divIcon({

    className: "",
    html: '<div class="nbsc-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

// Jollibee marker icon
const jollibeeIcon = L.divIcon({

    className: "",
    html: '<div class="jollibee-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

//Market marker icon
const marketIcon = L.divIcon({

    className: "",
    html: '<div class="market-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

//Plaza marker icon
const plazaIcon = L.divIcon({
    className: "",
    html: '<div class="plaza-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

//Hypermart marker icon
const hypermartIcon = L.divIcon({
    className: "",
    html: '<div class="hypermart-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

//Pizzakid marker icon
const pizzakidIcon = L.divIcon({
    className: "",
    html: '<div class="pizzakid-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

//Police Station marker icon
const policeIcon = L.divIcon({
    className: "",
    html: '<div class="police-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

//Fire Station marker icon
const fireIcon = L.divIcon({
    className: "",
    html: '<div class="fire-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
});

/* ========================================
   4. CREATE MAP MARKERS
======================================== */

// Store marker references
const markers = [];

// Get the dropdown element
const locationDropdown =
    document.getElementById("locationDropdown");

// Create a marker for every location
locations.forEach(function(location) {

    // Select the appropriate marker icon
    let selectedIcon;

    if (location.type === "school") {
        selectedIcon = nbscIcon;
    }
    else if (location.type === "restaurant") {
        selectedIcon = jollibeeIcon;
    }
    else if (location.type === "market") {
        selectedIcon = marketIcon;
    }
    else if (location.type === "hypermart") {
        selectedIcon = hypermartIcon;
    }
    else if (location.type === "plaza") {
        selectedIcon = plazaIcon;
    }
    else if (location.type === "pizzaRestaurant") {
        selectedIcon = pizzakidIcon;
    }
    else if (location.type === "police") {
        selectedIcon = policeIcon;
    }
    else if (location.type === "fire") {
        selectedIcon = fireIcon;
    }
    else {
        selectedIcon = nbscIcon;
    }

    // Create marker
    const marker = L.marker(
        [location.lat, location.lng],
        {
            icon: selectedIcon
        }
    ).addTo(map);

    // Create popup content
    const popupContent = `
        <div>
            <div class="popup-title">
                ${location.name}
            </div>

            <p>${location.description}</p>

            <small>
                Latitude: ${location.lat}<br>
                Longitude: ${location.lng}
            </small>
        </div>
    `;

    // Attach popup to marker
    marker.bindPopup(popupContent);

    // Save marker and location information
    markers.push({
        marker: marker,
        location: location
    });

    // Add location to dropdown
    const option = document.createElement("option");

    option.value = location.id;
    option.textContent = location.name;

    locationDropdown.appendChild(option);

});


/* ========================================
   5. DISPLAY ALL LOCATIONS
======================================== */

// Get all marker coordinates
const locationBounds = L.latLngBounds(
    locations.map(function(location) {
        return [location.lat, location.lng];
    })
);

// Automatically adjust map to show all markers
map.fitBounds(locationBounds, {
    padding: [60, 60],
    maxZoom: 15
});


/* ========================================
   6. FUNCTION TO FIND A LOCATION
======================================== */

function findLocation(locationId) {

    // Find selected location
    const selected = markers.find(function(item) {
        return item.location.id === locationId;
    });

    // Stop if location does not exist
    if (!selected) {
        return;
    }

    // Get selected location coordinates
    const lat = selected.location.lat;
    const lng = selected.location.lng;
    const zoom = selected.location.zoom;

    // Move map to the selected location
    map.flyTo(
        [lat, lng],
        zoom,
        {
            animate: true,
            duration: 1.5
        }
    );

    // Open the selected marker popup
    selected.marker.openPopup();

}


/* ========================================
   7. LOCATION DROPDOWN
======================================== */

// Detect dropdown selection
locationDropdown.addEventListener("change", function() {

    const locationId = this.value;

    // Find and display selected location
    if (locationId !== "") {
        findLocation(locationId);
    }

});


/* ========================================
   8. SEARCH PINNED LOCATIONS
======================================== */

// Get search elements
const searchInput =
    document.getElementById("locationSearch");

const searchResults =
    document.getElementById("searchResults");

const clearSearch =
    document.getElementById("clearSearch");


// Search when the user types
searchInput.addEventListener("input", function() {

    // Get search keyword
    const searchText = this.value.toLowerCase().trim();

    // Clear previous results
    searchResults.innerHTML = "";

    // Hide results if input is empty
    if (searchText === "") {
        searchResults.style.display = "none";
        return;
    }

    // Search location names and descriptions
    const filteredLocations = markers.filter(function(item) {

        const name =
            item.location.name.toLowerCase();

        const description =
            item.location.description.toLowerCase();

        return (
            name.includes(searchText) ||
            description.includes(searchText)
        );

    });


    // Display message if no location is found
    if (filteredLocations.length === 0) {

        const noResult = document.createElement("div");

        noResult.className = "no-results";
        noResult.textContent = "No pinned location found.";

        searchResults.appendChild(noResult);

        searchResults.style.display = "block";

        return;
    }


    // Display matching locations
    filteredLocations.forEach(function(item) {

        const result = document.createElement("div");

        result.className = "search-result-item";
        result.textContent = item.location.name;

        // Select a search result
        result.addEventListener("click", function() {

            // Zoom to selected location
            findLocation(item.location.id);

            // Update dropdown selection
            locationDropdown.value = item.location.id;

            // Display selected location in search bar
            searchInput.value = item.location.name;

            // Hide search results
            searchResults.style.display = "none";

        });

        searchResults.appendChild(result);

    });

    // Show search results
    searchResults.style.display = "block";

});


/* ========================================
   9. CLEAR SEARCH
======================================== */

clearSearch.addEventListener("click", function() {

    // Clear search field
    searchInput.value = "";

    // Hide search results
    searchResults.style.display = "none";

    // Remove previous search results
    searchResults.innerHTML = "";

    // Return focus to search field
    searchInput.focus();

});


/* ========================================
   10. HIDE SEARCH RESULTS
======================================== */

// Hide results when clicking outside search area
document.addEventListener("click", function(event) {

    if (!event.target.closest(".search-container")) {

        searchResults.style.display = "none";

    }

});


/* ========================================
   11. ZOOM OUT BUTTON
======================================== */

const zoomOutBtn =
    document.getElementById("zoomOutBtn");

zoomOutBtn.addEventListener("click", function() {

    // Zoom out one level
    map.zoomOut();

});


/* ========================================
   12. SHOW ALL LOCATIONS BUTTON
======================================== */

const showAllBtn =
    document.getElementById("showAllBtn");

showAllBtn.addEventListener("click", function() {

    // Display all pinned locations
    map.fitBounds(locationBounds, {
        padding: [60, 60],
        maxZoom: 15
    });

    // Reset dropdown
    locationDropdown.value = "";

    // Clear search
    searchInput.value = "";
    searchResults.innerHTML = "";
    searchResults.style.display = "none";

});


/* ========================================
   13. RESPONSIVE MAP
======================================== */

// Refresh map dimensions after page loads
window.addEventListener("load", function() {

    map.invalidateSize();

});

// Refresh map dimensions when window resizes
window.addEventListener("resize", function() {

    map.invalidateSize();

});