# Weather Dashboard

A responsive weather application that displays current weather conditions and 5-day forecasts for any city worldwide.

## Features

- Real-time weather data
- 5-day weather forecast
- Search by city name
- Current location detection
- Recent searches history
- Temperature, humidity, wind speed, and pressure display
- Clean and intuitive interface
- Responsive design for mobile and desktop

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- OpenWeatherMap API
- Geolocation API
- LocalStorage API

## Setup

1. Clone the repository
2. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
3. Replace `YOUR_API_KEY_HERE` in `script.js` with your API key
4. Open `index.html` in your browser

## API Integration

This project uses the OpenWeatherMap API to fetch weather data. You'll need to:
- Sign up at openweathermap.org
- Generate an API key
- Add the key to the script.js file

## Usage

- Enter a city name and click Search
- Click "Use My Location" for weather at your current location
- View recent searches and click to quickly check those cities again
- See detailed weather information including temperature, humidity, wind, and pressure

## Project Structure

```
weather-dashboard/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Future Enhancements

- Multiple unit systems (Celsius/Fahrenheit)
- Hourly forecast
- Weather alerts
- Air quality index
- UV index
- Weather maps integration
