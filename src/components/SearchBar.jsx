import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';
import { searchLocations } from '../services/weatherApi';

const SearchBar = ({ onLocationSelect, placeholder = "Search for a city..." }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentWeatherSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved).slice(0, 5));
      } catch (e) {
        console.error('Error parsing recent searches:', e);
      }
    }
  }, []);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length >= 2) {
        fetchSuggestions();
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const response = await searchLocations(query);
      if (response && response.data) {
        setSuggestions(response.data.slice(0, 6));
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (location) => {
    const locationName = location.name || location;
    onLocationSelect(locationName);
    setQuery(locationName);
    setShowSuggestions(false);
    
    // Save to recent searches
    const newRecent = [locationName, ...recentSearches.filter(s => s !== locationName)].slice(0, 5);
    setRecentSearches(newRecent);
    localStorage.setItem('recentWeatherSearches', JSON.stringify(newRecent));
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      handleSelect(query.trim());
    }
  };

  return (
    <div ref={containerRef} className="search-container" style={{ position: 'relative', width: '100%' }}>
      <div className="search-input-wrapper" style={{ position: 'relative' }}>
        <Search 
          size={20} 
          style={{ 
            position: 'absolute', 
            left: '16px', 
            top: '50%', 
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            pointerEvents: 'none'
          }} 
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="glass-input"
          style={{ paddingLeft: '48px', paddingRight: '48px' }}
        />
        {query && (
          <button
            onClick={clearSearch}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '50%',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>
        )}
        {loading && (
          <Loader2 
            size={20} 
            style={{ 
              position: 'absolute', 
              right: '16px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: 'var(--accent-cyan)',
              animation: 'spin 1s linear infinite'
            }} 
          />
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (suggestions.length > 0 || (query.length < 2 && recentSearches.length > 0)) && (
        <div 
          className="glass-card"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            right: 0,
            zIndex: 1000,
            maxHeight: '320px',
            overflow: 'auto',
            padding: '8px'
          }}
        >
          {/* Recent Searches */}
          {query.length < 2 && recentSearches.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ 
                padding: '8px 12px', 
                fontSize: '0.75rem', 
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Recent Searches
              </div>
              {recentSearches.map((search, index) => (
                <button
                  key={`recent-${index}`}
                  onClick={() => handleSelect(search)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9375rem',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'var(--glass-bg-hover)';
                    e.target.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'none';
                    e.target.style.color = 'var(--text-secondary)';
                  }}
                >
                  <MapPin size={16} style={{ color: 'var(--accent-cyan)' }} />
                  {search}
                </button>
              ))}
              <div style={{ 
                height: '1px', 
                background: 'var(--glass-border)', 
                margin: '8px 0' 
              }} />
            </div>
          )}

          {/* API Suggestions */}
          {suggestions.map((location, index) => (
            <button
              key={index}
              onClick={() => handleSelect(location)}
              style={{
                width: '100%',
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                borderRadius: '8px',
                color: 'var(--text-secondary)',
                fontSize: '0.9375rem',
                textAlign: 'left',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--glass-bg-hover)';
                e.target.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'none';
                e.target.style.color = 'var(--text-secondary)';
              }}
            >
              <MapPin size={16} style={{ color: 'var(--accent-cyan)' }} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <span style={{ fontWeight: 500 }}>{location.name}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {location.region && `${location.region}, `}{location.country}
                </span>
              </div>
            </button>
          ))}

          {/* Quick Actions */}
          {query.length >= 2 && suggestions.length === 0 && !loading && (
            <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No locations found. Press Enter to search anyway.
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: translateY(-50%) rotate(0deg); }
          to { transform: translateY(-50%) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default SearchBar;
