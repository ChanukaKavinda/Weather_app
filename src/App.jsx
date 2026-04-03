import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import DailyDetailsCard from './components/DailyDetailsCard';
import ForecastCard from './components/ForecastCard';
import SunDetailsCard from './components/SunDetailsCard';
import WeatherMapCard from './components/WeatherMapCard';
import WeatherTipsCard from './components/WeatherTipsCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import AnimatedBackground from './components/AnimatedBackground';
import { fetchWeatherData } from './services/weatherApi';
import { WifiOff, Clock } from 'lucide-react';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('C'); // 'C' or 'F'

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'));
  };

  return (
    <>
      <AnimatedBackground weatherData={weatherData} />

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center p-6 min-h-screen">
        <div className="text-center mb-8 mt-12 animate-float">
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: '800',
              letterSpacing: '-0.05em',
              background: 'linear-gradient(to right, #e0aaff, #ffffff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '0.5rem'
            }}
          >
            AuraSky
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', padding: 10, margin: 5 }}>
            Enter a city to discover the atmosphere.
          </p>
        </div>

        <SearchBar onSearch={handleSearch} />

        {loading && <LoadingSkeleton />}

        {error && (
          <div
            className="glass-panel"
            style={{
              padding: '1.5rem',
              marginTop: '2rem',
              border: '1px solid rgba(255, 100, 100, 0.3)',
              background: 'rgba(255, 0, 0, 0.1)',
              color: '#ffb3b3'
            }}
          >
            {error}
          </div>
        )}

        {weatherData && !loading && !error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '1rem',
            opacity: weatherData.isOffline ? 1 : 0
          }}>
            {weatherData.isOffline && (
              <div 
                className="glass-panel" 
                style={{ 
                  padding: '6px 16px', 
                  borderRadius: '99px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  color: '#ffadad',
                  border: '1px solid rgba(255,173,173,0.3)'
                }}
              >
                <WifiOff size={16} />
                OFFLINE MODE
              </div>
            )}
            
            {weatherData.lastUpdated && (
              <div style={{ 
                fontSize: '0.85rem', 
                color: 'var(--text-muted)', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem' 
              }}>
                <Clock size={14} />
                Last updated: {new Date(weatherData.lastUpdated).toLocaleString([], { 
                  month: 'short', 
                  day: 'numeric', 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            )}
          </div>
        )}

        {weatherData && !loading && !error && (
          <div
            style={{
              marginTop: '2rem',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '2rem',
              alignItems: 'flex-start',
              paddingBottom: '4rem'
            }}
          >
            <WeatherCard data={weatherData} unit={unit} toggleUnit={toggleUnit} />
            <DailyDetailsCard data={weatherData} unit={unit} />
            <ForecastCard forecast={weatherData.forecast} unit={unit} />
            <SunDetailsCard data={weatherData} />
            <WeatherMapCard data={weatherData} />
            <WeatherTipsCard data={weatherData} />
          </div>
        )}
      </div>
    </>
  );
}

export default App;
