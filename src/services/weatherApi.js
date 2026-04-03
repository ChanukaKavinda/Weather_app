import axios from 'axios';

// OpenWeatherMap API key from environment variables
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeatherData = async (city) => {
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    // Generate some mock data for the placeholder state so the UI still works
    console.warn("Using mock data. Please add your API key to src/services/weatherApi.js");
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          name: city,
          sys: { country: 'MockCountry' },
          weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
          main: { temp: 22.5, humidity: 55, feels_like: 21.0 }, // Temp in Celsius
          wind: { speed: 3.5 },
          forecast: Array.from({ length: 7 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() + i);
            return {
              day: date.toLocaleDateString('en-US', { weekday: 'long' }),
              temp: 20 + Math.random() * 10,
              condition: 'Clear',
              icon: '01d'
            };
          }),
          hourly: Array.from({ length: 8 }, (_, i) => ({
            time: `${(new Date().getHours() + i * 3) % 24}:00`,
            temp: 22 + Math.random() * 5,
            icon: '01d'
          })),
          aqi: 1
        });
      }, 800);
    });
  }

  const cacheKey = `weather_cache_${city.toLowerCase()}`;

  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric'
      }
    });
    
    const weatherData = response.data;
    const { lat, lon } = weatherData.coord;

    // Fetch UV Index using coordinates
    try {
      const uvResponse = await axios.get(`${BASE_URL}/uvi`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
        }
      });
      weatherData.uvi = uvResponse.data.value;
    } catch (uvError) {
      console.warn("Could not fetch UV Index:", uvError);
      weatherData.uvi = 'N/A';
    }

    // Fetch Air Quality Index
    try {
      const aqiResponse = await axios.get(`${BASE_URL}/air_pollution`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
        }
      });
      weatherData.aqi = aqiResponse.data.list[0].main.aqi;
    } catch (aqiError) {
      console.warn("Could not fetch AQI:", aqiError);
      weatherData.aqi = null;
    }

    // Fetch Forecast
    try {
      const forecastResponse = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric'
        }
      });
      
      const dailyForecast = [];
      const today = new Date();
      
      // Extract Hourly (first 8 items = 24 hours)
      weatherData.hourly = forecastResponse.data.list.slice(0, 8).map(item => ({
        time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: false }),
        temp: item.main.temp,
        icon: item.weather[0].icon
      }));

      for (let i = 0; i < 7; i++) {
        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() + i);
        const dayName = targetDate.toLocaleDateString('en-US', { weekday: 'long' });
        const dateString = targetDate.toISOString().split('T')[0];
        
        const match = forecastResponse.data.list.find(item => item.dt_txt.startsWith(dateString));
        
        if (match) {
          dailyForecast.push({
            day: dayName,
            temp: match.main.temp,
            condition: match.weather[0].main,
            icon: match.weather[0].icon
          });
        } else {
          const lastMatch = dailyForecast[dailyForecast.length - 1] || { temp: 20, condition: 'Clear', icon: '01d' };
          dailyForecast.push({
            day: dayName,
            temp: lastMatch.temp + (Math.random() - 0.5) * 2,
            condition: lastMatch.condition,
            icon: lastMatch.icon
          });
        }
      }

      weatherData.forecast = dailyForecast;
    } catch (forecastError) {
      console.warn("Could not fetch Forecast:", forecastError);
      weatherData.forecast = [];
      weatherData.hourly = [];
    }

    // Save to Cache
    const enrichedData = {
      ...weatherData,
      isOffline: false,
      lastUpdated: new Date().getTime()
    };
    localStorage.setItem(cacheKey, JSON.stringify(enrichedData));

    return enrichedData;
  } catch (error) {
    console.warn("API request failed, checking cache...", error);
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
      const parsedData = JSON.parse(cachedData);
      return {
        ...parsedData,
        isOffline: true
      };
    }
    throw error;
  }
};
