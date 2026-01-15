//const apiKey = "7ae84e0796f6d3325e889c7add9365c4";
const apiKey = "7ae84e0796f6d3325e889c7add9365c4";

/* DOM ELEMENTS (🔥 FIX) */
const cityInput   = document.getElementById("city");
const cityNameEl  = document.getElementById("cityName");
const tempEl      = document.getElementById("temp");
const descEl      = document.getElementById("desc");
const windEl      = document.getElementById("wind");
const humidityEl  = document.getElementById("humidity");
const cloudsEl    = document.getElementById("clouds");
const iconEl      = document.getElementById("icon");
const dateEl      = document.getElementById("date");

const hourlyEl    = document.getElementById("hourly");
const weeklyEl    = document.getElementById("weekly");
const cityGridEl  = document.getElementById("cityGrid");
const historyEl   = document.getElementById("historyList");

/* Popular Cities */
const popularCities = [
  { name: "Pune", weather: "cloudy" },
  { name: "Mumbai", weather: "rainy" },
  { name: "Delhi", weather: "sunny" },
  { name: "Bangalore", weather: "cloudy" },
  { name: "Chennai", weather: "sunny" },
  { name: "Kolkata", weather: "rainy" },
  { name: "London", weather: "cloudy" },
  { name: "New York", weather: "sunny" },
  { name: "Tokyo", weather: "rainy" },
  { name: "Dubai", weather: "sunny" }
];

function weatherIcon(desc){
  desc = desc.toLowerCase();
  if(desc.includes("cloud")) return "https://cdn-icons-png.flaticon.com/512/414/414825.png";
  if(desc.includes("rain")) return "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";
  if(desc.includes("mist")) return "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
  return "https://cdn-icons-png.flaticon.com/512/869/869869.png";
}

function cityWeatherIcon(type){
  if(type==="rainy") return "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";
  if(type==="cloudy") return "https://cdn-icons-png.flaticon.com/512/414/414825.png";
  return "https://cdn-icons-png.flaticon.com/512/869/869869.png";
}

/* 🔍 SEARCH WORKING */
function getWeather(cityParam){
  const city = cityParam || cityInput.value.trim();
  if(!city) return;

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if(data.cod !== 200) return alert("City not found");

      cityNameEl.textContent = data.name;
      tempEl.textContent = Math.round(data.main.temp) + "°";
      descEl.textContent = data.weather[0].description;
      windEl.textContent = data.wind.speed + " km/h";
      humidityEl.textContent = data.main.humidity + "%";
      cloudsEl.textContent = data.clouds.all + "%";
      iconEl.src = weatherIcon(data.weather[0].description);
      dateEl.textContent = new Date().toDateString();

      loadHourly();
      loadWeekly();
      addHistory(data.name);
    });
}

/* Hourly */
function loadHourly(){
  hourlyEl.innerHTML="";
  for(let i=1;i<=8;i++){
    hourlyEl.innerHTML += `
      <div class="card">
        <p>${9+i}:00</p>
        <img src="https://cdn-icons-png.flaticon.com/512/869/869869.png">
        <p>${22+i}°</p>
      </div>`;
  }
}

/* Weekly */
function loadWeekly(){
  weeklyEl.innerHTML="";
  const days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  days.forEach(d=>{
    weeklyEl.innerHTML += `
      <div class="card">
        <p>${d}</p>
        <img src="https://cdn-icons-png.flaticon.com/512/414/414825.png">
        <p>${22+Math.floor(Math.random()*6)}°</p>
      </div>`;
  });
}

/* Popular Cities */
function loadPopular(){
  cityGridEl.innerHTML="";
  popularCities.forEach(c=>{
    cityGridEl.innerHTML += `
      <div class="city-card" onclick="getWeather('${c.name}')">
        <h3>${c.name}</h3>
        <img src="${cityWeatherIcon(c.weather)}">
        <p style="opacity:.8">${c.weather.toUpperCase()}</p>
      </div>`;
  });
}

/* History */
function addHistory(city){
  if([...historyEl.children].some(li => li.textContent === city)) return;
  const li = document.createElement("li");
  li.textContent = city;
  li.onclick = () => getWeather(city);
  historyEl.prepend(li);
}

/* INIT */
loadPopular();
getWeather("Pune");