import React, { useState, useEffect } from 'react';
import { getForecast } from '../services/weatherApi';
import { getWeatherIcon } from './WeatherIcons';
import { 
  Calendar, ChevronLeft, ChevronRight, TrendingUp, 
  Droplets, Wind, Sun, CloudRain, RefreshCw, AlertCircle 
} from 'lucide-react';
import { format, addDays, parseISO } from 'date-fns';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';

const ForecastWeather = ({ location }) => {
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [days, setDays] = useState(7);
  const [selectedDay, setSelectedDay] = useState(null);
  const [chartMetric, setChartMetric] = useState('temperature');

  useEffect(() => {
    if (location) {
      fetchForecast();
    }
  }, [location, days]);

  const fetchForecast = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getForecast(location, days);
      if (data.error) {
        setError(data.error.info || 'Failed to fetch forecast data');
      } else {
        setForecast(data);
        // Select first day by default
        if (data.forecast && Object.keys(data.forecast).length > 0) {
          setSelectedDay(Object.keys(data.forecast)[0]);
        }
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getChartData = () => {
    if (!forecast?.forecast) return [];
    
    return Object.entries(forecast.forecast).map(([date, data]) => ({
      date: format(parseISO(date), 'MMM dd'),
      fullDate: date,
      temperature: data.avgtemp,
      maxTemp: data.maxtemp,
      minTemp: data.mintemp,
      humidity: data.avghumidity,
      precipitation: data.totalprecip_mm || 0,
      uv: data.uv_index || 0,
      visibility: data.avgvis_km || 0,
    }));
  };

  const getDayData = (dateKey) => {
    if (!forecast?.forecast) return null;
    return forecast.forecast[dateKey];
  };

  if (loading) {
    return (
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div className="skeleton" style={{ height: '40px', width: '40%', marginBottom: '1.5rem' }} />
        <div className="skeleton" style={{ height: '300px', width: '100%' }} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
        <AlertCircle size={48} style={{ color: 'var(--accent-rose)', marginBottom: '1rem' }} />
        <h3 style={{ color: 'var(--accent-rose)', marginBottom: '0.5rem' }}>Error</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
        <button onClick={fetchForecast} className="glass-button primary" style={{ marginTop: '1rem' }}>
          <RefreshCw size={16} /> Try Again
        </button>
      </div>
    );
  }

  if (!forecast) {
    return (
      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <Calendar size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
        <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          Search for a location to see weather forecast
        </h3>
      </div>
    );
  }

  const chartData = getChartData();
  const selectedDayData = selectedDay ? getDayData(selectedDay) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Controls */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Calendar size={20} style={{ color: 'var(--accent-cyan)' }} />
          <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>
            {days}-Day Forecast
          </h3>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[3, 7, 14].map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className="glass-button"
              style={{
                padding: '6px 14px',
                fontSize: '0.8125rem',
                background: days === d ? 'rgba(34, 211, 238, 0.2)' : undefined,
                borderColor: days === d ? 'rgba(34, 211, 238, 0.4)' : undefined,
                color: days === d ? 'var(--accent-cyan)' : undefined
              }}
            >
              {d} Days
            </button>
          ))}
        </div>
      </div>

      {/* Chart Section */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={18} style={{ color: 'var(--accent-cyan)' }} />
            <span style={{ fontWeight: 500 }}>Trend Analysis</span>
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {[
              { key: 'temperature', label: 'Temperature', color: 'var(--accent-cyan)' },
              { key: 'precipitation', label: 'Rainfall', color: 'var(--accent-violet)' },
              { key: 'humidity', label: 'Humidity', color: 'var(--accent-emerald)' },
            ].map((metric) => (
              <button
                key={metric.key}
                onClick={() => setChartMetric(metric.key)}
                className="glass-button"
                style={{
                  padding: '4px 12px',
                  fontSize: '0.75rem',
                  background: chartMetric === metric.key ? `${metric.color}20` : undefined,
                  borderColor: chartMetric === metric.key ? `${metric.color}60` : undefined,
                  color: chartMetric === metric.key ? metric.color : undefined
                }}
              >
                {metric.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ height: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={
                    chartMetric === 'temperature' ? '#22d3ee' : 
                    chartMetric === 'precipitation' ? '#a78bfa' : '#34d399'
                  } stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={
                    chartMetric === 'temperature' ? '#22d3ee' : 
                    chartMetric === 'precipitation' ? '#a78bfa' : '#34d399'
                  } stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--text-muted)"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="var(--text-muted)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey={chartMetric}
                stroke={
                  chartMetric === 'temperature' ? '#22d3ee' : 
                  chartMetric === 'precipitation' ? '#a78bfa' : '#34d399'
                }
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorMetric)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: '1rem'
      }}>
        {chartData.map((day, index) => {
          const dayFullData = getDayData(day.fullDate);
          const isSelected = selectedDay === day.fullDate;
          
          return (
            <button
              key={day.fullDate}
              onClick={() => setSelectedDay(day.fullDate)}
              className="glass-card"
              style={{
                padding: '1.25rem',
                textAlign: 'center',
                cursor: 'pointer',
                background: isSelected ? 'rgba(34, 211, 238, 0.1)' : undefined,
                borderColor: isSelected ? 'rgba(34, 211, 238, 0.4)' : undefined,
                transform: isSelected ? 'scale(1.02)' : undefined
              }}
            >
              <p style={{ 
                margin: '0 0 0.5rem', 
                fontSize: '0.75rem', 
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                {index === 0 ? 'Today' : format(parseISO(day.fullDate), 'EEE')}
              </p>
              <p style={{ 
                margin: '0 0 0.75rem', 
                fontSize: '0.8125rem', 
                color: 'var(--text-secondary)'
              }}>
                {format(parseISO(day.fullDate), 'MMM dd')}
              </p>
              
              <div style={{ marginBottom: '0.75rem' }}>
                {getWeatherIcon(dayFullData?.condition?.code || 1000, 48)}
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {Math.round(day.maxTemp)}°
                </span>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  {Math.round(day.minTemp)}°
                </span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: '0.75rem',
                marginTop: '0.75rem',
                fontSize: '0.75rem',
                color: 'var(--text-muted)'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <Droplets size={12} />
                  {day.humidity}%
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <CloudRain size={12} />
                  {day.precipitation}mm
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Day Details */}
      {selectedDayData && (
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h4 style={{ 
            margin: '0 0 1rem', 
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Sun size={18} style={{ color: 'var(--accent-amber)' }} />
            {format(parseISO(selectedDay), 'EEEE, MMMM do')} Details
          </h4>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem'
          }}>
            <DetailItem 
              icon={<Sun size={16} />}
              label="UV Index"
              value={selectedDayData.uv_index || 'N/A'}
              color="var(--accent-amber)"
            />
            <DetailItem 
              icon={<Wind size={16} />}
              label="Max Wind"
              value={`${selectedDayData.maxwind_kph} km/h`}
              color="var(--accent-emerald)"
            />
            <DetailItem 
              icon={<CloudRain size={16} />}
              label="Rain Chance"
              value={`${selectedDayData.daily_chance_of_rain || 0}%`}
              color="var(--accent-cyan)"
            />
            <DetailItem 
              icon={<Droplets size={16} />}
              label="Avg Humidity"
              value={`${selectedDayData.avghumidity}%`}
              color="var(--accent-violet)"
            />
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ icon, label, value, color }) => (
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
      <p style={{ margin: 0, fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
        {label}
      </p>
      <p style={{ margin: '2px 0 0', fontSize: '0.9375rem', fontWeight: 600 }}>
        {value}
      </p>
    </div>
  </div>
);

export default ForecastWeather;
