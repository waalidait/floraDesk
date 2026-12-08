import { cities } from "../DATA/arraycity.js";

let select = document.querySelector("#city")

function affichercity() {
    cities.forEach(element => {

        let option = document.createElement("option")
        option.value = element.city
        option.textContent = element.city

        select.appendChild(option)
    })
}
affichercity()

function lang() {
    let city = cities.find(element => element.city == select.value)

    let lant = city.lat
    let long = city.long
    console.log(long, lant)

    getweather(long, lant)
}

select.addEventListener("change", lang)

async function getweather(latitude, longitude) {
    try {
        const params = {
            params: {
                latitude,
                longitude,
                current: [
                    "temperature_2m",
                    "relative_humidity_2m",
                    "wind_speed_10m",
                    "apparent_temperature",
                    "is_day",
                    "precipitation"
                ].join(","),
                timezone: "auto",
                temperature_unit: "celsius",
                wind_speed_unit: "kmh"
            }
        }
        const response = await axios.get("https://api.open-meteo.com/v1/forecast", params)

        let data = response.data.current
        console.log(data);
        document.querySelector("#temperature").textContent = data.temperature_2m
        document.querySelector("#humidity").textContent = data.relative_humidity_2m
        document.querySelector("#wind").textContent = data.wind_speed_10m
        document.querySelector("#apparent").textContent = data.apparent_temperature
    } catch (error) {
        console.log(error)

        document.querySelector("#meteo").textContent =  error.message
    }

}