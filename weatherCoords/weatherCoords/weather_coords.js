function showWeatherByCoords(event) {
    event.preventDefault();

    const latInput = document.getElementById('lat').value.trim();
    const lonInput = document.getElementById('lon').value.trim();
    const weatherInfo = document.getElementById('weatherInfo');

    const lat = Number(latInput);
    const lon = Number(lonInput);

    if (
        latInput === '' || lonInput === '' ||
        Number.isNaN(lat) || Number.isNaN(lon) ||
        lat < -90 || lat > 90 ||
        lon < -180 || lon > 180
    ) {
        weatherInfo.innerHTML = '<p>Please enter valid latitude (-90..90) and longitude (-180..180).</p>';
        return;
    }

    const apiKey = 'YOUR_API_KEY'; 
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${apiKey}&units=metric`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const locationName = data.name || 'Unknown location';
            const description = data.weather?.[0]?.description ?? 'N/A';
            weatherInfo.innerHTML = `
                <h2>Weather at (${lat}, ${lon}) — ${locationName}</h2>
                <p>Temperature: ${data.main.temp} &#8451;</p>
                <p>Weather: ${description}</p>
            `;
        })
        .catch(error => {
            console.error('Error fetching weather by coordinates:', error);
            weatherInfo.innerHTML = `<p>Failed to fetch weather (${error.message}). Please try again.</p>`;
        });
}

document.getElementById('coordsWeatherForm').addEventListener('submit', showWeatherByCoords);