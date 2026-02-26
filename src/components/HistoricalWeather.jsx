import React, { useState } from 'react';
import { getHistoricalWeather } from '../services/weatherApi';
import { getWeatherIcon } from './WeatherIcons';
import { 
  Calendar, History, Search, AlertCircle, RefreshCw,
  Thermometer, Droplets, Wind, Eye, Sun, Moon
} from 'lucide-react';
import { format, subDays, isValid, parseISO } from 'date-fns';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, ReferenceLine 
} from 'recharts';

const HistoricalWeather = ({ location }) => {
  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState({
    start: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
    end: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
  });
  const [searchDates, setSearchDates] = useState([]);

  const fetchHistoricalData = async () => {
    if (!location) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Generate array of dates between start and end
      const dates = [];
      let currentDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      
      while (currentDate <= endDate) {
        dates.push(format(currentDate, 'yyyy-MM-dd'));
        currentDate.setDate(currentDate.getDate() + 1);
      }
      
      // Limit to 7 days to avoid too many API calls
      const limitedDates = dates.slice(0, 7);
      setSearchDates(limitedDates);
      
      // Fetch data for each date
      const results = await Promise.all(
        limitedDates.map(async (date) => {
          try {
            const response = await getHistoricalWeather(location, date);
            if (response.error) {
              return { date, error: response.error.info };
            }
            return { 
              date, 
              data: response.historical?.[date] || null,
              location: response.location
            };
          } catch (err) {
            return { date, error: 'Failed to fetch' };
          }
        })
      );
      
      setHistoricalData(results.filter(r => r.data));
    } catch (err) {
      setError('Failed to fetch historical data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getChartData = () => {
    return historicalData.map(item => ({
      date: format(parseISO(item.date), 'MMM dd'),
      fullDate: item.date,
      maxTemp: item.data.maxtemp,
      minTemp: item.data.mintemp,
      avgTemp: item.data.avgtemp,
      humidity: item.data.avghumidity,
      precipitation: item.data.totalprecip_mm || 0,
      uv: item.data.uv_index || 0,
    }));
  };

  const getAverageStats = () => {
    if (historicalData.length === 0) return null;
    
    const totals = historicalData.reduce((acc, item) => ({
      maxTemp: acc.maxTemp + item.data.maxtemp,
      minTemp: acc.minTemp + item.data.mintemp,
      avgTemp: acc.avgTemp + item.data.avgtemp,
      humidity: acc.humidity + item.data.avghumidity,
      precipitation: acc.precipitation + (item.data.totalprecip_mm || 0),
    }), { maxTemp: 0, minTemp: 0, avgTemp: 0, humidity: 0, precipitation: 0 });
    
    const count = historicalData.length;
    return {
      maxTemp: (totals.maxTemp / count).toFixed(1),
      minTemp: (totals.minTemp / count).toFixed(1),
      avgTemp: (totals.avgTemp / count).toFixed(1),
      humidity: Math.round(totals.humidity / count),
      precipitation: totals.precipitation.toFixed(1),
    };
  };

  if (!location) {
    return (
      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <History size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
        <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          Search for a location to view historical weather data
        </h3>
      </div>
    );
  }

  const chartData = getChartData();
  const averages = getAverageStats();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Date Range Selector */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.75rem',
          marginBottom: '1rem'
        }}>
          <Calendar size={20} style={{ color: 'var(--accent-cyan)' }} />
          <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>
            Select Date Range
          </h3>
        </div>
        
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          alignItems: 'flex-end',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Start Date
            </label>
            <input
              type="date"
              value={dateRange.start}
              max={format(subDays(new Date(), 1), 'yyyy-MM-dd')}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="glass-input"
            />
          </div>
          
          <div style={{ flex: 1, minWidth: '150px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              End Date
            </label>
            <input
              type="date"
              value={dateRange.end}
              max={format(subDays(new Date(), 1), 'yyyy-MM-dd')}
              min={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="glass-input"
            />
          </div>
          
          <button 
            onClick={fetchHistoricalData}
            className="glass-button primary"
            disabled={loading}
            style={{ height: 'fit-content' }}
          >
            {loading ? (
              <RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <Search size={16} />
            )}
            {loading ? 'Loading...' : 'Get History'}
          </button>
        </div>
        
        <p style={{ 
          margin: '0.75rem 0 0', 
          fontSize: '0.75rem', 
          color: 'var(--text-muted)',
          fontStyle: 'italic'
        }}>
          * Historical data is available for up to 7 days per request
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="glass-card" style={{ 
          padding: '1.5rem', 
          textAlign: 'center',
          borderColor: 'var(--accent-rose)'
        }}>
          <AlertCircle size={32} style={{ color: 'var(--accent-rose)', marginBottom: '0.5rem' }} />
          <p style={{ color: 'var(--accent-rose)', margin: 0 }}>{error}</p>
        </div>
      )}

      {/* Average Statistics */}
      {averages && (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1rem'
        }}>
          <StatCard 
            icon={<Thermometer size={20} />}
            label="Avg Max Temp"
            value={`${averages.maxTemp}°`}
            color="var(--accent-rose)"
          />
          <StatCard 
            icon={<Thermometer size={20} />}
            label="Avg Min Temp"
            value={`${averages.minTemp}°`}
            color="var(--accent-cyan)"
          />
          <StatCard 
            icon={<Droplets size={20} />}
            label="Avg Humidity"
            value={`${averages.humidity}%`}
            color="var(--accent-violet)"
          />
          <StatCard 
            icon={<Wind size={20} />}
            label="Total Rainfall"
            value={`${averages.precipitation}mm`}
            color="var(--accent-emerald)"
          />
        </div>
      )}

      {/* Temperature Chart */}
      {chartData.length > 0 && (
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h4 style={{ 
            margin: '0 0 1.5rem', 
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Thermometer size={18} style={{ color: 'var(--accent-cyan)' }} />
            Temperature History
          </h4>
          
          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
                <ReferenceLine y={0} stroke="var(--glass-border)" />
                <Line 
                  type="monotone" 
                  dataKey="maxTemp" 
                  stroke="#fb7185" 
                  strokeWidth={2}
                  dot={{ fill: '#fb7185', strokeWidth: 0, r: 4 }}
                  name="Max Temp"
                />
                <Line 
                  type="monotone" 
                  dataKey="minTemp" 
                  stroke="#22d3ee" 
                  strokeWidth={2}
                  dot={{ fill: '#22d3ee', strokeWidth: 0, r: 4 }}
                  name="Min Temp"
                />
                <Line 
                  type="monotone" 
                  dataKey="avgTemp" 
                  stroke="#a78bfa" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Avg Temp"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Daily Cards */}
      {historicalData.length > 0 && (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {historicalData.map((item) => (
            <div key={item.date} className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '1rem'
              }}>
                <div>
                  <p style={{ 
                    margin: '0 0 0.25rem', 
                    fontSize: '0.875rem',
                    fontWeight: 600
                  }}>
                    {format(parseISO(item.date), 'EEEE')}
                  </p>
                  <p style={{ 
                    margin: 0, 
                    fontSize: '0.75rem', 
                    color: 'var(--text-muted)'
                  }}>
                    {format(parseISO(item.date), 'MMM dd, yyyy')}
                  </p>
                </div>
                <div>
                  {getWeatherIcon(item.data.hourly?.[12]?.weather_code || 1000, 40)}
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  {Math.round(item.data.avgtemp)}°
                </span>
                <span style={{ 
                  fontSize: '0.75rem', 
                  color: 'var(--text-muted)'
                }}>
                  {item.data.mintemp}° / {item.data.maxtemp}°
                </span>
              </div>
              
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.5rem',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Droplets size={12} style={{ color: 'var(--accent-cyan)' }} />
                  {item.data.avghumidity}%
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Wind size={12} style={{ color: 'var(--accent-emerald)' }} />
                  {item.data.maxwind_kph} km/h
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Eye size={12} style={{ color: 'var(--accent-amber)' }} />
                  {item.data.avgvis_km} km
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Sun size={12} style={{ color: 'var(--accent-rose)' }} />
                  UV {item.data.uv_index || 'N/A'}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="glass-card" style={{ 
    padding: '1.25rem',
    textAlign: 'center'
  }}>
    <div style={{ 
      width: '44px', 
      height: '44px', 
      margin: '0 auto 0.75rem',
      borderRadius: '12px',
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
      fontSize: '0.75rem', 
      color: 'var(--text-muted)',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      {label}
    </p>
    <p style={{ 
      margin: 0, 
      fontSize: '1.5rem', 
      fontWeight: 700,
      color: color
    }}>
      {value}
    </p>
  </div>
);

export default HistoricalWeather;
