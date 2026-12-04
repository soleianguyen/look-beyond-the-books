// The library information works even if the map cannot load.
const libraryName = document.querySelector('#library-name');
const libraryDescription = document.querySelector('#library-description');
const libraryAddress = document.querySelector('#library-address');
const libraryDetails = document.querySelector('#library-details');
const onlineMap = document.querySelector('#online-map');

const mapStatus = document.querySelector('#map-status');
let centralMarker, memorialMarker, fishMarker, louiseMarker, giuffreMarker;

function showMapMessage(message) {
    mapStatus.textContent = message;
    mapStatus.hidden = false;
}

// Clicking a library updates the information and opens its marker when available.
function central() {
    libraryAddress.textContent = '800 3 St SE, Calgary, AB T2G 2E7';
    libraryName.textContent = 'Central Library';
    libraryDescription.textContent = 'Connection — architecture connecting a city.';
    libraryDetails.href = 'central.html';
    onlineMap.href = 'https://www.google.com/maps/search/?api=1&query=Central+Library+Calgary';
    if (centralMarker) centralMarker.openPopup();
}
function memorial() {
    libraryAddress.textContent = '1221 2 Street SW, Calgary, AB T2R 0W5';
    libraryName.textContent = 'Memorial Park Library';
    libraryDescription.textContent = 'History — a historic civic building with a grand approach.';
    libraryDetails.href = 'memorial.html';
    onlineMap.href = 'https://www.google.com/maps/search/?api=1&query=Memorial+Park+Library+Calgary';
    if (memorialMarker) memorialMarker.openPopup();
}
function fish() {
    libraryAddress.textContent = '11161 Bonaventure Drive SE, Calgary, AB T2J 6S1';
    libraryName.textContent = 'Fish Creek Library';
    libraryDescription.textContent = 'Mountain — a distinctive pyramid-like form.';
    libraryDetails.href = 'fish.html';
    onlineMap.href = 'https://www.google.com/maps/search/?api=1&query=Fish+Creek+Library+Calgary';
    if (fishMarker) fishMarker.openPopup();
}
function louise() {
    libraryAddress.textContent = '1904 14 Ave NW, Calgary, AB T2N 1M5';
    libraryName.textContent = 'Louise Riley Library';
    libraryDescription.textContent = 'Community — a neighbourhood library with a welcoming scale.';
    libraryDetails.href = 'louise.html';
    onlineMap.href = 'https://www.google.com/maps/search/?api=1&query=Louise+Riley+Library+Calgary';
    if (louiseMarker) louiseMarker.openPopup();
}
function giuffre() {
    libraryAddress.textContent = '3223 14 Street SW, Calgary, AB T2T 3V8';
    libraryName.textContent = 'Giuffre Family Library';
    libraryDescription.textContent = 'Landscape — architecture shaped by its hillside setting.';
    libraryDetails.href = 'giuffre.html';
    onlineMap.href = 'https://www.google.com/maps/search/?api=1&query=Giuffre+Family+Library+Calgary';
    if (giuffreMarker) giuffreMarker.openPopup();
}
document.querySelector('#central').addEventListener('click', central);
document.querySelector('#memorial').addEventListener('click', memorial);
document.querySelector('#fish').addEventListener('click', fish);
document.querySelector('#louise').addEventListener('click', louise);
document.querySelector('#giuffre').addEventListener('click', giuffre);

// Leaflet and the map tiles require an internet connection.
if (typeof L === 'undefined') {
    showMapMessage('The map could not load. Please check your connection and try again. You can still select a library from the list.');
} else {
    try {
        const map = L.map('live-map').fitBounds([[50.95177, -114.104388], [51.065467, -114.0549]], {padding: [25, 25]});
        const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
        });
        tiles.on('tileerror', function () {
            showMapMessage('Some map images could not load. Check your connection and try again. You can still select a library from the list.');
        });
        tiles.addTo(map);
        centralMarker = L.circleMarker([51.0453, -114.0549], {radius: 11, color: '#ffffff', weight: 2, fillColor: '#006980', fillOpacity: 1}).addTo(map).bindPopup('Central Library<br>800 3 St SE, Calgary, AB T2G 2E7');
        memorialMarker = L.circleMarker([51.040603, -114.068351], {radius: 11, color: '#ffffff', weight: 2, fillColor: '#9b4438', fillOpacity: 1}).addTo(map).bindPopup('Memorial Park Library<br>1221 2 Street SW, Calgary, AB T2R 0W5');
        fishMarker = L.circleMarker([50.95177, -114.06091], {radius: 11, color: '#ffffff', weight: 2, fillColor: '#39723f', fillOpacity: 1}).addTo(map).bindPopup('Fish Creek Library<br>11161 Bonaventure Drive SE, Calgary, AB T2J 6S1');
        louiseMarker = L.circleMarker([51.065467, -114.104388], {radius: 11, color: '#ffffff', weight: 2, fillColor: '#76519a', fillOpacity: 1}).addTo(map).bindPopup('Louise Riley Library<br>1904 14 Ave NW, Calgary, AB T2N 1M5');
        giuffreMarker = L.circleMarker([51.02552, -114.09515], {radius: 11, color: '#ffffff', weight: 2, fillColor: '#9b6500', fillOpacity: 1}).addTo(map).bindPopup('Giuffre Family Library<br>3223 14 Street SW, Calgary, AB T2T 3V8');
        centralMarker.on('click', central);
        memorialMarker.on('click', memorial);
        fishMarker.on('click', fish);
        louiseMarker.on('click', louise);
        giuffreMarker.on('click', giuffre);
    } catch (error) {
        showMapMessage('The map could not load. Please check your connection and try again. You can still select a library from the list.');
    }
}
