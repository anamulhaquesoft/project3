function getWeather() {

  let city = document.getElementById("city").value.trim();

  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  document.getElementById("result").innerHTML = " Loading...";

  fetch("weather.php?city=" + encodeURIComponent(city))
    .then(res => res.text())   // FIRST FIX (important)
    .then(text => {

      let data;

      try {
        data = JSON.parse(text);  
      } catch (e) {
        console.log("Invalid response:", text);
        document.getElementById("result").innerHTML =
          "Server error or invalid JSON response.";
        return;
      }

      // API error check
      if (!data || data.cod != "200") {
        document.getElementById("result").innerHTML = "❌ City not found!";
        return;
      }

      //  group by date
      let daily = {};

      data.list.forEach(item => {
        let date = item.dt_txt.split(" ")[0];

        if (item.dt_txt.includes("12:00:00") || !daily[date]) {
          daily[date] = item;
        }
      });

      //  cards
      let cards = Object.entries(daily).map(([date, item]) => {

        let windSpeed = item?.wind?.speed ?? "N/A";
        let windDeg = item?.wind?.deg;
        let rainChance = Math.round((item?.pop ?? 0) * 100);

        let windDir = (windDeg !== undefined && windDeg !== null)
          ? getWindDirection(windDeg)
          : "N/A";

        let formattedDate = new Date(date).toDateString();

        return `
          <div class="card">
            <h3>📅 ${formattedDate}</h3>

            <div class="temp">${Math.round(item.main.temp)}°C</div>
            <p>☁️ ${item.weather?.[0]?.main ?? "N/A"}</p>

            <div class="details">
              🌡️ Feels like: ${Math.round(item.main.feels_like)}°C <br>
              💧 Humidity: ${item.main.humidity}% <br>
              🌧️ Rain chance: ${rainChance}% <br>
              🌬️ Wind: ${windSpeed} m/s <br>
              🧭 Direction: ${windDir} <br>
              ☁️ Clouds: ${item.clouds.all}% <br>
              🔵 Pressure: ${item.main.pressure} hPa
            </div>
          </div>
        `;
      }).join("");

      document.getElementById("result").innerHTML = `
        <h2> ${data.city.name} - 5 Day Forecast</h2>
        <div class="forecast-container">
          ${cards}
        </div>
      `;
    })
    .catch(err => {
      console.error(err);
      document.getElementById("result").innerHTML =
        " Network error or server not responding.";
    });
}

/*  Wind direction */
function getWindDirection(deg) {
  if (deg == null) return "N/A";

  const directions = [
    "North", "North-East", "East", "South-East",
    "South", "South-West", "West", "North-West"
  ];

  return directions[Math.round(deg / 45) % 8];
}