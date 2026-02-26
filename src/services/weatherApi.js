import axios from 'axios';

const API_KEY = 'abe73a62c0008023fad541e243567838';
const BASE_URL = 'http://api.weatherstack.com';

const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Current Weather
export const getCurrentWeather = async (location, options = {}) => {
  try {
    const params = {
      access_key: API_KEY,
      query: location,
      units: options.units || 'm',
      language: options.language || 'en',
    };

    const response = await weatherApi.get('/current', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

// Forecast Weather
export const getForecast = async (location, days = 7, options = {}) => {
  try {
    const params = {
      access_key: API_KEY,
      query: location,
      forecast_days: days,
      hourly: options.hourly || 0,
      units: options.units || 'm',
      language: options.language || 'en',
    };

    const response = await weatherApi.get('/forecast', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

// Historical Weather
export const getHistoricalWeather = async (location, date, options = {}) => {
  try {
    const params = {
      access_key: API_KEY,
      query: location,
      historical_date: date,
      hourly: options.hourly || 0,
      units: options.units || 'm',
      language: options.language || 'en',
    };

    const response = await weatherApi.get('/historical', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching historical weather:', error);
    throw error;
  }
};

// Marine Weather
export const getMarineWeather = async (lat, lon, options = {}) => {
  try {
    const params = {
      access_key: API_KEY,
      query: `${lat},${lon}`,
      marine: 1,
      units: options.units || 'm',
      language: options.language || 'en',
    };

    const response = await weatherApi.get('/marine', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching marine weather:', error);
    throw error;
  }
};

// Location Autocomplete
export const searchLocations = async (query) => {
  try {
    const params = {
      access_key: API_KEY,
      query: query,
    };

    const response = await weatherApi.get('/autocomplete', { params });
    return response.data;
  } catch (error) {
    console.error('Error searching locations:', error);
    throw error;
  }
};

// Bulk Current Weather (multiple locations)
export const getBulkCurrentWeather = async (locations, options = {}) => {
  try {
    const params = {
      access_key: API_KEY,
      query: locations.join(';'),
      units: options.units || 'm',
      language: options.language || 'en',
    };

    const response = await weatherApi.get('/current', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching bulk current weather:', error);
    throw error;
  }
};

// Timezone Lookup
export const getTimezone = async (location) => {
  try {
    const params = {
      access_key: API_KEY,
      query: location,
    };

    const response = await weatherApi.get('/timezone', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching timezone:', error);
    throw error;
  }
};

export default {
  getCurrentWeather,
  getForecast,
  getHistoricalWeather,
  getMarineWeather,
  searchLocations,
  getBulkCurrentWeather,
  getTimezone,
};
