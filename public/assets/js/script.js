const apiKey = "cf464fab3e794917b5e25127261606";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityButtons = document.querySelectorAll(".city-btn");
const weatherResult = document.getElementById("weatherResult");
const errorMessage = document.getElementById("errorMessage");
const welcome = document.getElementById("welcome");

searchBtn.addEventListener("click", function () {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeather(cityInput.value);
    }
});

cityButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const city = button.dataset.city;

        cityInput.value = city;
        getWeather(city);
    });
});

function getWeather(city) {
    city = city.trim();

    if (city === "") {
        errorMessage.textContent = "Please enter a city.";
        weatherResult.classList.remove("show");
        welcome.style.display = "block";
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.error) {
                errorMessage.textContent = "City not found.";
                weatherResult.classList.remove("show");
                welcome.style.display = "block";
                return;
            }
            errorMessage.textContent = "";

document.getElementById("cityName").textContent = data.location.name;
document.getElementById("temperature").textContent = data.current.temp_c + "°C";
document.getElementById("feelsLike").textContent = data.current.feelslike_c + "°C";

const updated = new Date(data.current.last_updated);
document.getElementById("date").textContent =
    updated.toLocaleDateString("en-CA", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
});

document.getElementById("condition").textContent = data.current.condition.text;
document.getElementById("weatherIcon").src = "https:" + data.current.condition.icon;
document.getElementById("humidity").textContent = data.current.humidity + "%";
document.getElementById("wind").textContent = data.current.wind_kph + " km/h";

welcome.style.display = "none";
    weatherResult.classList.add("show");
    })
    .catch(function (error) {
        errorMessage.textContent = "Unable to get weather data.";
        weatherResult.classList.remove("show");
        welcome.style.display = "block";
        console.log(error);
    });
}