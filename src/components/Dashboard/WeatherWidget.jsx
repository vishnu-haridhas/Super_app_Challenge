import React, { useState, useEffect } from 'react';
import { Cloud, Wind, Droplets, Thermometer } from 'lucide-react';
import './Widgets.css';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {

    setTimeout(() => {
      setWeather({
        temp: 24,
        pressure: 1010,
        wind: 3.7,
        humidity: 83,
        condition: 'Cloudy',
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 1000);
  }, []);

  if (!weather) return <div className="widget-card weather-widget loading">Loading...</div>;

  return (
    <div className="widget-card weather-widget">
      <div className="weather-header">
        <span>{weather.date}</span>
        <span>{weather.time}</span>
      </div>
      <div className="weather-main">
        <div className="weather-icon-temp">
          <Cloud size={48} color="#FFFFFF" />
          <p>{weather.condition}</p>
        </div>
        <div className="vertical-line"></div>
        <div className="weather-temp-pressure">
          <p className="temp">{weather.temp}°C</p>
          <div className="weather-stat">
            <Thermometer size={16} />
            <span>{weather.pressure} mbar Pressure</span>
          </div>
        </div>
        <div className="vertical-line"></div>
        <div className="weather-wind-humidity">
          <div className="weather-stat">
            <Wind size={24} />
            <div className="stat-text">
              <span>{weather.wind} km/h</span>
              <span>Wind</span>
            </div>
          </div>
          <div className="weather-stat">
            <Droplets size={24} />
            <div className="stat-text">
              <span>{weather.humidity}%</span>
              <span>Humidity</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
