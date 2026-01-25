
    const API_KEY = "e7c47e457f1ee8821d3d835defbde599"; // 🔑 Replace with your OpenWeatherMap API key

    function getWeatherEmoji(description) {
      description = description.toLowerCase();
      if (description.includes("cloud")) return "☁️";
      if (description.includes("rain")) return "🌧️";
      if (description.includes("clear")) return "☀️";
      if (description.includes("snow")) return "❄️";
      if (description.includes("storm")) return "⛈️";
      if (description.includes("mist") || description.includes("fog")) return "🌫️";
      return "🌈";
    }

    async function getWeather() {
      const city = document.getElementById("cityInput").value;
      const resultDiv = document.getElementById("weatherResult");

      if (!city) {
        resultDiv.innerHTML = "❗ Please enter a place!";
        resultDiv.classList.add("show");
        return;
      }

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
          const emoji = getWeatherEmoji(data.weather[0].description);
          resultDiv.innerHTML = `
            <strong>${data.name}, ${data.sys.country}</strong>
            <span class="emoji">${emoji}</span>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
          `;
          resultDiv.classList.add("show"); // Show the div
        } else {
          resultDiv.innerHTML = `❌ ${data.message}`;
          resultDiv.classList.add("show");
        }
      } catch (error) {
        resultDiv.innerHTML = `⚠️ Error: ${error.message}`;
        resultDiv.classList.add("show");
      }
    }
 
