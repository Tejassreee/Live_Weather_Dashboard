// Open-Meteo provides free geocoding and weather forecast data without an API key.
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const statusMessage = document.getElementById("status");
const weatherContent = document.getElementById("weather-content");
const forecastList = document.getElementById("forecast-list");

const weatherTypes = {
  0: { label: "Clear sky", symbol: "☀", tone: "sun" },
  1: { label: "Mainly clear", symbol: "🌤", tone: "sun" },
  2: { label: "Partly cloudy", symbol: "⛅", tone: "cloud" },
  3: { label: "Overcast", symbol: "☁", tone: "cloud" },
  45: { label: "Fog", symbol: "≋", tone: "cloud" },
  48: { label: "Depositing rime fog", symbol: "≋", tone: "cloud" },
  51: { label: "Light drizzle", symbol: "🌦", tone: "rain" },
  53: { label: "Drizzle", symbol: "🌦", tone: "rain" },
  55: { label: "Dense drizzle", symbol: "🌧", tone: "rain" },
  56: { label: "Freezing drizzle", symbol: "🌧", tone: "rain" },
  57: { label: "Heavy freezing drizzle", symbol: "🌧", tone: "rain" },
  61: { label: "Slight rain", symbol: "🌦", tone: "rain" },
  63: { label: "Moderate rain", symbol: "🌧", tone: "rain" },
  65: { label: "Heavy rain", symbol: "🌧", tone: "rain" },
  66: { label: "Freezing rain", symbol: "🌧", tone: "rain" },
  67: { label: "Heavy freezing rain", symbol: "🌧", tone: "rain" },
  71: { label: "Slight snow", symbol: "❄", tone: "snow" },
  73: { label: "Moderate snow", symbol: "❄", tone: "snow" },
  75: { label: "Heavy snow", symbol: "❄", tone: "snow" },
  77: { label: "Snow grains", symbol: "❄", tone: "snow" },
  80: { label: "Rain showers", symbol: "🌦", tone: "rain" },
  81: { label: "Moderate showers", symbol: "🌧", tone: "rain" },
  82: { label: "Violent showers", symbol: "🌧", tone: "rain" },
  85: { label: "Snow showers", symbol: "❄", tone: "snow" },
  86: { label: "Heavy snow showers", symbol: "❄", tone: "snow" },
  95: { label: "Thunderstorm", symbol: "⛈", tone: "storm" },
  96: { label: "Thunderstorm with hail", symbol: "⛈", tone: "storm" },
  99: { label: "Thunderstorm with heavy hail", symbol: "⛈", tone: "storm" }
};

function getWeatherType(code) {
  return weatherTypes[code] || { label: "Weather conditions", symbol: "☁", tone: "cloud" };
}

async function findCity(name) {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("The city search service is not responding. Please try again.");
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("City not found. Check the spelling and try another city.");
  }

  const city = data.results[0];
  return {
    name: city.name,
    country: city.country || "",
    admin: city.admin1 || "",
    latitude: city.latitude,
    longitude: city.longitude,
    timezone: city.timezone || "auto"
  };
}

async function getWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,weather_code",
    daily: "temperature_2m_max,temperature_2m_min,weather_code",
    forecast_days: "5",
    timezone: "auto"
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error("The weather forecast could not be loaded. Please try again.");
  }

  return response.json();
}

function formatDay(dateString, index) {
  if (index === 0) return "Today";
  const date = new Date(`${dateString}T12:00:00`);
  return date.toLocaleDateString(undefined, { weekday: "short" });
}

function showStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = `status ${type}`.trim();
}

function renderWeather(city, weather) {
  const current = weather.current;
  const daily = weather.daily;
  const currentType = getWeatherType(current.weather_code);

  document.getElementById("location-name").textContent =
    [city.name, city.admin, city.country].filter(Boolean).join(", ");
  document.getElementById("local-time").textContent =
    `Local time zone: ${weather.timezone.replaceAll("_", " ")}`;
  document.getElementById("current-symbol").textContent = currentType.symbol;
  document.getElementById("current-description").textContent = currentType.label;
  document.getElementById("current-temperature").textContent =
    Math.round(current.temperature_2m);
  document.getElementById("today-high").textContent =
    `${Math.round(daily.temperature_2m_max[0])}°C`;
  document.getElementById("today-low").textContent =
    `${Math.round(daily.temperature_2m_min[0])}°C`;

  // Build forecast cards safely with textContent instead of injecting user/API text as HTML.
  forecastList.replaceChildren();
  daily.time.forEach((date, index) => {
    const type = getWeatherType(daily.weather_code[index]);
    const card = document.createElement("article");
    card.className = "forecast-card";

    const day = document.createElement("div");
    day.className = "forecast-day";
    day.textContent = formatDay(date, index);

    const symbol = document.createElement("div");
    symbol.className = "forecast-symbol";
    symbol.textContent = type.symbol;
    symbol.setAttribute("aria-hidden", "true");

    const condition = document.createElement("div");
    condition.className = "forecast-condition";
    condition.textContent = type.label;

    const temperatures = document.createElement("div");
    temperatures.className = "forecast-temps";

    const high = document.createElement("span");
    high.textContent = `${Math.round(daily.temperature_2m_max[index])}°`;
    const low = document.createElement("span");
    low.textContent = `${Math.round(daily.temperature_2m_min[index])}°`;

    temperatures.append(high, low);
    card.append(day, symbol, condition, temperatures);
    forecastList.append(card);
  });

  weatherContent.hidden = false;
}

async function searchWeather(cityName) {
  const city = await findCity(cityName);
  const weather = await getWeather(city.latitude, city.longitude);
  renderWeather(city, weather);
  localStorage.setItem("skycast_last_city", cityName);
  showStatus(`Weather updated for ${city.name}.`, "success");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const cityName = cityInput.value.trim();

  if (!cityName) {
    showStatus("Please enter a city name before searching.", "error");
    cityInput.focus();
    return;
  }

  if (cityName.length < 2) {
    showStatus("Please enter at least two characters.", "error");
    cityInput.focus();
    return;
  }

  searchButton.disabled = true;
  searchButton.textContent = "Loading…";
  showStatus(`Searching weather for ${cityName}…`);
  weatherContent.hidden = true;

  try {
    await searchWeather(cityName);
  } catch (error) {
    const message = error instanceof TypeError
      ? "Network problem. Check your internet connection and try again."
      : error.message;
    showStatus(message, "error");
  } finally {
    searchButton.disabled = false;
    searchButton.innerHTML = 'Search <span aria-hidden="true">→</span>';
  }
});

// Restore the last searched city when the page is opened again.
const savedCity = localStorage.getItem("skycast_last_city");
if (savedCity) {
  cityInput.value = savedCity;
  searchWeather(savedCity).catch((error) => {
    showStatus(error.message || "Could not restore the previous city.", "error");
  });
}
