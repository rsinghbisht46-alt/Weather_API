import "./App.css";

import { useState, useEffect } from "react";
import Button from "@mui/material/Button";

import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import SearchBox from "./components/SearchBox/SearchBox";
import WeatherCard from "./components/WeatherCard/WeatherCard";

import { getWeather } from "./services/weatherApi";

function App() {

    const [weatherInfo, setWeatherInfo] = useState(null);
    const [currentCity, setCurrentCity] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [darkMode, setDarkMode] = useState(false);

    const searchCity = async (city) => {

        setLoading(true);

        const data = await getWeather(city);

        if (data.cod != 200) {
            setError("City not found. Please enter a valid city.");
            setWeatherInfo(null);
            setLoading(false);
            return;
        }

        setError("");
        setWeatherInfo(data);
        setCurrentCity(city);

        localStorage.setItem("lastCity", city);

        setLoading(false);
    };

    const refreshWeather = () => {
        if (currentCity) {
            searchCity(currentCity);
        }
    };

    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };

    useEffect(() => {

        const lastCity = localStorage.getItem("lastCity");

        if (lastCity) {
            searchCity(lastCity);
        } else {
            searchCity("Delhi");
        }

    }, []);

    return (

        <div
            style={{
                minHeight: "100vh",
                backgroundColor: darkMode ? "#121212" : "#f5f5f5",
                color: darkMode ? "#ffffff" : "#000000",
                transition: "all 0.3s ease",
            }}
        >

            <Header darkMode={darkMode} />

            <SearchBox updateWeather={searchCity} darkMode={darkMode}/>

            <Button
                variant="outlined"
                onClick={refreshWeather}
                sx={{
                    display: "block",
                    margin: "20px auto",
                }}
            >
                🔄 Refresh Weather
            </Button>

            <Button
                variant="contained"
                onClick={toggleTheme}
                sx={{
                    display: "block",
                    margin: "10px auto",
                }}
            >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </Button>

            {loading && (
                <h2 style={{ textAlign: "center" }}>
                    Loading...
                </h2>
            )}

            {error && (
                <h2
                    style={{
                        color: "red",
                        textAlign: "center",
                    }}
                >
                    ❌ {error}
                </h2>
            )}

            {!loading && !error && (
                <WeatherCard info={weatherInfo} darkMode={darkMode} />
            )}

            <Footer darkMode={darkMode} />

        </div>

    );
}

export default App;