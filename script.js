// script.js – Main logic for Open‑Meteo Weather App (vanilla JS)

// ----- DOM Elements -------------------------------------------------------
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locBtn = document.getElementById("locBtn");
const themeToggle = document.getElementById("themeToggle");
const unitToggle = document.getElementById("unitToggle");
const favBtn = document.getElementById("favBtn");
const weatherCard = document.getElementById("weatherCard");
const forecastContainer = document.getElementById("forecastContainer");
const forecastGrid = document.getElementById("forecastGrid");
const loader = document.getElementById("loader");

const cityNameEl = document.getElementById("cityName");
const dateTimeEl = document.getElementById("dateTime");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const detailsEl = document.getElementById("details");
const iconEl = document.getElementById("weatherIcon");

// Container for favorite cities list
let favoritesListEl = document.getElementById("favoritesList");
if (!favoritesListEl) {
  favoritesListEl = document.createElement("div");
  favoritesListEl.id = "favoritesList";
  favoritesListEl.className = "favorites-list";
  document.querySelector(".search").after(favoritesListEl);
}

// ----- State ------------------------------------------------------------
let currentUnit = WeatherUtils.getFromStorage("unit", "C"); // "C" or "F"
let currentTheme = WeatherUtils.getFromStorage("theme", "dark"); // "dark" or "light"
let currentCity = null; // {name, country, lat, lon}
let favorites = WeatherUtils.getFromStorage("favorites", []);

// ----- Helpers -----------------------------------------------------------
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  WeatherUtils.setToStorage("theme", theme);
  currentTheme = theme;
}

function setUnit(unit) {
  currentUnit = unit;
  unitToggle.textContent = `°${unit}`;
  WeatherUtils.setToStorage("unit", unit);
  // re‑render if we already have data
  if (currentCity) {
    fetchWeatherByCoords(currentCity.lat, currentCity.lon);
  }
}

function showLoader() { loader.classList.remove("hidden"); }
function hideLoader() { loader.classList.add("hidden"); }

function showError(message) {
  alert(message);
  weatherCard.hidden = true;
  forecastContainer.hidden = true;
}

function updateFavButton() {
  if (!currentCity) return;
  const isFav = favorites.some(fav => fav.name.toLowerCase() === currentCity.name.toLowerCase());
  favBtn.textContent = isFav ? "❤️" : "🤍";
  favBtn.title = isFav ? "Remove from favorites" : "Add to favorites";
}

function renderFavorites() {
  favoritesListEl.innerHTML = "";
  if (favorites.length === 0) {
    favoritesListEl.style.display = "none";
    return;
  }
  favoritesListEl.style.display = "flex";
  favorites.forEach(fav => {
    const chip = document.createElement("div");
    chip.className = "fav-chip";
    
    const label = document.createElement("span");
    label.textContent = `${fav.name}, ${fav.country}`;
    label.addEventListener("click", () => {
      cityInput.value = fav.name;
      searchAndDisplay(fav.name);
    });

    const removeBtn = document.createElement("button");
    removeBtn.className = "fav-remove";
    removeBtn.innerHTML = "&times;";
    removeBtn.title = "Remove favorite";
    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      removeFavorite(fav.name);
    });

    chip.appendChild(label);
    chip.appendChild(removeBtn);
    favoritesListEl.appendChild(chip);
  });
}

function removeFavorite(cityName) {
  favorites = favorites.filter(fav => fav.name.toLowerCase() !== cityName.toLowerCase());
  WeatherUtils.setToStorage("favorites", favorites);
  renderFavorites();
  updateFavButton();
}

function toggleFavorite() {
  if (!currentCity) return;
  const idx = favorites.findIndex(fav => fav.name.toLowerCase() === currentCity.name.toLowerCase());
  if (idx === -1) {
    favorites.push({
      name: currentCity.name,
      country: currentCity.country,
      lat: currentCity.lat,
      lon: currentCity.lon
    });
  } else {
    favorites.splice(idx, 1);
  }
  WeatherUtils.setToStorage("favorites", favorites);
  renderFavorites();
  updateFavButton();
}

function renderCurrent(data) {
  const current = data.current;
  if (!current) {
    showError("Could not retrieve current weather details.");
    return;
  }

  const { temperature_2m, weather_code, wind_speed_10m, wind_direction_10m, relative_humidity_2m, apparent_temperature, surface_pressure, visibility, time } = current;
  const wInfo = WeatherUtils.weatherCodeInfo(weather_code);

  cityNameEl.textContent = `${currentCity.name}, ${currentCity.country}`;
  dateTimeEl.textContent = WeatherUtils.formatDateTime(new Date(time));
  
  const dispTemp = currentUnit === "C" ? Math.round(temperature_2m) : WeatherUtils.convertTemp(temperature_2m, "F");
  const dispFeelsLike = currentUnit === "C" ? Math.round(apparent_temperature) : WeatherUtils.convertTemp(apparent_temperature, "F");

  temperatureEl.textContent = `${dispTemp}°${currentUnit}`;
  descriptionEl.textContent = wInfo.desc;
  iconEl.src = WeatherUtils.iconUrl(wInfo.icon);
  iconEl.alt = wInfo.desc;

  detailsEl.innerHTML = `
    🌡️ Feels like: ${dispFeelsLike}°${currentUnit} | 💧 Humidity: ${relative_humidity_2m}%<br>
    💨 Wind: ${wind_speed_10m} km/h (${wind_direction_10m}°) | 📈 Pressure: ${surface_pressure} hPa<br>
    👁️ Visibility: ${visibility} m
  `;
  weatherCard.hidden = false;
  updateFavButton();
}

