const weatherForm = document.querySelector(".weatherForm");
const CityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();

    const city = CityInput.value.trim();

    if (city) {
        try {
            const weatherData = await getweatherData(city);
            displayweatherInfo(weatherData);
        }
        catch (error) {
            console.error(error);
            displayError(error.message);
        }
    }
    else {
        displayError("Please enter a city");
    }
});


async function getweatherData(city) {

    // Your backend instead of OpenWeather directly
    const apiurl = `https://weather-app-ctcf.onrender.com/weather?city=${encodeURIComponent(city)}`;

    const response = await fetch(apiurl);

    if (!response.ok) {
        throw new Error("Could not fetch weather data");
    }

    return await response.json();
}


function displayweatherInfo(data) {

    const {
        name: city,
        main: { temp, humidity },
        weather: [{ description, id }]
    } = data;

    card.textContent = "";
    card.style.display = "flex";


    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");


    cityDisplay.textContent = city;

    // Backend already gives temperature in Celsius
    tempDisplay.textContent = `${temp.toFixed(1)}°C`;

    humidityDisplay.textContent = `Humidity: ${humidity}%`;

    descDisplay.textContent = description;

    weatherEmoji.textContent = getweatherEmoji(id);


    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");


    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);
}


function getweatherEmoji(weatherId) {

    if (weatherId >= 200 && weatherId < 300) {
        return "⛈️";
    }

    if (weatherId >= 300 && weatherId < 400) {
        return "🌧️";
    }

    if (weatherId >= 500 && weatherId < 600) {
        return "🌧️";
    }

    if (weatherId >= 600 && weatherId < 700) {
        return "❄️";
    }

    if (weatherId >= 700 && weatherId < 800) {
        return "🌫️";
    }

    if (weatherId === 800) {
        return "☀️";
    }

    if (weatherId >= 801 && weatherId < 810) {
        return "☁️";
    }

    return "🌤️";
}


function displayError(message) {

    const errorDisplay = document.createElement("p");

    errorDisplay.textContent = message;

    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";

    card.appendChild(errorDisplay);
}
