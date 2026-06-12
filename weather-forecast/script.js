// API KEY

const API_KEY =
  "cc622f48cc6b93430feddd1ef900eb66";

// DOM ELEMENTS

const weatherForm =
  document.getElementById("weather-form");

const cityInput =
  document.getElementById("city-input");

const loading =
  document.getElementById("loading");

const errorMessage =
  document.getElementById("error-message");

const weatherCard =
  document.getElementById("weather-card");

const cityName =
  document.getElementById("city-name");

const temperature =
  document.getElementById("temperature");

const description =
  document.getElementById("description");

const humidity =
  document.getElementById("humidity");

const windSpeed =
  document.getElementById("wind-speed");

const feelsLike =
  document.getElementById("feels-like");

const pressure =
  document.getElementById("pressure");

const weatherImage =
  document.getElementById("weather-image");

// FETCH WEATHER

async function fetchWeather(city) {

  try {

    loading.classList.remove("hidden");

    weatherCard.classList.add("hidden");

    errorMessage.textContent = "";

    const response =
      await fetch(

        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

      );

    // ERROR HANDLING

    if (!response.ok) {

      throw new Error(
        "City not found"
      );

    }

    // JSON DATA

    const data =
      await response.json();

    renderWeather(data);

  }

  catch(error) {

    errorMessage.textContent =
      error.message;

  }

  finally {

    loading.classList.add("hidden");

  }

}

// RENDER WEATHER

function renderWeather(data) {

  // NESTED JSON OBJECTS

  cityName.textContent =
    `${data.name}, ${data.sys.country}`;

  temperature.textContent =
    Math.round(data.main.temp);

  description.textContent =
    data.weather[0].description;

  humidity.textContent =
    `${data.main.humidity}%`;

  windSpeed.textContent =
    `${data.wind.speed} m/s`;

  feelsLike.textContent =
    `${Math.round(data.main.feels_like)}°C`;

  pressure.textContent =
    `${data.main.pressure} hPa`;

  // WEATHER ICON

  const icon =
    data.weather[0].icon;

  weatherImage.src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;

  weatherCard.classList.remove("hidden");

}

// SEARCH EVENT

weatherForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const city =
    cityInput.value.trim();

  if (city === "") return;

  fetchWeather(city);

});