const apiKey = "3f237314c64e377fb0fb84aa65cc6dbe";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

const locationInput = document.getElementById("locationInput");
const searchBtn = document.getElementById("searchButton");
const locationElement = document.getElementById("location");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const precipitation = document.getElementById("precipitation");

function getWeatherEmoji(condition) {
  const emojiMap = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Smoke: "💨",
    Haze: "🌫️",
    Dust: "🌪️",
    Fog: "🌁",
    Sand: "🏜️",
    Ash: "🌋",
    Squall: "🌬️",
    Tornado: "🌪️",
  };
  return emojiMap[condition] || "🌈";
}
searchBtn.addEventListener("click", async () => {
  const location = locationInput.value;
  if (!location) return alert("Location not found.");

  try {
    const response = await fetch(
      `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) throw new Error("Weather API request failed");
    const data = await response.json();

    if (data.error) {
      alert(data.error);
      return;
    }
    const condition = data.weather[0].main;
    const emoji = getWeatherEmoji(condition);

    locationElement.textContent = `Weather in ${data.name}`;
    temperature.textContent = `${data.main.temp} °C`;
    description.textContent = `${emoji} ${data.weather[0].description.toUpperCase()}`;
    humidity.textContent = `Humidity : ${data.main.humidity}%`;
    wind.textContent = `Wind Speed : ${data.wind.speed} km/h`;

    if (data.rain && data.rain["1h"]) {
      precipitation.textContent = `Precipitation : ${data.rain["1h"]} mm (rain)`;
    } else if (data.snow && data.snow["1h"]) {
      precipitation.textContent = `Precipitation : ${data.snow["1h"]} mm (snow)`;
    } else {
      precipitation.textContent = `Precipitation : 0 mm`;
    }
  } catch (error) {
    console.log("Error fetching weather :", error);
    alert("Failed to get weather data");
  }
});
