import React, { useState } from 'react';
import { 
  SlidersHorizontal, X, Check, Thermometer, 
  Droplets, Wind, Eye, Gauge, RotateCcw
} from 'lucide-react';

const FilterPanel = ({ onFilterChange, filters, onClear }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleFilter = (category, value) => {
    const currentFilters = filters[category] || [];
    const newFilters = currentFilters.includes(value)
      ? currentFilters.filter(f => f !== value)
      : [...currentFilters, value];
    
    onFilterChange({ ...filters, [category]: newFilters });
  };

  const setRangeFilter = (category, min, max) => {
    onFilterChange({ ...filters, [category]: { min, max } });
  };

  const hasActiveFilters = Object.values(filters).some(
    f => (Array.isArray(f) && f.length > 0) || (typeof f === 'object' && f !== null && (f.min !== undefined || f.max !== undefined))
  );

  const filterCategories = [
    {
      id: 'weatherConditions',
      label: 'Weather Conditions',
      icon: <Thermometer size={16} />,
      options: [
        { value: 'sunny', label: 'Sunny/Clear', color: '#fbbf24' },
        { value: 'cloudy', label: 'Cloudy', color: '#94a3b8' },
        { value: 'rainy', label: 'Rainy', color: '#22d3ee' },
        { value: 'snowy', label: 'Snowy', color: '#e2e8f0' },
        { value: 'stormy', label: 'Stormy', color: '#a78bfa' },
      ]
    },
    {
      id: 'temperature',
      label: 'Temperature Range',
      icon: <Thermometer size={16} />,
      type: 'range',
      unit: '°C',
      min: -50,
      max: 50
    },
    {
      id: 'humidity',
      label: 'Humidity Level',
      icon: <Droplets size={16} />,
      type: 'range',
      unit: '%',
      min: 0,
      max: 100
    },
    {
      id: 'windSpeed',
      label: 'Wind Speed',
      icon: <Wind size={16} />,
      type: 'range',
      unit: 'km/h',
      min: 0,
      max: 150
    },
    {
      id: 'visibility',
      label: 'Visibility',
      icon: <Eye size={16} />,
      type: 'range',
      unit: 'km',
      min: 0,
      max: 50
    },
    {
      id: 'pressure',
      label: 'Pressure',
      icon: <Gauge size={16} />,
      type: 'range',
      unit: 'mb',
      min: 950,
      max: 1050
    }
  ];

  return (
    <div style={{ position: 'relative' }}>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-button"
        style={{
          position: 'relative',
          background: isOpen || hasActiveFilters ? 'rgba(34, 211, 238, 0.1)' : undefined,
          borderColor: isOpen || hasActiveFilters ? 'rgba(34, 211, 238, 0.3)' : undefined
        }}
      >
        <SlidersHorizontal size={18} />
        Filters
        {hasActiveFilters && (
          <span style={{
            position: 'absolute',
            top: '-4px',
            right: '-4px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: 'var(--accent-cyan)',
            color: 'var(--bg-primary)',
            fontSize: '0.625rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {Object.values(filters).filter(f => Array.isArray(f) ? f.length > 0 : f?.min !== undefined || f?.max !== undefined).length}
          </span>
        )}
      </button>

      {/* Filter Panel */}
      {isOpen && (
        <>
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 998
            }}
            onClick={() => setIsOpen(false)}
          />
          <div 
            className="glass-card"
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              width: '320px',
              maxHeight: '70vh',
              overflow: 'auto',
              zIndex: 999,
              padding: '1.25rem'
            }}
          >
            {/* Header */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.25rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--glass-border)'
            }}>
              <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>
                Filter Weather Data
              </h4>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {hasActiveFilters && (
                  <button
                    onClick={onClear}
                    className="glass-button"
                    style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                  >
                    <RotateCcw size={14} />
                    Clear
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    borderRadius: '4px',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Filter Categories */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {filterCategories.map((category) => (
                <div key={category.id}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    marginBottom: '0.75rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.8125rem',
                    fontWeight: 500
                  }}>
                    <span style={{ color: 'var(--accent-cyan)' }}>{category.icon}</span>
                    {category.label}
                  </div>

                  {category.type === 'range' ? (
                    <RangeFilter 
                      category={category}
                      value={filters[category.id] || {}}
                      onChange={(min, max) => setRangeFilter(category.id, min, max)}
                    />
                  ) : (
                    <div style={{ 
                      display: 'flex', 
                      flexWrap: 'wrap',
                      gap: '0.5rem'
                    }}>
                      {category.options.map((option) => {
                        const isSelected = (filters[category.id] || []).includes(option.value);
                        return (
                          <button
                            key={option.value}
                            onClick={() => toggleFilter(category.id, option.value)}
                            style={{
                              padding: '6px 12px',
                              borderRadius: 'var(--radius-sm)',
                              border: `1px solid ${isSelected ? option.color : 'var(--glass-border)'}`,
                              background: isSelected ? `${option.color}20` : 'var(--glass-bg)',
                              color: isSelected ? option.color : 'var(--text-secondary)',
                              fontSize: '0.75rem',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            {isSelected && <Check size={12} />}
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Apply Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="glass-button primary"
              style={{ 
                width: '100%', 
                marginTop: '1.25rem',
                justifyContent: 'center'
              }}
            >
              <Check size={16} />
              Apply Filters
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const RangeFilter = ({ category, value, onChange }) => {
  const [localMin, setLocalMin] = useState(value.min ?? category.min);
  const [localMax, setLocalMax] = useState(value.max ?? category.max);

  const handleMinChange = (e) => {
    const newMin = parseInt(e.target.value);
    setLocalMin(newMin);
    if (newMin <= localMax) {
      onChange(newMin, localMax);
    }
  };

  const handleMaxChange = (e) => {
    const newMax = parseInt(e.target.value);
    setLocalMax(newMax);
    if (newMax >= localMin) {
      onChange(localMin, newMax);
    }
  };

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.75rem',
        marginBottom: '0.5rem'
      }}>
        <input
          type="number"
          value={localMin}
          onChange={handleMinChange}
          min={category.min}
          max={category.max}
          className="glass-input"
          style={{ 
            width: '70px', 
            padding: '6px 10px',
            fontSize: '0.8125rem',
            textAlign: 'center'
          }}
        />
        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>to</span>
        <input
          type="number"
          value={localMax}
          onChange={handleMaxChange}
          min={category.min}
          max={category.max}
          className="glass-input"
          style={{ 
            width: '70px', 
            padding: '6px 10px',
            fontSize: '0.8125rem',
            textAlign: 'center'
          }}
        />
        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
          {category.unit}
        </span>
      </div>
      
      {/* Range Slider */}
      <div style={{ position: 'relative', height: '20px' }}>
        <input
          type="range"
          min={category.min}
          max={category.max}
          value={localMin}
          onChange={handleMinChange}
          style={{
            position: 'absolute',
            width: '100%',
            height: '4px',
            background: 'transparent',
            pointerEvents: 'none',
            zIndex: 2
          }}
        />
        <input
          type="range"
          min={category.min}
          max={category.max}
          value={localMax}
          onChange={handleMaxChange}
          style={{
            position: 'absolute',
            width: '100%',
            height: '4px',
            background: 'transparent',
            pointerEvents: 'none',
            zIndex: 2
          }}
        />
        <div 
          style={{
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            left: '0',
            right: '0',
            height: '4px',
            background: 'var(--glass-bg)',
            borderRadius: '2px'
          }}
        />
        <div 
          style={{
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            left: `${((localMin - category.min) / (category.max - category.min)) * 100}%`,
            right: `${100 - ((localMax - category.min) / (category.max - category.min)) * 100}%`,
            height: '4px',
            background: 'var(--accent-cyan)',
            borderRadius: '2px'
          }}
        />
      </div>
    </div>
  );
};

export default FilterPanel;
