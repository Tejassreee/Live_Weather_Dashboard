# Live Weather Dashboard with Fetch API

## Project Overview

Live Weather Dashboard is a responsive weather application developed using HTML, CSS, and JavaScript. It allows users to search for any city and view its current temperature, weather conditions, and five-day weather forecast.

The application uses the free Open-Meteo API to retrieve real-time weather information without requiring an API key.

## Features

- Search weather information by city name.
- Display current temperature and weather conditions.
- Show weather icons and descriptions.
- Display five-day weather forecasts.
- Show daily maximum and minimum temperatures.
- Loading indicator while fetching weather data.
- Input validation for empty city searches.
- Friendly error messages for invalid cities and network issues.
- Remember the last searched city using LocalStorage.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- HTML5 – Application structure.
- CSS3 – Styling and responsive design.
- JavaScript – Application functionality and DOM manipulation.
- Fetch API – Retrieving weather information.
- Async/Await – Handling asynchronous API requests.
- Open-Meteo API – Weather and geocoding data.
- LocalStorage – Remembering the last searched city.

## APIs Used

**Geocoding API**

https://geocoding-api.open-meteo.com/v1/search

**Weather Forecast API**

https://api.open-meteo.com/v1/forecast

No API key is required.

## Project Structure

```text
Live-Weather-Dashboard/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Download or clone this GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html`.
5. Right-click and select Open with Live Server.
6. Enter a city name in the search box.
7. Click Search to view current weather and the five-day forecast.

**Note:** An active internet connection is required to retrieve weather information from the API.

## Error Handling

- Empty input: Displays a message asking the user to enter a city name.
- Invalid city: Displays a City not found message.
- API errors: Checks the response status before processing JSON data.
- Network errors: Displays a friendly network connection message.
- Loading state: Disables the search button while weather data is being fetched.

## Learning Outcomes

- Learned asynchronous JavaScript using Fetch API and Async/Await.
- Practiced retrieving and parsing JSON data.
- Learned dynamic DOM manipulation.
- Implemented search input validation.
- Practiced handling API and network errors.
- Used LocalStorage to remember previous searches.
- Created a responsive weather dashboard.

## Live Demo

Add your deployed GitHub Pages link here after successful deployment.

## Developer

**Tejassree R R**

- GitHub: https://github.com/Tejassreee
- LinkedIn: https://www.linkedin.com/in/tej-sree-427900459/
- Email: tejsree2004@gmail.com

---

**InternCircle – Project 04: Live Weather Dashboard with Fetch API**
