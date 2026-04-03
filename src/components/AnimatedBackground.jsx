const Particles = ({ count, className, minSize = 1, maxSize = 5, minDuration = 2, maxDuration = 5 }) => {
  return (
    <>
      {[...Array(count)].map((_, i) => {
        const size = Math.random() * (maxSize - minSize) + minSize;
        return (
          <div key={i} className={`particle ${className}`} style={{
            left: `${Math.random() * 100}%`,
            width: `${size}px`,
            height: className.includes('rain') ? `${size * 15}px` : `${size}px`,
            animationDuration: `${Math.random() * (maxDuration - minDuration) + minDuration}s`,
            animationDelay: `${Math.random() * 5}s`,
            opacity: Math.random() * 0.6 + 0.2,
          }} />
        );
      })}
    </>
  );
};

const AnimatedBackground = ({ weatherData }) => {
  const condition = weatherData?.weather[0]?.main?.toLowerCase() || 'clear';
  
  const isRain = condition.includes('rain') || condition.includes('drizzle');
  const isSnow = condition.includes('snow');
  const isClouds = condition.includes('cloud');
  const isThunderstorm = condition.includes('thunderstorm');
  const isMist = ['mist', 'smoke', 'haze', 'dust', 'fog', 'sand', 'ash', 'squall'].some(c => condition.includes(c));
  const isClear = condition.includes('clear');

  // Determine if it's night based on current time vs sunrise/sunset if available
  const now = Date.now() / 1000;
  const isNight = weatherData?.sys ? (now < weatherData.sys.sunrise || now > weatherData.sys.sunset) : false;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      zIndex: 0,
      pointerEvents: 'none',
      background: isNight ? '#050112' : 'transparent',
      transition: 'background 2s ease'
    }}>
      <style>
        {`
          .particle {
            position: absolute;
            background: white;
            border-radius: 50%;
            pointer-events: none;
          }
          
          /* Enhanced Rain */
          .rain {
            background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.8));
            animation: fall linear infinite;
          }
          
          /* Enhanced Snow */
          .snow {
            box-shadow: 0 0 10px white;
            animation: fall-drift linear infinite;
          }

          /* Lightning */
          .lightning-flash {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            opacity: 0;
            z-index: 1;
            animation: flash 5s infinite;
          }

          /* Mist/Fog */
          .mist-layer {
            position: absolute;
            width: 200%;
            height: 100%;
            background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%);
            filter: blur(80px);
            animation: mist-move 30s linear infinite;
          }

          /* Stars */
          .star {
            width: 2px;
            height: 2px;
            background: white;
            border-radius: 50%;
            animation: twinkle var(--d) ease-in-out infinite;
          }

          @keyframes fall {
            from { transform: translateY(-100px) rotate(10deg); }
            to { transform: translateY(110vh) rotate(10deg); }
          }

          @keyframes fall-drift {
            0% { transform: translateY(-100px) translateX(0) rotate(0deg); }
            50% { transform: translateY(50vh) translateX(50px) rotate(180deg); }
            100% { transform: translateY(110vh) translateX(-20px) rotate(360deg); }
          }

          @keyframes flash {
            0%, 92%, 100% { opacity: 0; }
            93% { opacity: 0.6; }
            94% { opacity: 0.2; }
            96% { opacity: 1; }
          }

          @keyframes mist-move {
            from { transform: translateX(-50%); }
            to { transform: translateX(0%); }
          }

          @keyframes twinkle {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.2); }
          }

          @keyframes cloud-drift {
            from { transform: translateX(-100%); }
            to { transform: translateX(100%); }
          }

          .cloud-layer {
            position: absolute;
            background: rgba(255,255,255,0.05);
            border-radius: 50%;
            filter: blur(60px);
            animation: cloud-drift var(--speed) linear infinite;
          }

          .glow-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(100px);
            z-index: -1;
            animation: pulse 10s ease-in-out infinite alternate;
          }

          @keyframes pulse {
            from { transform: scale(1); opacity: 0.4; }
            to { transform: scale(1.4); opacity: 0.7; }
          }
        `}
      </style>

      {/* Dynamic Ambient Glows */}
      {!isNight && (
        <div className="glow-orb" style={{ 
          width: '600px', height: '600px', 
          background: isRain || isThunderstorm ? 'rgba(72, 61, 139, 0.4)' : 'rgba(157, 78, 221, 0.3)',
          top: '-10%', right: '-10%' 
        }} />
      )}

      {/* Stars for Night */}
      {isNight && [...Array(50)].map((_, i) => (
        <div key={i} className="particle star" style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          '--d': `${Math.random() * 3 + 2}s`,
          animationDelay: `${Math.random() * 5}s`
        }} />
      ))}

      {/* Weather Layer: Thunderstorm */}
      {isThunderstorm && <div className="lightning-flash" />}

      {/* Weather Layer: Rain */}
      {(isRain || isThunderstorm) && (
        <>
          <Particles count={100} className="rain" minSize={1} maxSize={2} minDuration={0.8} maxDuration={1.5} />
          <Particles count={50} className="rain" minSize={2} maxSize={3} minDuration={0.5} maxDuration={1} />
        </>
      )}

      {/* Weather Layer: Snow */}
      {isSnow && (
        <>
          <Particles count={40} className="snow" minSize={4} maxSize={8} minDuration={3} maxDuration={6} />
          <Particles count={60} className="snow" minSize={2} maxSize={4} minDuration={5} maxDuration={8} />
        </>
      )}

      {/* Weather Layer: Mist/Fog */}
      {isMist && (
        <>
          <div className="mist-layer" style={{ top: '10%', animationDuration: '40s' }} />
          <div className="mist-layer" style={{ top: '50%', animationDuration: '60s', animationDelay: '-10s' }} />
        </>
      )}

      {/* Weather Layer: Clouds */}
      {isClouds && (
        <>
          <div className="cloud-layer" style={{ width: '800px', height: '400px', top: '10%', '--speed': '60s' }} />
          <div className="cloud-layer" style={{ width: '600px', height: '300px', top: '40%', '--speed': '80s', animationDelay: '-20s' }} />
          <div className="cloud-layer" style={{ width: '1000px', height: '500px', top: '20%', '--speed': '120s', animationDelay: '-40s' }} />
        </>
      )}
    </div>
  );
};

export default AnimatedBackground;
