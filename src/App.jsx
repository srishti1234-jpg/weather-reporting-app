import React, { useState, useEffect } from 'react';
import { 
  Cloud, Calendar, History, Anchor, MapPin, 
  Search, Menu, X, Filter, Settings, Bell,
  Thermometer, Wind, Droplets, Sun, Moon,
  Github, Twitter, Linkedin, Mail
} from 'lucide-react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import ForecastWeather from './components/ForecastWeather';
import HistoricalWeather from './components/HistoricalWeather';
import MarineWeather from './components/MarineWeather';
import LocationLookup from './components/LocationLookup';
import FilterPanel from './components/FilterPanel';

const App = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [location, setLocation] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [isDark, setIsDark] = useState(true);

  // Listen for location events from LocationLookup
  useEffect(() => {
    const handleSetLocation = (e) => {
      setLocation(e.detail);
      setActiveTab('current');
    };
    window.addEventListener('setWeatherLocation', handleSetLocation);
    return () => window.removeEventListener('setWeatherLocation', handleSetLocation);
  }, []);

  const tabs = [
    { id: 'current', label: 'Current', icon: <Cloud size={18} />, description: 'Real-time weather conditions' },
    { id: 'forecast', label: 'Forecast', icon: <Calendar size={18} />, description: 'Up to 14-day weather predictions' },
    { id: 'historical', label: 'Historical', icon: <History size={18} />, description: 'Past weather data analysis' },
    { id: 'marine', label: 'Marine', icon: <Anchor size={18} />, description: 'Ocean and coastal conditions' },
    { id: 'locations', label: 'Locations', icon: <MapPin size={18} />, description: 'Global location search & lookup' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'current':
        return <CurrentWeather location={location} />;
      case 'forecast':
        return <ForecastWeather location={location} />;
      case 'historical':
        return <HistoricalWeather location={location} />;
      case 'marine':
        return <MarineWeather location={location} />;
      case 'locations':
        return <LocationLookup />;
      default:
        return <CurrentWeather location={location} />;
    }
  };

  return (
    <div className="app-container">
      {/* Background */}
      <div className="app-background" />

      {/* Navigation */}
      <nav className="glass-nav">
        <div style={{ 
          maxWidth: '1400px', 
          margin: '0 auto', 
          padding: '1rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          {/* Logo */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--bg-primary)'
            }}>
              <Cloud size={22} />
            </div>
            <div>
              <h1 style={{ 
                margin: 0, 
                fontSize: '1.25rem', 
                fontWeight: 700,
                letterSpacing: '-0.5px'
              }}>
                Weather<span style={{ color: 'var(--accent-cyan)' }}>Stack</span>
              </h1>
              <p style={{ 
                margin: 0, 
                fontSize: '0.6875rem', 
                color: 'var(--text-muted)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                Professional Weather SaaS
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="tab-container" style={{ display: 'none' }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.icon}
                <span style={{ marginLeft: '6px' }}>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button 
              className="glass-button"
              style={{ padding: '8px' }}
              onClick={() => setIsDark(!isDark)}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="glass-button" style={{ padding: '8px' }}>
              <Bell size={18} />
            </button>
            <button 
              className="glass-button"
              style={{ padding: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--bg-primary)'
              }}>
                U
              </div>
            </button>
            <button 
              className="glass-button"
              style={{ padding: '8px', display: 'block' }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ 
        maxWidth: '1400px', 
        margin: '0 auto', 
        padding: '1.5rem',
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: '1.5rem',
        minHeight: 'calc(100vh - 80px)'
      }}>
        {/* Sidebar */}
        <aside className="glass-card" style={{ 
          padding: '1.25rem',
          height: 'fit-content',
          position: 'sticky',
          top: '96px'
        }}>
          {/* Search */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.75rem', 
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: 500
            }}>
              Search Location
            </label>
            <SearchBar 
              onLocationSelect={setLocation}
              placeholder="Enter city name..."
            />
          </div>

          {/* Navigation Tabs */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.75rem', 
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: 500
            }}>
              Weather Data
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.875rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    background: activeTab === tab.id ? 'rgba(34, 211, 238, 0.1)' : 'transparent',
                    color: activeTab === tab.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left',
                    fontSize: '0.9375rem',
                    fontWeight: activeTab === tab.id ? 500 : 400
                  }}
                >
                  <span style={{ 
                    color: activeTab === tab.id ? 'var(--accent-cyan)' : 'var(--text-muted)'
                  }}>
                    {tab.icon}
                  </span>
                  {tab.label}
                  {activeTab === tab.id && (
                    <div style={{
                      marginLeft: 'auto',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--accent-cyan)',
                      boxShadow: '0 0 8px var(--accent-cyan)'
                    }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Current Location */}
          {location && (
            <div style={{ 
              padding: '1rem',
              background: 'var(--glass-bg)',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1.5rem'
            }}>
              <p style={{ 
                margin: '0 0 0.5rem', 
                fontSize: '0.6875rem', 
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Current Location
              </p>
              <p style={{ 
                margin: 0, 
                fontSize: '0.9375rem', 
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <MapPin size={14} style={{ color: 'var(--accent-cyan)' }} />
                {location}
              </p>
            </div>
          )}

          {/* Filter Panel */}
          {activeTab !== 'locations' && (
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontWeight: 500
              }}>
                Filters
              </label>
              <FilterPanel 
                filters={filters}
                onFilterChange={setFilters}
                onClear={() => setFilters({})}
              />
            </div>
          )}

          {/* API Status */}
          <div style={{ 
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'var(--glass-bg)',
            borderRadius: 'var(--radius-md)'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              marginBottom: '0.5rem'
            }}>
              <span className="status-dot online" />
              <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>API Connected</span>
            </div>
            <p style={{ 
              margin: 0, 
              fontSize: '0.6875rem', 
              color: 'var(--text-muted)'
            }}>
              WeatherStack API • Real-time data
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <div>
          {/* Tab Header */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem',
              marginBottom: '0.5rem'
            }}>
              <div style={{ color: 'var(--accent-cyan)' }}>
                {tabs.find(t => t.id === activeTab)?.icon}
              </div>
              <h2 style={{ 
                margin: 0, 
                fontSize: '1.75rem', 
                fontWeight: 700 
              }}>
                {tabs.find(t => t.id === activeTab)?.label}
              </h2>
            </div>
            <p style={{ 
              margin: 0, 
              color: 'var(--text-secondary)',
              fontSize: '0.9375rem'
            }}>
              {tabs.find(t => t.id === activeTab)?.description}
            </p>
          </div>

          {/* Content */}
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer style={{ 
        borderTop: '1px solid var(--glass-border)',
        padding: '2rem 1.5rem',
        marginTop: '2rem'
      }}>
        <div style={{ 
          maxWidth: '1400px', 
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <p style={{ 
              margin: '0 0 0.25rem', 
              fontSize: '0.9375rem', 
              fontWeight: 600 
            }}>
              WeatherStack SaaS
            </p>
            <p style={{ 
              margin: 0, 
              fontSize: '0.8125rem', 
              color: 'var(--text-muted)'
            }}>
              Professional weather data for your applications
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              <Github size={20} />
            </a>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              <Twitter size={20} />
            </a>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              <Linkedin size={20} />
            </a>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}>
              <Mail size={20} />
            </a>
          </div>
          
          <p style={{ 
            margin: 0, 
            fontSize: '0.75rem', 
            color: 'var(--text-muted)'
          }}>
            © 2026 WeatherStack. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
