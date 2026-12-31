# Live Weather Dashboard with Fetch API

## Project Overview
SkyCast is a responsive weather dashboard built with HTML, CSS, and JavaScript. Users can search for a city to view its current temperature, weather condition, and a five-day forecast. It uses the free Open-Meteo Geocoding and Forecast APIs, so no API key is required.

## Features
- Search for cities around the world.
- Display current temperature and weather conditions.
- Show today's high and low temperatures.
- Display a five-day forecast with weather symbols and daily high/low temperatures.
- Loading, empty-input, city-not-found, API, and network error messages.
- Remembers the last searched city using LocalStorage.
- Responsive layout for desktop, tablet, and mobile screens.
- Uses `fetch()` and `async/await` for API requests.
- Uses `encodeURIComponent()` and checks `response.ok`.
- Creates forecast elements dynamically with DOM methods and `textContent`.

## APIs Used
- Geocoding API: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast API: `https://api.open-meteo.com/v1/forecast`
- Weather data provider: [Open-Meteo](https://open-meteo.com/)

No API key is required for this project.

## Technologies Used
- HTML5
- CSS3
- JavaScript (Fetch API, async/await, DOM manipulation)
- Open-Meteo API
- LocalStorage

## Project Structure
```text
Live-Weather-Dashboard/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Locally
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and select **Open with Live Server**.
5. Enter a city name, such as Chennai, Pune, London, or Tokyo, and click Search.

An internet connection is required because weather information is retrieved from the Open-Meteo APIs.

## Error Handling
- Empty input: asks the user to enter a city name.
- Very short input: asks for at least two characters.
- Unknown city: displays a friendly city-not-found message.
- API response errors: checks `response.ok` and displays a service error.
- Network errors: catches fetch failures and displays a connection message.
- Loading state: disables the Search button while the requests are running.

## Learning Outcomes
- Practiced asynchronous JavaScript using `fetch()` and `async/await`.
- Learned to request and parse JSON data from APIs.
- Used URL encoding for safe city searches.
- Rendered API data dynamically with DOM methods.
- Implemented loading, success, and error states.
- Used LocalStorage to remember the last searched city.

## Live Demo
Add your deployed GitHub Pages URL here after publishing.

## Developer
**Tejassree R R**

- GitHub: https://github.com/Tejassreee
- LinkedIn: https://www.linkedin.com/in/tej-sree-427900459/
- Email: tejsree2004@gmail.com

---

**InternCircle – Project 04: Live Weather Dashboard with Fetch API**
