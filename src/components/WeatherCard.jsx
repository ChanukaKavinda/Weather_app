import React from 'react';
import { Droplets, Wind, Thermometer, Sun } from 'lucide-react';

const WeatherCard = ({ data, unit, toggleUnit }) => {
  if (!data) return null;

  // Temperature is now returned in Celsius from our updated weatherApi service
  const tempC = Math.round(data.main.temp);
  const tempF = Math.round((data.main.temp * 9 / 5) + 32);

  const displayTemp = unit === 'C' ? tempC : tempF;

  const getAnimationClass = (condition) => {
    const main = condition.toLowerCase();
    if (main.includes('clear')) return 'animate-weather-sun';
    if (main.includes('cloud')) return 'animate-weather-float';
    if (main.includes('rain') || main.includes('drizzle')) return 'animate-weather-rain';
    if (main.includes('thunderstorm')) return 'animate-weather-storm';
    if (main.includes('snow')) return 'animate-weather-snow';
    return 'animate-weather-float';
  };

  return (
    <div
      className="glass-panel animate-float relative z-10 overflow-hidden"
      style={{
        padding: '2rem',
        width: '100%',
        maxWidth: '450px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          alignItems: 'flex-start'
        }}
      >
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', letterSpacing: '-0.05em', marginBottom: '0.25rem' }}>
            {data.name}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', textTransform: 'capitalize' }}>
            {data.weather[0].description}
          </p>
        </div>

        <button
          onClick={toggleUnit}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '999px',
            padding: '8px 16px',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: '600',
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
        >
          &deg;{unit}
          <span style={{ fontSize: '0.8em', opacity: 0.6 }}>Swap to &deg;{unit === 'C' ? 'F' : 'C'}</span>
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', margin: '1rem 0' }}>
        <img
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
          alt="weather icon"
          className={getAnimationClass(data.weather[0].main)}
          style={{ width: '120px', height: '120px', filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.2))' }}
        />
        <div style={{ fontSize: '5rem', fontWeight: 'bold', lineHeight: 1, letterSpacing: '-0.05em' }}>
          {displayTemp}&deg;
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '0.75rem',
          width: '100%',
          marginTop: '1rem'
        }}
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(0,0,0,0.2)',
          padding: '0.75rem',
          borderRadius: '16px'
        }}>
          <Droplets color="#a0c4ff" size={20} />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Humidity</p>
            <p style={{ fontWeight: '600', fontSize: '1rem' }}>{data.main.humidity}%</p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(0,0,0,0.2)',
          padding: '0.75rem',
          borderRadius: '16px'
        }}>
          <Wind color="#fdffb6" size={20} />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Wind</p>
            <p style={{ fontWeight: '600', fontSize: '1rem' }}>{data.wind.speed}m/s</p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(0,0,0,0.2)',
          padding: '0.75rem',
          borderRadius: '16px'
        }}>
          <Sun color="#ffd6a5" size={20} />
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>UV Index</p>
            <p style={{ fontWeight: '600', fontSize: '1rem' }}>{data.uvi || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
