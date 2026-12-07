let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let city = document.getElementById("city");
let temperature = document.getElementById("temperature");
let condition = document.getElementById("condition");
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");


function searchWeather() {
    let cityName = cityInput.value;
    if (cityName === "") {
    alert("Please enter a city");
    return;
}

    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + cityName)
        .then(response => response.json())
        .then(data => {

            if (!data.results) {
                alert("City not found");
                return;
            }

            let location = data.results[0];

            city.textContent = location.name;

            let latitude = location.latitude;
            let longitude = location.longitude;

            fetch("https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m")
                .then(response => response.json())
                .then(weatherData => {

                    let currentTemperature = weatherData.current.temperature_2m;
                    let weatherCode = weatherData.current.weather_code;
                    let currentHumidity = weatherData.current.relative_humidity_2m;
                    let currentWind = weatherData.current.wind_speed_10m;

                    humidity.textContent = "Humidity: " + currentHumidity + "%";
                    wind.textContent = "Wind: " + currentWind + " km/h";


                    console.log(weatherCode);

                    temperature.textContent = currentTemperature + "°C";

                    if (weatherCode === 0) {
                        condition.textContent = "Clear";
                    } else if (weatherCode === 1 || weatherCode === 2 || weatherCode === 3) {
                        condition.textContent = "Cloudy";
                    } else if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55) {
                        condition.textContent = "Drizzle";
                    } else if (weatherCode === 61 || weatherCode === 63 || weatherCode === 65) {
                        condition.textContent = "Rainy";
                    } else if (weatherCode === 71 || weatherCode === 73 || weatherCode === 75) {
                        condition.textContent = "Snowy";
                    } else if (weatherCode === 95 || weatherCode === 96 || weatherCode === 99) {
                        condition.textContent = "Stormy";
                    } else {
                        condition.textContent = "Unknown";
                }

                });
        });
}

searchBtn.addEventListener("click", searchWeather);
cityInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        searchWeather();
    }
});