# 🌤️ Premium Weather Web App

A premium, modern, and fully responsive weather web application built with clean **Vanilla HTML, CSS, and JavaScript**. This app fetches real-time weather forecasts directly from the free **Open-Meteo API** (no registration or API key required) and utilizes weather icons powered by the free OpenWeatherMap CDN.

Designed with premium web aesthetics, including vibrant background gradients, smooth animations, glassmorphic cards, and an interactive dark/light mode toggle.

---

## ✨ Features

### 🌤️ Weather Forecast & Information
* **Search by City**: Enter any city name globally (e.g., *Addis Ababa*, *Tokyo*, *London*) to see current weather metrics and a 5-day daily forecast.
* **GPS Location**: Click the locator button (📍) to fetch coordinates directly from your browser's geolocation API.
* **Current Weather Metrics**:
  * Temperature with dynamic unit switching.
  * Description (e.g. Clear sky, Overcast, Rain, Snow).
  * Main weather icon.
  * Country identifier.
  * Real-time formatted date & time.
* **Detailed Analytics Card**:
  * Feels-like temperature.
  * Relative humidity percentage.
  * Wind speed in km/h with directional degree.
  * Surface pressure in hPa.
  * Visibility distance in meters.
* **5-Day Forecast**: Weekly grid showing the weekday name, weather icon representation, and the daily high/low temperatures.

### 🎨 Premium UI/UX & Controls
* **Responsive Layout**: Adapts gracefully across mobile phones, tablets, and wide-screen desktops.
* **Dark / Light Mode**: Seamless theme switching with customized CSS variables and glassmorphism styling.
* **Celsius / Fahrenheit Toggler**: Instantly convert all temperatures across current cards and forecast grids.
* **Interactive Favorites List**: Toggle the heart icon (❤️) on any weather card to save a city. Click the created chip below the search bar to load that city, or click "×" to delete it.
* **Smart Loading State**: An animated CSS loading spinner appears during fetches.
* **Error Handling**: Friendly alerts if a city is not found, coordinates fail, or network requests are interrupted.
* **Offline-friendly State Persistence**: Retains unit selection, theme preference, favorite list, and last-visited location in `localStorage` across page reloads.

---

## 🚀 Getting Started

No compilers, local web servers, or package managers are required to run this project. It is written using **pure standard JavaScript** to prevent CORS protocol issues when opening local files.

### Launching the App
1. Clone or download this project folder onto your local machine.
2. Locate the file **`index.html`** in your system file explorer.
3. Double-click **`index.html`** to open the app directly inside any browser (Chrome, Safari, Edge, Firefox, etc.) via the `file://` protocol.

*(Optional)* If you would like to run the app via a local HTTP server:
```bash
# In the project directory:
npx -y http-server . -p 8080
```
Then navigate to `http://localhost:8080`.

---

## 📂 File Structure

* **`index.html`**: Semantic document skeleton with a modern navigation bar, input containers, current weather layout card, forecast grid, and footer.
* **`styles.css`**: Complete styling sheet. Implements the glassmorphism layout, fluid hover transitions, keyframe animations, grid scaling, and custom CSS variables for light/dark themes.
* **`utils.js`**: Core helper namespace (`window.WeatherUtils`). Handles timezone/date formatting, unit conversions, API endpoint queries, WMO-code mapping, and storage management.
* **`script.js`**: Main interactive application logic. Manages state changes, geocoding resolution, GPS coordinate queries, HTML node rendering, and user input listeners.

---

## 🌍 API Dependencies

This application is powered by the following free, public endpoints:
1. **Open-Meteo Geocoding API**: Resolves city names into exact latitude/longitude coordinates (`https://geocoding-api.open-meteo.com`).
2. **Open-Meteo Forecast API**: Retrieves detailed current conditions, hourly variables, and daily forecasts (`https://api.open-meteo.com`).
3. **OpenWeatherMap Icon CDN**: Delivers matching weather graphic symbols based on standard WMO code mapping.
