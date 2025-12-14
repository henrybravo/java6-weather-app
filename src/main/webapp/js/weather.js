// Display Date and Time in date-time-widget
function showDateTime() {
    var dateTimeFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'short' });
    var now = new Date();
    var datetimenow = dateTimeFormat.format(now);
    var dateTimeElement = '<span class="widget-item">' + datetimenow + '</span>';
    document.getElementById('date-time-widget').innerHTML = dateTimeElement;
}
showDateTime();

// WMO Weather interpretation codes (WW)
function getWeatherIcon(weathercode) {
    switch (weathercode) {
        case 0: return '<i class="fas fa-sun"></i>';
        case 1: return '<i class="fas fa-sun"></i>';
        case 2: return '<i class="fas fa-cloud-sun"></i>';
        case 3: return '<i class="fas fa-cloud-sun"></i>';
        case 45: return '<i class="fas fa-smog"></i>';
        case 48: return '<i class="fas fa-smog"></i>';
        case 51: return '<i class="fas fa-cloud-rain"></i>';
        case 53: return '<i class="fas fa-cloud-rain"></i>';
        case 55: return '<i class="fas fa-cloud-rain"></i>';
        case 56: return '<i class="fas fa-cloud-rain"></i>';
        case 57: return '<i class="fas fa-cloud-rain"></i>';
        case 61: return '<i class="fas fa-cloud-showers-heavy"></i>';
        case 63: return '<i class="fas fa-cloud-showers-heavy"></i>';
        case 65: return '<i class="fas fa-cloud-showers-heavy"></i>';
        case 66: return '<i class="fas fa-cloud-showers-heavy"></i>';
        case 67: return '<i class="fas fa-cloud-showers-heavy"></i>';
        case 71: return '<i class="fas fa-snowflake"></i>';
        case 73: return '<i class="fas fa-snowflake"></i>';
        case 75: return '<i class="fas fa-snowflake"></i>';
        case 77: return '<i class="fas fa-snowflake"></i>';
        case 80: return '<i class="fas fa-cloud-rain"></i>';
        case 81: return '<i class="fas fa-cloud-rain"></i>';
        case 82: return '<i class="fas fa-cloud-rain"></i>';
        case 85: return '<i class="fas fa-snowflake"></i>';
        case 86: return '<i class="fas fa-snowflake"></i>';
        case 95: return '<i class="fas fa-bolt"></i>';
        case 96: return '<i class="fas fa-bolt"></i>';
        case 99: return '<i class="fas fa-bolt"></i>';
        default: return '<i class="fas fa-cloud"></i>';
    }
}

function searchWeather() {
    var cityInput = document.getElementById('cityInput');
    var city = cityInput.value.trim();
    var resultDiv = document.getElementById('weather-result');
    
    if (!city) {
        resultDiv.innerHTML = '<p class="error">Please enter a city name</p>';
        return;
    }
    
    resultDiv.innerHTML = '<p class="loading"><i class="fas fa-spinner fa-spin"></i> Searching...</p>';
    
    // Use Open-Meteo's geocoding API to get coordinates
    var geocodeUrl = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(city) + '&count=1';
    
    fetch(geocodeUrl)
        .then(function(response) { return response.json(); })
        .then(function(geoData) {
            if (!geoData.results || geoData.results.length === 0) {
                resultDiv.innerHTML = '<p class="error">City not found. Please try another name.</p>';
                return;
            }
            
            var location = geoData.results[0];
            var lat = location.latitude;
            var lon = location.longitude;
            var cityName = location.name;
            var country = location.country || '';
            
            // Fetch weather data
            var weatherUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + 
                            '&longitude=' + lon + '&current_weather=true';
            
            return fetch(weatherUrl)
                .then(function(response) { return response.json(); })
                .then(function(weatherData) {
                    displayWeatherResult(cityName, country, weatherData);
                });
        })
        .catch(function(error) {
            console.error('Error:', error);
            resultDiv.innerHTML = '<p class="error">Error fetching weather data. Please try again.</p>';
        });
}

function displayWeatherResult(cityName, country, data) {
    var resultDiv = document.getElementById('weather-result');
    var current = data.current_weather;
    var units = data.current_weather_units;
    
    var weatherIcon = getWeatherIcon(current.weathercode);
    var locationText = country ? cityName + ', ' + country : cityName;
    
    var html = '<div class="weather-icon">' + weatherIcon + '</div>' +
               '<div class="city-name">' + locationText + '</div>' +
               '<div class="temperature">' + current.temperature + units.temperature + '</div>' +
               '<div class="wind"><i class="fas fa-wind"></i> Wind: ' + 
               current.windspeed + ' ' + units.windspeed + '</div>';
    
    resultDiv.innerHTML = html;
}
