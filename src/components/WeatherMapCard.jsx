import React from 'react';
import { MapContainer, TileLayer, LayersControl, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icon in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to recenter map when coordinates change
const RecenterMap = ({ lat, lon }) => {
  const map = useMap();
  React.useEffect(() => {
    map.setView([lat, lon], 10);
  }, [lat, lon, map]);
  return null;
};

const WeatherMapCard = ({ data }) => {
  if (!data || !data.coord) return null;
  const { lat, lon } = data.coord;
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  return (
    <div 
      className="glass-panel animate-float relative z-10 overflow-hidden"
      style={{
        padding: '2rem',
        width: '100%',
        maxWidth: '920px', // Span across two columns if possible or just be large
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minHeight: '450px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>
            Interactive Weather Radar
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Rain, Clouds, and Satellite tracking for {data.name}
          </p>
        </div>
        <div style={{ 
          background: 'rgba(255,255,255,0.1)', 
          padding: '6px 12px', 
          borderRadius: '99px',
          fontSize: '0.75rem',
          fontWeight: '600',
          color: 'var(--primary-color)'
        }}>
          LIVE RADAR
        </div>
      </div>

      <div style={{ flex: 1, minHeight: '300px', borderRadius: '16px', overflow: 'hidden' }}>
        <MapContainer 
          center={[lat, lon]} 
          zoom={10} 
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="OpenStreetMap">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
            </LayersControl.BaseLayer>
            
            <LayersControl.BaseLayer name="Satellite">
              <TileLayer
                attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />
            </LayersControl.BaseLayer>

            <LayersControl.Overlay checked name="Precipitation (Rain/Snow)">
              <TileLayer
                url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
              />
            </LayersControl.Overlay>

            <LayersControl.Overlay name="Clouds">
              <TileLayer
                url={`https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
              />
            </LayersControl.Overlay>
          </LayersControl>

          <Marker position={[lat, lon]}>
            <Popup>
              {data.name}: {Math.round(data.main.temp)}&deg;C
            </Popup>
          </Marker>
          
          <RecenterMap lat={lat} lon={lon} />
        </MapContainer>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '1rem',
        marginTop: '0.5rem'
      }}>
        <div style={{ 
          padding: '0.75rem', 
          background: 'rgba(255,255,255,0.03)', 
          borderRadius: '12px',
          fontSize: '0.8rem'
        }}>
          <span style={{ color: 'var(--text-muted)' }}>Coordinates:</span> {lat.toFixed(2)}, {lon.toFixed(2)}
        </div>
        <div style={{ 
          padding: '0.75rem', 
          background: 'rgba(255,255,255,0.03)', 
          borderRadius: '12px',
          fontSize: '0.8rem',
          textAlign: 'right'
        }}>
          <span style={{ color: 'var(--text-muted)' }}>Mode:</span> Dynamic Layering Enabled
        </div>
      </div>
    </div>
  );
};

export default WeatherMapCard;
