import React, { useState, useEffect } from 'react';
import { searchLocations, getTimezone } from '../services/weatherApi';
import { 
  MapPin, Search, Globe, Clock, Calendar, 
  Navigation, Flag, Building2, RefreshCw, AlertCircle,
  CheckCircle2, X
} from 'lucide-react';

const LocationLookup = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [timezoneData, setTimezoneData] = useState(null);
  const [recentLookups, setRecentLookups] = useState([]);

  // Load recent lookups
  useEffect(() => {
    const saved = localStorage.getItem('recentLocationLookups');
    if (saved) {
      try {
        setRecentLookups(JSON.parse(saved).slice(0, 5));
      } catch (e) {
        console.error('Error parsing recent lookups:', e);
      }
    }
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    setResults([]);
    setSelectedLocation(null);
    setTimezoneData(null);
    
    try {
      const data = await searchLocations(query);
      if (data.error) {
        setError(data.error.info || 'Search failed');
      } else if (data.data && data.data.length > 0) {
        setResults(data.data);
        // Save to recent
        const newRecent = [query, ...recentLookups.filter(l => l !== query)].slice(0, 5);
        setRecentLookups(newRecent);
        localStorage.setItem('recentLocationLookups', JSON.stringify(newRecent));
      } else {
        setError('No locations found');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectLocation = async (location) => {
    setSelectedLocation(location);
    setTimezoneData(null);
    
    try {
      const tzData = await getTimezone(location.name);
      if (!tzData.error) {
        setTimezoneData(tzData);
      }
    } catch (err) {
      console.error('Error fetching timezone:', err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Search Section */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem',
          marginBottom: '1rem'
        }}>
          <Globe size={20} style={{ color: 'var(--accent-cyan)' }} />
          <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>
            Location Lookup
          </h3>
        </div>
        
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9375rem' }}>
          Search for cities, regions, countries, or landmarks to get detailed location information
        </p>
        
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search 
              size={18} 
              style={{ 
                position: 'absolute', 
                left: '14px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }} 
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search for a location..."
              className="glass-input"
              style={{ paddingLeft: '42px' }}
            />
          </div>
          <button 
            onClick={handleSearch}
            disabled={loading || !query.trim()}
            className="glass-button primary"
          >
            {loading ? (
              <RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <Search size={16} />
            )}
            Search
          </button>
        </div>
        
        {/* Recent Searches */}
        {recentLookups.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Recent:</span>
            {recentLookups.map((lookup, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuery(lookup);
                  handleSearch();
                }}
                className="glass-button"
                style={{ 
                  padding: '4px 10px', 
                  fontSize: '0.75rem'
                }}
              >
                {lookup}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="glass-card" style={{ 
          padding: '1rem 1.5rem', 
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          borderColor: 'var(--accent-rose)'
        }}>
          <AlertCircle size={20} style={{ color: 'var(--accent-rose)' }} />
          <span style={{ color: 'var(--accent-rose)' }}>{error}</span>
          <button 
            onClick={() => setError(null)}
            style={{ 
              marginLeft: 'auto',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)'
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Search Results */}
      {results.length > 0 && !selectedLocation && (
        <div>
          <h4 style={{ 
            margin: '0 0 1rem', 
            fontSize: '0.9375rem',
            color: 'var(--text-secondary)'
          }}>
            Found {results.length} location{results.length !== 1 ? 's' : ''}
          </h4>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem'
          }}>
            {results.map((location, index) => (
              <button
                key={index}
                onClick={() => handleSelectLocation(location)}
                className="glass-card"
                style={{ 
                  padding: '1.25rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  width: '100%',
                  background: 'none',
                  border: '1px solid var(--glass-border)'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start',
                  gap: '1rem'
                }}>
                  <div style={{ 
                    width: '44px', 
                    height: '44px', 
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--glass-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)',
                    flexShrink: 0
                  }}>
                    <MapPin size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h5 style={{ 
                      margin: '0 0 0.25rem', 
                      fontSize: '1rem',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {location.name}
                    </h5>
                    <p style={{ 
                      margin: '0 0 0.5rem', 
                      fontSize: '0.8125rem', 
                      color: 'var(--text-secondary)'
                    }}>
                      {location.region && `${location.region}, `}{location.country}
                    </p>
                    <div style={{ 
                      display: 'flex', 
                      gap: '0.5rem',
                      flexWrap: 'wrap'
                    }}>
                      <span style={{ 
                        fontSize: '0.6875rem', 
                        color: 'var(--text-muted)',
                        background: 'var(--glass-bg)',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-sm)'
                      }}>
                        Lat: {location.lat}
                      </span>
                      <span style={{ 
                        fontSize: '0.6875rem', 
                        color: 'var(--text-muted)',
                        background: 'var(--glass-bg)',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-sm)'
                      }}>
                        Lon: {location.lon}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Location Details */}
      {selectedLocation && (
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '1.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                width: '56px', 
                height: '56px', 
                borderRadius: 'var(--radius-lg)',
                background: 'linear-gradient(135deg, var(--accent-cyan)20 0%, var(--accent-violet)20 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)'
              }}>
                <CheckCircle2 size={28} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.5rem', fontWeight: 700 }}>
                  {selectedLocation.name}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  {selectedLocation.region && `${selectedLocation.region}, `}{selectedLocation.country}
                </p>
              </div>
            </div>
            <button 
              onClick={() => {
                setSelectedLocation(null);
                setTimezoneData(null);
              }}
              className="glass-button"
              style={{ padding: '8px' }}
            >
              <X size={18} />
            </button>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem'
          }}>
            <DetailRow 
              icon={<Navigation size={18} />}
              label="Coordinates"
              value={`${selectedLocation.lat}, ${selectedLocation.lon}`}
              color="var(--accent-cyan)"
            />
            <DetailRow 
              icon={<Flag size={18} />}
              label="Country"
              value={selectedLocation.country}
              color="var(--accent-emerald)"
            />
            {selectedLocation.region && (
              <DetailRow 
                icon={<Building2 size={18} />}
                label="Region"
                value={selectedLocation.region}
                color="var(--accent-violet)"
              />
            )}
            <DetailRow 
              icon={<MapPin size={18} />}
              label="Location Type"
              value={selectedLocation.type || 'City'}
              color="var(--accent-amber)"
            />
            
            {timezoneData && (
              <>
                <DetailRow 
                  icon={<Clock size={18} />}
                  label="Timezone"
                  value={timezoneData.timezone_id || 'N/A'}
                  color="var(--accent-rose)"
                />
                <DetailRow 
                  icon={<Calendar size={18} />}
                  label="Local Time"
                  value={timezoneData.localtime || 'N/A'}
                  color="var(--text-secondary)"
                />
                <DetailRow 
                  icon={<Globe size={18} />}
                  label="UTC Offset"
                  value={timezoneData.utc_offset || 'N/A'}
                  color="var(--accent-cyan)"
                />
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '0.75rem',
            marginTop: '1.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--glass-border)'
          }}>
            <button 
              onClick={() => {
                // This would integrate with the main app
                window.dispatchEvent(new CustomEvent('setWeatherLocation', { 
                  detail: selectedLocation.name 
                }));
              }}
              className="glass-button primary"
            >
              <MapPin size={16} />
              View Weather
            </button>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(`${selectedLocation.lat}, ${selectedLocation.lon}`);
              }}
              className="glass-button"
            >
              Copy Coordinates
            </button>
          </div>
        </div>
      )}

      {/* Quick Tips */}
      {!results.length && !selectedLocation && (
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h4 style={{ margin: '0 0 1rem', fontSize: '0.9375rem' }}>
            Search Tips
          </h4>
          <ul style={{ 
            margin: 0, 
            paddingLeft: '1.25rem', 
            color: 'var(--text-secondary)',
            fontSize: '0.9375rem',
            lineHeight: 1.8
          }}>
            <li>Enter city names like "London", "Tokyo", or "New York"</li>
            <li>Search by country: "Japan", "Brazil", "Germany"</li>
            <li>Use region names: "California", "Bavaria", "Queensland"</li>
            <li>Try landmarks: "Eiffel Tower", "Mount Fuji", "Grand Canyon"</li>
            <li>Enter coordinates directly: "40.7128,-74.0060"</li>
          </ul>
        </div>
      )}
    </div>
  );
};

const DetailRow = ({ icon, label, value, color }) => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: '0.75rem',
    padding: '0.75rem',
    background: 'var(--glass-bg)',
    borderRadius: 'var(--radius-md)'
  }}>
    <div style={{ color: color }}>{icon}</div>
    <div>
      <p style={{ 
        margin: '0 0 2px', 
        fontSize: '0.6875rem', 
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </p>
      <p style={{ 
        margin: 0, 
        fontSize: '0.9375rem', 
        fontWeight: 500,
        color: 'var(--text-primary)'
      }}>
        {value}
      </p>
    </div>
  </div>
);

export default LocationLookup;
