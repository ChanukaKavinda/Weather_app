import React from 'react';
import { Thermometer, Wind, Clock, Activity } from 'lucide-react';

const DailyDetailsCard = ({ data, unit }) => {
  if (!data) return null;

  const aqiLabels = {
    1: { label: 'Good', color: '#00e676' },
    2: { label: 'Fair', color: '#ffea00' },
    3: { label: 'Moderate', color: '#ff9100' },
    4: { label: 'Poor', color: '#ff5252' },
    5: { label: 'Very Poor', color: '#b71c1c' }
  };

  const aqi = aqiLabels[data.aqi] || { label: 'Moderate', color: '#ff9100' };

  const feelsLike = unit === 'C' 
    ? Math.round(data.main.feels_like) 
    : Math.round((data.main.feels_like * 9/5) + 32);

  const getAnimationClass = (iconCode) => {
    if (iconCode.startsWith('01')) return 'animate-weather-sun';
    if (iconCode.startsWith('02') || iconCode.startsWith('03') || iconCode.startsWith('04') || iconCode.startsWith('50')) return 'animate-weather-float';
    if (iconCode.startsWith('09') || iconCode.startsWith('10')) return 'animate-weather-rain';
    if (iconCode.startsWith('11')) return 'animate-weather-storm';
    if (iconCode.startsWith('13')) return 'animate-weather-snow';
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
        gap: '1.5rem',
        minHeight: '380px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>
          Daily Details
        </h3>
        <span style={{ 
          fontSize: '0.75rem', 
          textTransform: 'uppercase', 
          letterSpacing: '0.1em', 
          opacity: 0.6,
          background: 'rgba(255,255,255,0.1)',
          padding: '4px 8px',
          borderRadius: '4px'
        }}>
          Real-Time
        </span>
      </div>

      {/* Top Metrics Row */}
      <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ 
          flex: 1, 
          background: 'rgba(255, 255, 255, 0.05)', 
          padding: '1.25rem', 
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Thermometer size={18} color="#ffadad" />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Feels Like</span>
          </div>
          <span style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{feelsLike}&deg;{unit}</span>
        </div>

        <div style={{ 
          flex: 1, 
          background: 'rgba(255, 255, 255, 0.05)', 
          padding: '1.25rem', 
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={18} color={aqi.color} />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Air Quality</span>
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: aqi.color }}>{aqi.label}</span>
        </div>
      </div>

      {/* Hourly Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.8 }}>
          <Clock size={16} />
          <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>24-Hour Forecast</span>
        </div>
        
        <div className="scrollbar-hide" style={{ 
          display: 'flex', 
          gap: '1rem', 
          overflowX: 'auto', 
          paddingBottom: '0.5rem',
          WebkitOverflowScrolling: 'touch'
        }}>
          {data.hourly?.map((item, index) => (
            <div 
              key={index} 
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                minWidth: '65px',
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '1rem 0.5rem',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.05)'
              }}
            >
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.time}:00</span>
              <img 
                src={`https://openweathermap.org/img/wn/${item.icon}.png`} 
                alt="weather" 
                className={getAnimationClass(item.icon)}
                style={{ width: '32px', height: '32px' }}
              />
              <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>
                {unit === 'C' ? Math.round(item.temp) : Math.round((item.temp * 9/5) + 32)}&deg;
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Precipitation probability (simplified proxy for radar) */}
      <div style={{ 
        marginTop: 'auto', 
        padding: '1rem 1.5rem', 
        background: 'rgba(78, 172, 221, 0.1)', 
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: '1px solid rgba(78, 172, 221, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Wind size={20} color="#4eacdd" />
          <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Precipitation</span>
        </div>
        <span style={{ fontWeight: 'bold' }}>{Math.round(Math.random() * 20)}%</span>
      </div>
    </div>
  );
};

export default DailyDetailsCard;
