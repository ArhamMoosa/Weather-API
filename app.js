const apiKey = "8d86be893d2f42a188d131751260905";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    Swal.fire({
      icon: "warning",
      title: "Input Required",
      text: "Please enter a city name"
    });
    return;
  }

  const weatherUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`;

  try {
    const response = await fetch(weatherUrl);
    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      const errorMessage = data.error?.message || "Unable to fetch weather data.";
      Swal.fire({
        icon: "error",
        title: "Error",
        text: errorMessage
      });
      return;
    }

    document.getElementById("temp").innerText = data.current.temp_c + "°C";
    document.getElementById("city").innerText = data.location.name;
    document.getElementById("condition").innerText = data.current.condition.text;
    document.getElementById("humidity").innerText = data.current.humidity + "%";
    document.getElementById("wind").innerText = data.current.wind_kph + " km/h";

    const condition = data.current.condition.text.toLowerCase();
    let icon = "☀️";
    if (condition.includes("cloud")) icon = "☁️";
    else if (condition.includes("rain") || condition.includes("shower")) icon = "🌧️";
    else if (condition.includes("snow")) icon = "❄️";
    else if (condition.includes("thunder")) icon = "⛈️";
    else if (condition.includes("mist") || condition.includes("fog")) icon = "🌫️";

    document.getElementById("icon").innerText = icon;

    Swal.fire({
      icon: "success",
      title: "Weather Loaded",
      text: `Showing weather for ${data.location.name}`,
      timer: 1500,
      showConfirmButton: false
    });

    document.getElementById("container").classList.add("flip");
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Something went wrong",
      text: "Please check your internet connection and try again."
    });
  }
}

function goBack() {
  document.getElementById("container").classList.remove("flip");
}