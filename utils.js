// utils.js – Helper utilities for the Open‑Meteo Weather App

window.WeatherUtils = {
  /**
   * Format a JavaScript Date object according to the user's locale.
   * Returns a string like "Mon, 14 Jul, 13:45".
   */
  formatDateTime(date) {
    const options = {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    };
    return new Intl.DateTimeFormat(undefined, options).format(date);
  },

  /**
   * Convert temperature between Celsius and Fahrenheit.
   * @param {number} value – Temperature value.
   * @param {string} toUnit – "C" or "F".
   */
  convertTemp(value, toUnit) {
    if (toUnit === "F") {
      return Math.round((value * 9) / 5 + 32);
    }
    return Math.round(value);
  },

  /**
   * Map Open‑Meteo weathercode to OpenWeatherMap icon and description.
   * Reference: https://open-meteo.com/en/docs#weathercode
   */
  weatherCodeInfo(code) {
    const map = {
      0: { icon: "01d", desc: "Clear sky" },
      1: { icon: "02d", desc: "Mainly clear" },
      2: { icon: "03d", desc: "Partly cloudy" },
      3: { icon: "04d", desc: "Overcast" },
      45: { icon: "50d", desc: "Fog" },
      48: { icon: "50d", desc: "Depositing rime fog" },
      51: { icon: "09d", desc: "Light drizzle" },
      53: { icon: "09d", desc: "Moderate drizzle" },
      55: { icon: "09d", desc: "Dense drizzle" },
      56: { icon: "09d", desc: "Light freezing drizzle" },
      57: { icon: "09d", desc: "Dense freezing drizzle" },
      61: { icon: "10d", desc: "Slight rain" },
      63: { icon: "10d", desc: "Moderate rain" },
      65: { icon: "10d", desc: "Heavy rain" },
      66: { icon: "10d", desc: "Light freezing rain" },
      67: { icon: "10d", desc: "Heavy freezing rain" },
      71: { icon: "13d", desc: "Slight snow fall" },
      73: { icon: "13d", desc: "Moderate snow fall" },
      75: { icon: "13d", desc: "Heavy snow fall" },
      77: { icon: "13d", desc: "Snow grains" },
      80: { icon: "09d", desc: "Slight rain showers" },
      81: { icon: "09d", desc: "Moderate rain showers" },
      82: { icon: "09d", desc: "Violent rain showers" },
      85: { icon: "13d", desc: "Slight snow showers" },
      86: { icon: "13d", desc: "Heavy snow showers" },
      95: { icon: "11d", desc: "Thunderstorm" },
      96: { icon: "11d", desc: "Thunderstorm with slight hail" },
      99: { icon: "11d", desc: "Thunderstorm with heavy hail" },
    };
    return map[code] || { icon: "01d", desc: "Unknown" };
  },

  /**
   * Build the URL for Open‑Meteo city search (geocoding).
   */
  buildGeocodeUrl(city) {
    const params = new URLSearchParams({
      name: city,
      count: 1,
      language: "en",
      format: "json",
    });
    return `https://geocoding-api.open-meteo.com/v1/search?${params}`;
  },

  /**
   * Build the URL for the main weather request.
   * Calls the Open-Meteo forecast API requesting current values and daily forecast.
   * @param {number} lat
   * @param {number} lon
   * @param {string} unit – "celsius" or "fahrenheit"
   */
  buildWeatherUrl(lat, lon, unit = "celsius") {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,visibility",
      daily: "temperature_2m_max,temperature_2m_min,weathercode",
      timezone: "auto",
      temperature_unit: unit,
    });
    return `https://api.open-meteo.com/v1/forecast?${params}`;
  },

  /**
   * Retrieve an item from localStorage safely.
   */
  getFromStorage(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch {
      return fallback;
    }
  },

  /**
   * Store a JSON‑serialisable value in localStorage.
   */
  setToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },

  /**
   * Generate the URL for a weather icon.
   */
  iconUrl(iconName) {
    return `https://openweathermap.org/img/wn/${iconName}@2x.png`;
  }
};
