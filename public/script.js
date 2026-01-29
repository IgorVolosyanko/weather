const urlParams = new URLSearchParams(window.location.search);
const city = urlParams.get("city") || "montreal";

fetch(`/data/${city}`)
  .then((response) => response.json())
  .then((data) => {
    const container = document.getElementById("data-container");
    const hourly = data["timelines"]["hourly"];

    if (!hourly || hourly.length === 0) {
      container.innerHTML = "<p>No hourly data available</p>";
      return;
    }

    container.innerHTML = "";

    hourly.slice(0, 24).forEach((hour) => {
      const time = hour.time.slice(11, 16);
      const date = hour.time.slice(0, 10);
      const v = hour.values;

      container.innerHTML += `
          <div class="card">
            <div>${date} ${city.toUpperCase()}</div>
            <div class="time">${time}</div>
            <div class="temp">${v.temperature} °C</div>
            <div>Feels: ${v.temperatureApparent} °C</div>
            <div>Wind: ${v.windSpeed} m/s</div>
            <div>Rain: ${v.precipitationProbability} %</div>
            <div>Humidity: ${v.humidity} %</div>
          </div>
        `;
    });
  })
  .catch((err) => {
    document.getElementById("data-container").innerHTML =
      "<div class='alert alert-danger'>Error loading weather data</div>";
    console.error(err);
  });
