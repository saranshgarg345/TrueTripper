// map.js
(function () {
    

    const { apiKey, coordinates } = window.mapConfig || {};

    

    // Validate coordinates
    let centerCoords = [0, 0];
    if (Array.isArray(coordinates) && coordinates.length === 2 &&
        !isNaN(coordinates[0]) && !isNaN(coordinates[1])) {
        centerCoords = coordinates.map(Number);
    } else {
        console.warn("Invalid coordinates, defaulting to [0, 0].");
    }

    // Ensure #map exists
    const mapContainer = document.getElementById("map");
    if (!mapContainer) {
        console.error("Map container not found in DOM.");
        return;
    }

    // Initialize map
    const map = new maptilersdk.Map({
        container: "map",
        style: maptilersdk.MapStyle.STREET,
        center: centerCoords,
        zoom: 9,
        apiKey
    });

    // Add controls
    map.addControl(new maptilersdk.NavigationControl());

    // Add marker
    new maptilersdk.Marker({color: "red"})
        .setLngLat(centerCoords)
        .setPopup(new maptilersdk.Popup({ offset: 25 }).setHTML(`<h4>Welcome to WanderLust</h4>`))
        .addTo(map);
    console.log("Map loaded at:", centerCoords);
})();
