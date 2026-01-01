// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    const weatherGrid = document.getElementById('weatherGrid');
    const searchInput = document.getElementById('searchInput');

    // Function to create a weather card
    function createWeatherCard(cityData) {
        const card = document.createElement('div');
        card.className = 'weather-card';

        card.innerHTML = `
            <div class="city-name">
                <span class="city-icon">📍</span>
                <div>
                    <div>${cityData.city}</div>
                    <div style="font-size: 0.9rem; color: #666; font-weight: normal;">${cityData.cityEn}</div>
                </div>
            </div>
            <div class="temp-container">
                <div class="temp-box temp-high">
                    <div class="temp-label">High</div>
                    <div class="temp-value">${cityData.high}°C</div>
                </div>
                <div class="temp-box temp-low">
                    <div class="temp-label">Low</div>
                    <div class="temp-value">${cityData.low}°C</div>
                </div>
            </div>
        `;

        return card;
    }

    // Function to render weather cards
    function renderWeatherCards(data) {
        weatherGrid.innerHTML = '';

        if (data.length === 0) {
            weatherGrid.innerHTML = `
                <div class="no-results">
                    No cities found matching your search.
                </div>
            `;
            return;
        }

        data.forEach(cityData => {
            const card = createWeatherCard(cityData);
            weatherGrid.appendChild(card);
        });
    }

    // Function to filter cities based on search
    function filterCities(searchTerm) {
        const filtered = weatherData.filter(city => {
            const searchLower = searchTerm.toLowerCase();
            return city.city.includes(searchTerm) ||
                   city.cityEn.toLowerCase().includes(searchLower);
        });
        return filtered;
    }

    // Search input event listener
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value;
        const filteredData = filterCities(searchTerm);
        renderWeatherCards(filteredData);
    });

    // Initial render - display all cities
    renderWeatherCards(weatherData);
});
