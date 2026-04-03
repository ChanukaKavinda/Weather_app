import React from 'react';

const ForecastCard = ({ forecast, unit }) => {
  if (!forecast || forecast.length === 0) return null;

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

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
        gap: '1rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>
          7-Day Forecast
        </h3>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '99px' }}>
          Daily
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {forecast.map((day, index) => {
          const isToday = day.day === today;
          
          // Temperature conversion if needed (the API returns Celsius in our new implementation)
          const tempDisplay = unit === 'C' 
            ? Math.round(day.temp) 
            : Math.round((day.temp * 9/5) + 32);

          return (
            <div 
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                background: isToday ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                borderRadius: '16px',
                border: isToday ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid transparent',
                fontWeight: isToday ? '700' : '400',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                <span style={{ width: '100px', color: isToday ? 'white' : 'var(--text-muted)' }}>
                  {day.day}
                </span>
                <img 
                  src={`https://openweathermap.org/img/wn/${day.icon}.png`} 
                  alt={day.condition}
                  className={getAnimationClass(day.icon)}
                  style={{ width: '40px', height: '40px', filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.2))' }}
                />
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.1rem' }}>{tempDisplay}&deg;</span>
                <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>{unit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastCard;
