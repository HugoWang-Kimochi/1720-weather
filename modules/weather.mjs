//EXPORT ASYNC FUNCTION TO GRAB THE CURRENT WEATHER
export async function getCurrentWeather(lat, lon) {
  const apiKey = "6e56ed1ca0e1ea23166bda628d780f30";
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`
    );
    displayWeatherInfo(await response.json());
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

export function displayPark(name, image) {
  document.querySelector("#park-name").innerHTML = name;
  document.body.style.backgroundImage = `url(images/${image})`;
}

// internal function to display the current park weather info
function displayWeatherInfo(w) {
  console.log(w);

  document.querySelector("#temperature").innerHTML = `
      ${Math.round(w.main.temp)}°
    `;

  document.querySelector("#weather-info").innerHTML = `
      <img
        src="https://openweathermap.org/payload/api/media/file/${w.weather[0].icon}.png"
        alt="${w.weather[0].description}"
      >
  
      <p>${w.weather[0].description}</p>
  
      <p>LOW: ${Math.round(w.main.temp_min)}° -
         HIGH: ${Math.round(w.main.temp_max)}°</p>
  
      <p>Wind Speed: ${w.wind.speed} mph</p>
  
      <p>Wind Gusts: ${w.wind.gust ?? "N/A"}</p>
  
      <p>Sunrise: ${convert(w.sys.sunrise)} AM</p>
  
      <p>Sunset: ${convert(w.sys.sunset)} PM</p>
    `;
}

// internal function used to convert time
function convert(ts) {
  const sunTime = new Date(ts * 1000);
  const h = sunTime.getHours() > 12 ? sunTime.getHours() - 12 : sunTime.getHours();
  const m = sunTime.getMinutes().toString().padStart(2, "0");

  return `${h}:${m}`;
}
