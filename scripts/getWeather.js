// IMPORT THE MODULES
import {displayPark} from "../modules/weather.mjs";
import {getCurrentWeather} from "../modules/weather.mjs";

// BUTTONS
document.querySelector("#arches").addEventListener("click", () => {
  displayPark("Arches", "arches.webp");
  getCurrentWeather(38.7331, -109.5925); // Arches National Park coordinates
});

document.querySelector("#bryce").addEventListener("click", () => {
  displayPark("Bryce Canyon", "bryce.webp");
  getCurrentWeather(37.64, -112.17);
});

document.querySelector("#zion").addEventListener("click", () => {
  displayPark("Zion", "zion.webp");
  getCurrentWeather(37.20019, -112.987139);
});

document.querySelector("#canyonlands").addEventListener("click", () => {
  displayPark("Canyonlands", "canyonlands.webp");
  getCurrentWeather(38.3269, -109.8783);
});

// DISPLAY ON PAGE LOAD
displayPark("Arches", "arches.webp");
getCurrentWeather(38.7331, -109.5925);
