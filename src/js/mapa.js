if (document.querySelector('#mapa')) {
    const map = L.map('mapa').setView([-32.175991613652755, -64.11324039139001], 16);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    L.marker([-32.175991613652755, -64.11324039139001]).addTo(map)
        .bindPopup(`
            <h2 class="mapa__heading">DevWebCamp</h2>
            <p class="mapa__texto">Anfiteatro Municipal Luis Amaya</p>
        `)
        .openPopup();
}