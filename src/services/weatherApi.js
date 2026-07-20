const API_KEY = "a3dad9ce8d179ea20b17fb48adbd2f6f";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";


export const getWeather = async (city) => {

    const response = await fetch(
        `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    return data;
};