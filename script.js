const API_KEY = 'YOUR_API_KEY_HERE';
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const currentLocationBtn = document.getElementById('currentLocationBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const errorMessage = document.getElementById('errorMessage');
const recentList = document.getElementById('recentList');

let recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];

const weatherIcons = {
    'clear sky': '☀️',
    'few clouds': '🌤️',
    'scattered clouds': '☁️',
    'broken clouds': '☁️',
    'overcast clouds': '☁️',
    'shower rain': '🌧️',
    'rain': '🌧️',
    'light rain': '🌦️',
    'thunderstorm': '⛈️',
    'snow': '❄️',
    'mist': '🌫️',
    'fog': '🌫️'
};

function getWeatherIcon(description) {
    const desc = description.toLowerCase();
    for (let key in weatherIcons) {
        if (desc.includes(key)) {
            return weatherIcons[key];
        }
    }
    return '🌤️';
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
    
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 3000);
}

function formatDate(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
    });
}

async function fetchWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeather(data);
        fetchForecast(data.coord.lat, data.coord.lon);
        addToRecentSearches(city);
    } catch (error) {
        showError('Unable to fetch weather data. Please check the city name.');
    }
}

async function fetchWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        
        const data = await response.json();
        displayWeather(data);
        fetchForecast(lat, lon);
        addToRecentSearches(data.name);
    } catch (error) {
        showError('Unable to fetch weather data for your location.');
    }
}

async function fetchForecast(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        
        const data = await response.json();
        displayForecast(data);
    } catch (error) {
        console.error('Error fetching forecast:', error);
    }
}

function displayWeather(data) {
    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('currentDate').textContent = formatDate(data.dt);
    document.getElementById('temperature').textContent = Math.round(data.main.temp);
    document.getElementById('weatherDescription').textContent = data.weather[0].description;
    document.getElementById('weatherIcon').textContent = getWeatherIcon(data.weather[0].description);
    
    document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
    
    weatherDisplay.classList.remove('hidden');
}

function displayForecast(data) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';
    
    const dailyData = data.list.filter((item, index) => index % 8 === 0).slice(0, 5);
    
    dailyData.forEach(day => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        card.innerHTML = `
            <div class="forecast-date">${formatDate(day.dt)}</div>
            <div class="forecast-icon">${getWeatherIcon(day.weather[0].description)}</div>
            <div class="forecast-temp">${Math.round(day.main.temp)}°C</div>
            <div style="font-size: 0.9em; color: #999; margin-top: 5px;">
                ${day.weather[0].description}
            </div>
        `;
        
        forecastContainer.appendChild(card);
    });
}

function addToRecentSearches(city) {
    if (!recentSearches.includes(city)) {
        recentSearches.unshift(city);
        if (recentSearches.length > 5) {
            recentSearches.pop();
        }
        localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
        displayRecentSearches();
    }
}

function displayRecentSearches() {
    recentList.innerHTML = '';
    recentSearches.forEach(city => {
        const cityBtn = document.createElement('div');
        cityBtn.className = 'recent-city';
        cityBtn.textContent = city;
        cityBtn.addEventListener('click', () => {
            cityInput.value = city;
            fetchWeather(city);
        });
        recentList.appendChild(cityBtn);
    });
}

function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                fetchWeatherByCoords(
                    position.coords.latitude,
                    position.coords.longitude
                );
            },
            () => {
                showError('Unable to retrieve your location.');
            }
        );
    } else {
        showError('Geolocation is not supported by your browser.');
    }
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    } else {
        showError('Please enter a city name.');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

currentLocationBtn.addEventListener('click', getCurrentLocation);

displayRecentSearches();
