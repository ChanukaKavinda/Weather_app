import React, { useState, useEffect } from 'react';
import { Sun, Umbrella, ShieldCheck, Heart, Thermometer, Droplets, Activity, ChevronDown, ChevronUp } from 'lucide-react';

const WeatherTipsCard = ({ data }) => {
  const [expandedTip, setExpandedTip] = useState(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  if (!data) return null;

  const getTimeAgo = (timestamp) => {
    if (!timestamp) return 'Just now';
    const seconds = Math.floor((now - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const generateTips = () => {
    const tips = [];
    const { main, uvi, aqi, hourly, weather, lastUpdated } = data;
    const temp = main.temp;

    // 1. UV Index Tip
    if (uvi >= 6) {
      tips.push({
        id: 'uv-high',
        icon: <Sun color="#ffd6a5" size={24} />,
        text: "UV is high — wear SPF 30+ sunscreen and a hat.",
        detail: "Current UV levels are harmful for unprotected skin. Seek shade during midday hours (10am–4pm) and protect your eyes with UV-blocking sunglasses.",
        type: 'warning',
        updated: lastUpdated
      });
    } else if (uvi >= 3) {
      tips.push({
        id: 'uv-mod',
        icon: <ShieldCheck color="#caffbf" size={24} />,
        text: "Moderate UV — consider sunscreen for long stays.",
        detail: "While not extreme, prolonged exposure can still cause damage. If you're planning to stay outdoors for more than 45 minutes, SPF is recommended.",
        type: 'info',
        updated: lastUpdated
      });
    }

    // 2. Rain/Umbrella Tip
    const willRainSoon = hourly?.slice(0, 3).some(h => 
      h.icon.includes('09') || h.icon.includes('10') || h.icon.includes('11')
    );
    if (willRainSoon) {
      tips.push({
        id: 'rain-soon',
        icon: <Umbrella color="#a0c4ff" size={24} />,
        text: "Rain expected soon — carry an umbrella!",
        detail: "Our atmospheric model predicts precipitation within the next 3 hours. It's a good idea to bring a waterproof jacket or an umbrella if headidng out.",
        type: 'action',
        updated: lastUpdated
      });
    } else if (weather[0].main === 'Rain') {
      tips.push({
        id: 'raining-now',
        icon: <Droplets color="#a0c4ff" size={24} />,
        text: "It's currently raining — stay dry out there.",
        detail: "Active precipitation is occurring. Use extra caution while driving and stay indoors if possible to avoid getting soaked.",
        type: 'action',
        updated: lastUpdated
      });
    }

    // 3. Air Quality Tip
    if (aqi <= 2) {
      tips.push({
        id: 'aqi-good',
        icon: <Heart color="#ffadad" size={24} />,
        text: "Good air quality — perfect for outdoor activities!",
        detail: "Pollutant levels are remarkably low. This is an ideal time for high-intensity cardio, outdoor yoga, or just a long walk in the park.",
        type: 'positive',
        updated: lastUpdated
      });
    } else if (aqi >= 4) {
      tips.push({
        id: 'aqi-poor',
        icon: <Activity color="#ff5252" size={24} />,
        text: "Poor air quality — limit your outdoor time.",
        detail: "Elevated levels of atmospheric pollutants detected. Sensitive individuals, children, and the elderly should avoid strenuous outdoor activities.",
        type: 'warning',
        updated: lastUpdated
      });
    }

    // 4. Temperature Tips
    if (temp > 30) {
      tips.push({
        id: 'temp-hot',
        icon: <Sun color="#ffadad" size={24} />,
        text: "It's quite hot — remember to stay hydrated.",
        detail: "Above-average temperatures can lead to heat exhaustion. Drink at least 500ml of water per hour of outdoor activity and wear light, breathable clothing.",
        type: 'warning',
        updated: lastUpdated
      });
    } else if (temp < 10) {
      tips.push({
        id: 'temp-cold',
        icon: <Thermometer color="#a0c4ff" size={24} />,
        text: "Chilly weather — layer up before heading out.",
        detail: "Cold temperatures and wind chill can lower your body heat rapidly. We recommend three layers: a moisture-wicking base, a warm middle, and a windproof shell.",
        type: 'info',
        updated: lastUpdated
      });
    }

    if (tips.length === 0) {
      tips.push({
        id: 'default',
        icon: <Heart color="#ffd6a5" size={24} />,
        text: "Conditions are steady — have a wonderful day!",
        detail: "The current balance of temperature, humidity, and air quality is well within the healthy range for general activities. Enjoy the atmosphere!",
        type: 'positive',
        updated: lastUpdated
      });
    }

    return tips;
  };

  const activeTips = generateTips();

  return (
    <div 
      className="glass-panel animate-float relative z-10 overflow-hidden"
      style={{
        padding: '2rem',
        width: '100%',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        minHeight: '450px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>
          Aura Advice
        </h3>
        <ShieldCheck size={20} color="var(--primary-color)" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {activeTips.map((tip) => (
          <div 
            key={tip.id}
            onClick={() => setExpandedTip(expandedTip === tip.id ? null : tip.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '1.25rem',
              background: expandedTip === tip.id ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.03)',
              borderRadius: '24px',
              border: expandedTip === tip.id ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid rgba(255, 255, 255, 0.08)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.05)', 
                padding: '8px', 
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {tip.icon}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ 
                  fontSize: '0.9rem', 
                  lineHeight: '1.4', 
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.95)'
                }}>
                  {tip.text}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '4px' }}>
                  <p style={{ fontSize: '0.7rem', color: 'rgba(255, 255, 255, 0.4)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Updated {getTimeAgo(tip.updated)}
                  </p>
                </div>
              </div>
              {expandedTip === tip.id ? <ChevronUp size={16} opacity={0.5} /> : <ChevronDown size={16} opacity={0.5} />}
            </div>

            <div style={{ 
              maxHeight: expandedTip === tip.id ? '200px' : '0', 
              overflow: 'hidden', 
              transition: 'all 0.3s ease-in-out',
              opacity: expandedTip === tip.id ? 1 : 0
            }}>
              <div style={{ 
                marginTop: '1rem', 
                padding: '1rem', 
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '0.85rem',
                lineHeight: '1.6',
                color: 'rgba(255, 255, 255, 0.7)',
                fontStyle: 'italic'
              }}>
                {tip.detail}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: 'auto', 
        padding: '1rem', 
        background: 'rgba(157, 78, 221, 0.05)', 
        borderRadius: '16px',
        textAlign: 'center',
        border: '1px solid rgba(157, 78, 221, 0.1)'
      }}>
        <p style={{ fontSize: '0.8rem', opacity: 0.7, fontWeight: '500' }}>
          Tap a tip for professional context.
        </p>
      </div>
    </div>
  );
};

export default WeatherTipsCard;
