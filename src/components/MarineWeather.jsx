import React, { useState, useEffect } from 'react';
import { getMarineWeather } from '../services/weatherApi';
import { WaveIcon, TideIcon, CompassIcon } from './WeatherIcons';
import { 
  Anchor, Navigation, Thermometer, Wind, Droplets,
  MapPin, RefreshCw, AlertCircle, Waves, Fish,
  Sunrise, Sunset, Gauge
} from 'lucide-react';

const MarineWeather = ({ location }) => {
  const [marineData, setMarineData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [coordinates, setCoordinates] = useState({ lat: '', lon: '' });
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);

  // Try to extract coordinates from location string or use default
  useEffect(() => {
    if (location) {
      // Check if location contains coordinates (e.g., "40.7128,-74.0060")
      const coordMatch = location.match(/^(-?\d+\.?\d*),\s*(-?\d+\.?\d*)$/);
      if (coordMatch) {
        setCoordinates({
          lat: coordMatch[1],
          lon: coordMatch[2]
        });
        fetchMarineData(coordMatch[1], coordMatch[2]);
      } else {
        // For named locations, we'd need geocoding
        // For now, show the coordinate input form
        setMarineData(null);
      }
    }
  }, [location]);

  const fetchMarineData = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMarineWeather(lat, lon);
      if (data.error) {
        setError(data.error.info || 'Failed to fetch marine data');
      } else {
        setMarineData(data);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCoordinateSearch = () => {
    if (coordinates.lat && coordinates.lon) {
      fetchMarineData(coordinates.lat, coordinates.lon);
    }
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      setUseCurrentLocation(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoordinates({ lat: latitude.toString(), lon: longitude.toString() });
          fetchMarineData(latitude, longitude);
          setUseCurrentLocation(false);
        },
        (err) => {
          setError('Unable to retrieve your location');
          setUseCurrentLocation(false);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser');
    }
  };

  if (loading) {
    return (
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="skeleton" style={{ height: '40px', width: '60%' }} />
          <div className="skeleton" style={{ height: '200px', width: '100%' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="skeleton" style={{ height: '100px' }} />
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
        <button onClick={handleCoordinateSearch} className="glass-button primary" style={{ marginTop: '1rem' }}>
          <RefreshCw size={16} /> Try Again
        </button>
      </div>
    );
  }

  // Show coordinate input if no marine data yet
  if (!marineData) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <Waves size={48} style={{ color: 'var(--accent-cyan)', marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Marine Weather</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Enter coordinates or use your current location to get marine weather data
          </p>
          
          <button 
            onClick={getLocation}
            disabled={useCurrentLocation}
            className="glass-button primary"
            style={{ marginBottom: '1.5rem' }}
          >
            {useCurrentLocation ? (
              <RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <MapPin size={16} />
            )}
            {useCurrentLocation ? 'Getting Location...' : 'Use My Location'}
          </button>
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }} />
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }} />
          </div>
          
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <input
              type="number"
              step="any"
              placeholder="Latitude"
              value={coordinates.lat}
              onChange={(e) => setCoordinates({ ...coordinates, lat: e.target.value })}
              className="glass-input"
              style={{ width: '140px' }}
            />
            <input
              type="number"
              step="any"
              placeholder="Longitude"
              value={coordinates.lon}
              onChange={(e) => setCoordinates({ ...coordinates, lon: e.target.value })}
              className="glass-input"
              style={{ width: '140px' }}
            />
            <button 
              onClick={handleCoordinateSearch}
              className="glass-button primary"
              disabled={!coordinates.lat || !coordinates.lon}
            >
              <Anchor size={16} />
              Get Marine Data
            </button>
          </div>
        </div>
        
        {/* Sample Coordinates */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h4 style={{ margin: '0 0 1rem', fontSize: '0.9375rem' }}>
            Popular Marine Locations
          </h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0.75rem'
          }}>
            {[
              { name: 'Miami Beach', lat: '25.7907', lon: '-80.1300' },
              { name: 'San Francisco Bay', lat: '37.8199', lon: '-122.4783' },
              { name: 'Hawaii', lat: '21.3099', lon: '-157.8581' },
              { name: 'Sydney Harbour', lat: '-33.8688', lon: '151.2093' },
              { name: 'Mediterranean Sea', lat: '35.8997', lon: '14.5147' },
              { name: 'Caribbean Sea', lat: '15.0000', lon: '-71.5000' },
            ].map((loc) => (
              <button
                key={loc.name}
                onClick={() => {
                  setCoordinates({ lat: loc.lat, lon: loc.lon });
                  fetchMarineData(loc.lat, loc.lon);
                }}
                className="glass-button"
                style={{ 
                  justifyContent: 'flex-start',
                  fontSize: '0.8125rem'
                }}
              >
                <Anchor size={14} />
                {loc.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const { current, location: locData } = marineData;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div className="glass-card" style={{ 
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.1) 0%, rgba(34, 211, 238, 0.02) 100%)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              marginBottom: '0.5rem'
            }}>
              <Anchor size={20} style={{ color: 'var(--accent-cyan)' }} />
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
                Marine Weather
              </h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
              {locData.name}
            </p>
            <p style={{ 
              color: 'var(--text-muted)', 
              margin: '0.25rem 0 0',
              fontSize: '0.875rem'
            }}>
              {coordinates.lat}, {coordinates.lon}
            </p>
          </div>
          
          <div style={{ textAlign: 'right' }}>
            <div style={{ 
              fontSize: '3rem', 
              fontWeight: 800,
              background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {current.temperature}°
            </div>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              Water: {current.water_temperature || 'N/A'}°
            </p>
          </div>
        </div>
      </div>

      {/* Marine Conditions Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '1rem'
      }}>
        <MarineCard 
          icon={<Waves size={20} />}
          label="Wave Height"
          value={`${current.wave_height || 'N/A'} m`}
          subValue={current.wave_direction ? `From ${current.wave_direction}` : ''}
          color="var(--accent-cyan)"
        />
        <MarineCard 
          icon={<Wind size={20} />}
          label="Wind Speed"
          value={`${current.wind_speed} km/h`}
          subValue={`Direction: ${current.wind_dir}`}
          color="var(--accent-emerald)"
        />
        <MarineCard 
          icon={<Navigation size={20} style={{ transform: `rotate(${current.wind_degree}deg)` }} />}
          label="Wind Direction"
          value={current.wind_dir}
          subValue={`${current.wind_degree}°`}
          color="var(--accent-violet)"
        />
        <MarineCard 
          icon={<Gauge size={20} />}
          label="Pressure"
          value={`${current.pressure} mb`}
          subValue={current.pressure > 1013 ? 'Rising' : 'Falling'}
          color="var(--accent-amber)"
        />
        <MarineCard 
          icon={<Droplets size={20} />}
          label="Humidity"
          value={`${current.humidity}%`}
          subValue={`Dew point: ${current.dew_point || 'N/A'}°`}
          color="var(--accent-rose)"
        />
        <MarineCard 
          icon={<Eye size={20} />}
          label="Visibility"
          value={`${current.visibility} km`}
          subValue={current.visibility > 10 ? 'Excellent' : current.visibility > 5 ? 'Good' : 'Poor'}
          color="var(--text-secondary)"
        />
      </div>

      {/* Weather Description */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <h4 style={{ margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Fish size={18} style={{ color: 'var(--accent-cyan)' }} />
          Marine Conditions Summary
        </h4>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          <div>
            <p style={{ margin: '0 0 0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              Weather Description
            </p>
            <p style={{ margin: 0, fontSize: '1.125rem' }}>
              {current.weather_descriptions?.[0] || 'Clear conditions'}
            </p>
          </div>
          <div>
            <p style={{ margin: '0 0 0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              Cloud Cover
            </p>
            <p style={{ margin: 0, fontSize: '1.125rem' }}>
              {current.cloudcover}%
            </p>
          </div>
          <div>
            <p style={{ margin: '0 0 0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              UV Index
            </p>
            <p style={{ margin: 0, fontSize: '1.125rem' }}>
              {current.uv_index} - {current.uv_index <= 2 ? 'Low' : current.uv_index <= 5 ? 'Moderate' : current.uv_index <= 7 ? 'High' : 'Very High'}
            </p>
          </div>
        </div>
      </div>

      {/* Safety Tips */}
      <div className="glass-card" style={{ 
        padding: '1.5rem',
        borderColor: 'rgba(251, 191, 36, 0.3)'
      }}>
        <h4 style={{ 
          margin: '0 0 1rem', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          color: 'var(--accent-amber)'
        }}>
          <AlertCircle size={18} />
          Marine Safety Advisory
        </h4>
        <ul style={{ 
          margin: 0, 
          paddingLeft: '1.25rem', 
          color: 'var(--text-secondary)',
          fontSize: '0.9375rem',
          lineHeight: 1.8
        }}>
          {(current.wave_height > 2) && (
            <li>High waves detected. Small craft advisory in effect.</li>
          )}
          {(current.wind_speed > 30) && (
            <li>Strong winds expected. Exercise caution when boating.</li>
          )}
          {(current.visibility < 5) && (
            <li>Reduced visibility. Use navigation lights and proceed with caution.</li>
          )}
          {(current.uv_index > 7) && (
            <li>High UV index. Wear sunscreen and protective clothing.</li>
          )}
          <li>Always check local maritime authorities for official warnings.</li>
          <li>Ensure all safety equipment is on board before departure.</li>
        </ul>
      </div>

      {/* Search Again Button */}
      <button 
        onClick={() => setMarineData(null)}
        className="glass-button"
        style={{ alignSelf: 'center' }}
      >
        <RefreshCw size={16} />
        Search Different Location
      </button>
    </div>
  );
};

const MarineCard = ({ icon, label, value, subValue, color }) => (
  <div className="glass-card" style={{ 
    padding: '1.25rem',
    textAlign: 'center'
  }}>
    <div style={{ 
      width: '48px', 
      height: '48px', 
      margin: '0 auto 0.75rem',
      borderRadius: 'var(--radius-md)',
      background: `${color}15`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: color
    }}>
      {icon}
    </div>
    <p style={{ 
      margin: '0 0 0.25rem', 
      fontSize: '0.6875rem', 
      color: 'var(--text-muted)',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      {label}
    </p>
    <p style={{ 
      margin: '0 0 0.25rem', 
      fontSize: '1.25rem', 
      fontWeight: 700,
      color: color
    }}>
      {value}
    </p>
    {subValue && (
      <p style={{ 
        margin: 0, 
        fontSize: '0.75rem', 
        color: 'var(--text-secondary)'
      }}>
        {subValue}
      </p>
    )}
  </div>
);

export default MarineWeather;
