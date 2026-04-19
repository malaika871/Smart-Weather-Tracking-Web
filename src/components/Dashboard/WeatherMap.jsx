import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const WeatherMap = ({ location, weather }) => {
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!location || !mapRef.current) return;

    const { lat, lon } = location;
    
    if (markerRef.current) markerRef.current.remove();

    markerRef.current = L.marker([lat, lon])
      .bindPopup(`
        <div class="text-center">
          <strong>${location.city}, ${location.country}</strong><br/>
          ${Math.round(weather.current.temp)}°C<br/>
          ${weather.current.weather.description}
        </div>
      `)
      .addTo(mapRef.current);

    mapRef.current.setView([lat, lon], 10);
  }, [location, weather]);

  useEffect(() => {
    if (!mapRef.current && location) {
      mapRef.current = L.map('map').setView([location.lat, location.lon], 10);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors',
        maxZoom: 19,
      }).addTo(mapRef.current);
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  if (!location) return null;

  return (
    <div className="glass-card p-4">
      <h3 className="text-xl font-bold mb-4">Weather Map</h3>
      <div id="map" style={{ height: '400px', width: '100%', borderRadius: '1rem' }} />
    </div>
  );
};

export default WeatherMap;