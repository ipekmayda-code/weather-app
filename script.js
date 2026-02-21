async function getWeather(){

let city = document.getElementById("cityInput").value;

let apiKey = "0fc468e4dd56909434a221d592aae9cb";

// CURRENT WEATHER
let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=t`;

let response = await fetch(url);
let data = await response.json();

// WEATHER CARD
document.getElementById("weatherResult").innerHTML = `
<h2>${data.name}</h2>

<img src= "https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

<div class="temp">${Math.round(data.main.temp)}°C</div>

<p>${data.weather[0].description}</p>

<p>💧 Nem: ${data.main.humidity}%</p>
<p>🌬️ Rüzgar: ${data.wind.speed} m/s</p>
`;


// 5 DAY FORECAST
let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=tr`;

let forecastResponse = await fetch(forecastUrl);
let forecastData = await forecastResponse.json();

let forecastHTML = "";

for(let i = 0; i < forecastData.list.length; i += 8){

let item = forecastData.list[i];

let date = new Date(item.dt_txt).toLocaleDateString("tr-TR", {weekday:"short"});

forecastHTML += `
<div class="forecast-card">

<p>${date}</p>

<img src= "https://openweathermap.org/img/wn/${item.weather[0].icon}.png">

<div class="temp">${Math.round(item.main.temp)}°C</div>

</div>
`;
}

document.getElementById("forecast").innerHTML = forecastHTML;
document.getElementById("cityInput").addEventListener("keydown", function(e) {
    if(e.key === "Enter") {
        getWeather();
    }      
});
}