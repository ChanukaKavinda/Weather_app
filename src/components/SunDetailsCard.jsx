import React from 'react';
import { Sunrise, Sunset, Sun } from 'lucide-react';

const SunDetailsCard = ({ data }) => {
  const [currentTime, setCurrentTime] = React.useState(Math.floor(Date.now() / 1000));

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Math.floor(Date.now() / 1000));
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  if (!data || !data.sys) return null;

  const timezone = data.timezone || 0;
  const sunrise = data.sys.sunrise;
  const sunset = data.sys.sunset;

  const formatLocalTime = (unix) => {
    const d = new Date((unix + timezone) * 1000);
    const hours = d.getUTCHours();
    const minutes = d.getUTCMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const h12 = hours % 12 || 12;
    const mStr = minutes < 10 ? `0${minutes}` : minutes;
    return `${h12}:${mStr} ${ampm}`;
  };

  const daylightSeconds = sunset - sunrise;
  const dh = Math.floor(daylightSeconds / 3600);
  const dm = Math.floor((daylightSeconds % 3600) / 60);
  const daylightStr = `${dh}h ${dm}m`;

  const sunProgress = Math.max(0, Math.min(1, (currentTime - sunrise) / (sunset - sunrise)));
  const isDaylight = currentTime >= sunrise && currentTime <= sunset;

  // Calculate sun position for SVG (radius 40, centered at 50,45)
  const sunX = 10 + (sunProgress * 80);
  const sunY = 45 - (Math.sin(sunProgress * Math.PI) * 40);

  return (
    <div 
      className="glass-panel animate-float relative z-10 overflow-hidden"
      style={{
        padding: '2rem',
        width: '100%',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minHeight: '420px',
        justifyContent: 'space-between'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
            Sun Path
          </h3>
          <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Local time in {data.name}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.6 }}>Daylight</p>
          <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{daylightStr}</p>
        </div>
      </div>

      {/* Enhanced Sun Arc Visualization */}
      <div style={{ position: 'relative', width: '100%', height: '140px', marginTop: '1.5rem' }}>
        <svg viewBox="0 0 100 50" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffd6a5" />
              <stop offset="50%" stopColor="#ffadad" />
              <stop offset="100%" stopColor="#9d4edd" />
            </linearGradient>
            <radialGradient id="sunIndicatorGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#ffd6a5" />
              <stop offset="100%" stopColor="#ffadad" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Main Arc Path */}
          <path 
            d="M 10 45 A 40 40 0 0 1 90 45" 
            fill="transparent" 
            stroke="rgba(255,255,255,0.08)" 
            strokeWidth="1.5" 
            strokeDasharray="2,2"
          />

          {/* Progress Path */}
          <path 
            d="M 10 45 A 40 40 0 0 1 90 45" 
            fill="transparent" 
            stroke="url(#sunGradient)" 
            strokeWidth="2.5" 
            strokeDasharray="126"
            strokeDashoffset={126 - (sunProgress * 126)}
            style={{ transition: 'stroke-dashoffset 2s ease' }}
            opacity={isDaylight ? 1 : 0.3}
          />

          {/* Sunrise Icon Position */}
          <g transform="translate(6, 41)">
            <Sunrise size={8} color="#ffd6a5" strokeWidth={1.5} />
          </g>

          {/* Sunset Icon Position */}
          <g transform="translate(86, 41)">
            <Sunset size={8} color="#ffadad" strokeWidth={1.5} />
          </g>

          {/* Moving Sun Indicator */}
          {isDaylight ? (
            <g transform={`translate(${sunX}, ${sunY})`} style={{ transition: 'all 2s ease' }}>
              <circle r="5" fill="url(#sunIndicatorGradient)" filter="url(#glow)" />
              <Sun size={6} color="white" strokeWidth={3} x="-3" y="-3" />
            </g>
          ) : (
             <circle cx={sunProgress > 0.5 ? 90 : 10} cy="45" r="2" fill="var(--text-muted)" opacity="0.5" />
          )}

          {/* Horizon Line */}
          <line x1="0" y1="45" x2="100" y2="45" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
        </svg>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Sunrise</span>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{formatLocalTime(sunrise)}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', alignItems: 'flex-end' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Sunset</span>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{formatLocalTime(sunset)}</span>
        </div>
      </div>

      <div style={{
        marginTop: '0.75rem',
        padding: '0.8rem',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '16px',
        textAlign: 'center',
        fontSize: '0.85rem',
        fontWeight: '500'
      }}>
        {isDaylight 
          ? `Sunset in ${Math.floor((sunset - currentTime) / 3600)}h ${Math.floor(((sunset - currentTime) % 3600) / 60)}m`
          : currentTime < sunrise 
            ? `Sunrise in ${Math.floor((sunrise - currentTime) / 3600)}h ${Math.floor(((sunrise - currentTime) % 3600) / 60)}m`
            : 'Day is over.'}
      </div>
    </div>
  );
};

export default SunDetailsCard;
