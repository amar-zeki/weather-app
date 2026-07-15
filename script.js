// script.js – Fetch and display weather data from OpenWeatherMap

// 👉 Replace the placeholder with your actual OpenWeatherMap API key.
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const cityNameEl = document.getElementById("cityName");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const detailsEl = document.getElementById("details");
const iconEl = document.getElementById("weatherIcon");

/**
 * Build the complete URL for the OpenWeatherMap current‑weather endpoint.
 * @param {string} city – City name entered by the user.
 * @returns {string} Full API request URL.
 */
function buildApiUrl(city) {
  const base = "https://api.openweathermap.org/data/2.5/weather";
  const params = new URLSearchParams({
    q: city,
    units: "metric",
    appid: API_KEY,
  });
  return `${base}?${params.toString()}`;
}

/**
 * Render the fetched weather data into the UI.
 * @param {Object} data – JSON response from OpenWeatherMap.
 */
function renderWeather(data) {
  const { name, main, weather, sys, wind } = data;
  const weatherInfo = weather[0];

  cityNameEl.textContent = `${name}, ${sys.country}`;
  temperatureEl.textContent = `${Math.round(main.temp)}°C`;
  descriptionEl.textContent = weatherInfo.description;
  iconEl.src = `https://openweathermap.org/img/wn/${weatherInfo.icon}@4x.png`;
  iconEl.alt = weatherInfo.main;

  detailsEl.innerHTML = `
    🌡️ Feels like: ${Math.round(main.feels_like)}°C | 💧 Humidity: ${main.humidity}%<br>
    💨 Wind: ${wind.speed} m/s (${wind.deg}°) | 📈 Pressure: ${main.pressure} hPa
  `;

  weatherCard.hidden = false;
}

/**
 * Fetch weather data for the supplied city name.
 * @param {string} city – City name.
 */
async function fetchWeather(city) {
  const url = buildApiUrl(city.trim());
  try {
    const response = await fetch(url);
    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || "Unable to fetch weather data");
    }
    const data = await response.json();
    renderWeather(data);
  } catch (e) {
    alert(e.message);
    weatherCard.hidden = true;
  }
}

// Event listeners – click button or press Enter in the input field.
searchBtn.addEventListener("click", () => {
  if (cityInput.value) fetchWeather(cityInput.value);
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && cityInput.value) {
    fetchWeather(cityInput.value);
  }
});

// Optional: show a default city on first load (e.g., London).
window.addEventListener("load", () => {
  const defaultCity = "London";
  cityInput.value = defaultCity;
  fetchWeather(defaultCity);
});