function renderForecast(daily) {
  const { time, temperature_2m_max, temperature_2m_min, weathercode } = daily;
  forecastGrid.innerHTML = "";
  // Show next 5 days of forecast (skip today which is index 0)
  for (let i = 1; i <= 5; i++) {
    if (!time[i]) break;
    const date = new Date(time[i]);
    const dayName = date.toLocaleDateString(undefined, { weekday: "short" });
    const icon = WeatherUtils.weatherCodeInfo(weathercode[i]).icon;
    const maxTemp = currentUnit === "C" ? Math.round(temperature_2m_max[i]) : WeatherUtils.convertTemp(temperature_2m_max[i], "F");
    const minTemp = currentUnit === "C" ? Math.round(temperature_2m_min[i]) : WeatherUtils.convertTemp(temperature_2m_min[i], "F");

    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <div class="day">${dayName}</div>
      <img src="${WeatherUtils.iconUrl(icon)}" alt="forecast icon" />
      <div class="temp">${maxTemp}°${currentUnit} / ${minTemp}°${currentUnit}</div>
    `;
    forecastGrid.appendChild(card);
  }
  forecastContainer.hidden = false;
}

async function fetchWeatherByCoords(lat, lon) {
  showLoader();
  const url = WeatherUtils.buildWeatherUrl(lat, lon, currentUnit === "C" ? "celsius" : "fahrenheit");
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather request failed");
    const data = await res.json();
    renderCurrent(data);
    renderForecast(data.daily);
  } catch (e) {
    showError(e.message);
  } finally {
    hideLoader();
  }
}

async function resolveCity(cityName) {
  const url = WeatherUtils.buildGeocodeUrl(cityName);
  const res = await fetch(url);
  if (!res.ok) throw new Error("Geocoding request failed");
  const data = await res.json();
  if (!data.results || data.results.length === 0) throw new Error("City not found");
  const result = data.results[0];
  return {
    name: result.name,
    country: result.country || result.country_code || "",
    lat: result.latitude,
    lon: result.longitude,
  };
}

async function searchAndDisplay(city) {
  showLoader();
  try {
    currentCity = await resolveCity(city);
    await fetchWeatherByCoords(currentCity.lat, currentCity.lon);
    WeatherUtils.setToStorage("lastCity", currentCity.name);
    try {
      localStorage.removeItem("lastCoords");
    } catch (e) {}
  } catch (e) {
    showError(e.message);
  } finally {
    hideLoader();
  }
}

// ----- UI Event Listeners ------------------------------------------------
searchBtn.addEventListener("click", () => {
  if (cityInput.value.trim()) {
    searchAndDisplay(cityInput.value.trim());
  }
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && cityInput.value.trim()) {
    searchAndDisplay(cityInput.value.trim());
  }
});

locBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }
  showLoader();
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      currentCity = {
        name: "Current Location",
        country: "GPS",
        lat: latitude,
        lon: longitude,
      };
      await fetchWeatherByCoords(latitude, longitude);
      WeatherUtils.setToStorage("lastCoords", currentCity);
      try {
        localStorage.removeItem("lastCity");
      } catch (e) {}
    },
    (err) => {
      hideLoader();
      alert("Location permission denied. Please allow location access or type in a city.");
    }
  );
});

themeToggle.addEventListener("click", () => {
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(newTheme);
});

unitToggle.addEventListener("click", () => {
  const newUnit = currentUnit === "C" ? "F" : "C";
  setUnit(newUnit);
});

favBtn.addEventListener("click", toggleFavorite);

// ----- Initialization ------------------------------------------------------
function init() {
  setTheme(currentTheme);
  setUnit(currentUnit);
  renderFavorites();

  const lastCoords = WeatherUtils.getFromStorage("lastCoords", null);
  const lastCity = WeatherUtils.getFromStorage("lastCity", "");

  if (lastCoords && lastCoords.name === "Current Location") {
    currentCity = lastCoords;
    fetchWeatherByCoords(lastCoords.lat, lastCoords.lon);
  } else if (lastCity) {
    cityInput.value = lastCity;
    searchAndDisplay(lastCity);
  } else {
    cityInput.value = "London";
    searchAndDisplay("London");
  }
}

init();
