import React, { useState, useEffect } from 'react';
import { getCurrentWeather } from '../services/weatherApi';
import { getWeatherIcon } from './WeatherIcons';
import { 
  Thermometer, Droplets, Wind, Eye, Gauge, Sun, 
  CloudRain, Navigation, Clock, MapPin, RefreshCw, AlertCircle 
} from 'lucide-react';

const CurrentWeather = ({ location }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [units, setUnits] = useState('m'); // m = metric, f = fahrenheit, s = scientific

  useEffect(() => {
    if (location) {
      fetchWeather();
    }
  }, [location, units]);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCurrentWeather(location, { units });
      if (data.error) {
        setError(data.error.info || 'Failed to fetch weather data');
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getUnitLabel = () => {
    switch(units) {
      case 'f': return '°F';
      case 's': return 'K';
      default: return '°C';
    }
  };

  const getSpeedUnit = () => {
    switch(units) {
      case 'f': return 'mph';
      case 's': return 'm/s';
      default: return 'km/h';
    }
  };

  if (loading) {
    return (
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="skeleton" style={{ height: '40px', width: '60%' }} />
          <div className="skeleton" style={{ height: '120px', width: '100%' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="skeleton" style={{ height: '80px' }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
        <AlertCircle size={48} style={{ color: 'var(--accent-rose)', marginBottom: '1rem' }} />
        <h3 style={{ color: 'var(--accent-rose)', marginBottom: '0.5rem' }}>Error</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
        <button onClick={fetchWeather} className="glass-button primary" style={{ marginTop: '1rem' }}>
          <RefreshCw size={16} /> Try Again
        </button>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          margin: '0 auto 1.5rem',
          background: 'var(--glass-bg)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <MapPin size={32} style={{ color: 'var(--text-muted)' }} />
        </div>
        <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          Search for a location to see current weather
        </h3>
      </div>
    );
  }

  const { current, location: locData } = weather;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Unit Toggle */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
        {['m', 'f', 's'].map((u) => (
          <button
            key={u}
            onClick={() => setUnits(u)}
            className="glass-button"
            style={{
              padding: '6px 12px',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              background: units === u ? 'rgba(34, 211, 238, 0.2)' : undefined,
              borderColor: units === u ? 'rgba(34, 211, 238, 0.4)' : undefined,
              color: units === u ? 'var(--accent-cyan)' : undefined
            }}
          >
            {u === 'm' ? '°C' : u === 'f' ? '°F' : 'K'}
          </button>
        ))}
      </div>

      {/* Main Weather Card */}
      <div className="glass-card" style={{ 
        padding: '2rem',
        background: 'var(--gradient-card)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          {/* Location Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <MapPin size={18} style={{ color: 'var(--accent-cyan)' }} />
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>
                {locData.name}
              </h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9375rem' }}>
              {locData.region && `${locData.region}, `}{locData.country}
            </p>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              marginTop: '0.75rem',
              color: 'var(--text-muted)',
              fontSize: '0.875rem'
            }}>
              <Clock size={14} />
              <span>Local time: {locData.localtime}</span>
            </div>
          </div>

          {/* Temperature & Icon */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              {getWeatherIcon(current.weather_code, 80)}
              <p style={{ 
                margin: '0.5rem 0 0', 
                color: 'var(--text-secondary)',
                fontSize: '0.875rem'
              }}>
                {current.weather_descriptions?.[0] || 'Clear'}
              </p>
            </div>
            <div>
              <div style={{ 
                fontSize: '4rem', 
                fontWeight: 800,
                lineHeight: 1,
                background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--accent-cyan) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                {current.temperature}
                <span style={{ fontSize: '2rem' }}>{getUnitLabel()}</span>
              </div>
              <p style={{ 
                margin: '0.25rem 0 0', 
                color: 'var(--text-muted)',
                fontSize: '0.875rem'
              }}>
                Feels like {current.feelslike}{getUnitLabel()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '1rem'
      }}>
        <DetailCard 
          icon={<Droplets size={20} />}
          label="Humidity"
          value={`${current.humidity}%`}
          color="var(--accent-cyan)"
        />
        <DetailCard 
          icon={<Wind size={20} />}
          label="Wind Speed"
          value={`${current.wind_speed} ${getSpeedUnit()}`}
          color="var(--accent-emerald)"
        />
        <DetailCard 
          icon={<Navigation size={20} style={{ transform: `rotate(${current.wind_degree}deg)` }} />}
          label="Wind Direction"
          value={current.wind_dir}
          color="var(--accent-violet)"
        />
        <DetailCard 
          icon={<Eye size={20} />}
          label="Visibility"
          value={`${current.visibility} km`}
          color="var(--accent-amber)"
        />
        <DetailCard 
          icon={<Gauge size={20} />}
          label="Pressure"
          value={`${current.pressure} mb`}
          color="var(--accent-rose)"
        />
        <DetailCard 
          icon={<CloudRain size={20} />}
          label="Precipitation"
          value={`${current.precip} mm`}
          color="var(--accent-cyan)"
        />
        <DetailCard 
          icon={<Sun size={20} />}
          label="UV Index"
          value={current.uv_index}
          color="var(--accent-amber)"
        />
        <DetailCard 
          icon={<Thermometer size={20} />}
          label="Cloud Cover"
          value={`${current.cloudcover}%`}
          color="var(--text-secondary)"
        />
      </div>

      {/* Observation Time */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        gap: '0.5rem',
        padding: '1rem',
        color: 'var(--text-muted)',
        fontSize: '0.75rem'
      }}>
        <RefreshCw size={12} />
        <span>Last updated: {current.observation_time}</span>
      </div>
    </div>
  );
};

const DetailCard = ({ icon, label, value, color }) => (
  <div className="glass-card" style={{ 
    padding: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  }}>
    <div style={{ 
      width: '44px', 
      height: '44px', 
      borderRadius: '12px',
      background: 'var(--glass-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: color,
      border: `1px solid ${color}20`
    }}>
      {icon}
    </div>
    <div>
      <p style={{ 
        margin: 0, 
        fontSize: '0.75rem', 
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </p>
      <p style={{ 
        margin: '2px 0 0', 
        fontSize: '1.125rem', 
        fontWeight: 600,
        color: 'var(--text-primary)'
      }}>
        {value}
      </p>
    </div>
  </div>
);

export default CurrentWeather;
