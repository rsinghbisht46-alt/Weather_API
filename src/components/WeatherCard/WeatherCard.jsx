import "./WeatherCard.css";

import clearImg from "../../assets/images/clear.jpg";
import cloudsImg from "../../assets/images/clouds.jpg";
import rainImg from "../../assets/images/rain.jpg";
import snowImg from "../../assets/images/snow.jpg";
import defaultImg from "../../assets/images/default.jpg";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

function WeatherCard({ info, darkMode }) {

    if (!info) {
        return null;
    }

    const iconUrl = `https://openweathermap.org/img/wn/${info.weather[0].icon}@2x.png`;

    const weatherType = info.weather[0].main;

    const today = new Date();

    const currentDate = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    const currentTime = today.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
    });

    let bgImage = defaultImg;

    if (weatherType === "Clear") {
        bgImage = clearImg;
    }
    else if (weatherType === "Clouds") {
        bgImage = cloudsImg;
    }
    else if (
        weatherType === "Rain" ||
        weatherType === "Drizzle" ||
        weatherType === "Thunderstorm"
    ) {
        bgImage = rainImg;
    }
    else if (weatherType === "Snow") {
        bgImage = snowImg;
    }
    else {
        bgImage = defaultImg;
    }

    return (
        <div className="weather-card">

            <Card
                sx={{
                    maxWidth: 400,
                    width: "100%",
                    borderRadius: 5,
                    boxShadow: 6,
                    padding: 2,

                    backgroundImage: `url(${bgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",

                    color: darkMode ? "#ffffff" : "#000000",
                    overflow: "hidden",

                    transition: "all 0.3s ease",

                    "&:hover": {
                        transform: "scale(1.03)",
                        boxShadow: 12,
                    },
                }}
            >

                <CardContent
                    sx={{
                        backgroundColor: darkMode
                            ? "rgba(0, 0, 0, 0.55)"
                            : "rgba(255, 255, 255, 0.45)",

                        borderRadius: 3,
                    }}
                >

                    <img
                        className="weather-icon"
                        src={iconUrl}
                        alt="Weather Icon"
                    />

                    <Typography
                        variant="h5"
                        gutterBottom
                        sx={{
                            textAlign: "center",
                            fontWeight: "bold",
                        }}
                    >
                        {info.name}
                    </Typography>

                    <Typography
                        variant="body2"
                        sx={{ textAlign: "center" }}
                    >
                        📅 {currentDate}
                    </Typography>

                    <Typography
                        variant="body2"
                        gutterBottom
                        sx={{ textAlign: "center" }}
                    >
                        🕒 {currentTime}
                    </Typography>

                    <Typography
                        variant="body2"
                        gutterBottom
                        sx={{ textAlign: "center" }}
                    >
                        Country: {info.sys.country}
                    </Typography>

                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            textAlign: "center",
                            fontWeight: "bold",
                        }}
                    >
                        {Math.round(info.main.temp)}°C
                    </Typography>

                    <Typography
                        variant="body1"
                        gutterBottom
                        sx={{
                            textAlign: "center",
                            textTransform: "capitalize",
                        }}
                    >
                        {info.weather[0].description}
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{ textAlign: "center" }}
                    >
                        💧 Humidity : {info.main.humidity}%
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{ textAlign: "center" }}
                    >
                        💨 Wind Speed : {info.wind.speed.toFixed(1)} m/s
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{ textAlign: "center" }}
                    >
                        🌡️ Feels Like : {Math.round(info.main.feels_like)}°C
                    </Typography>

                </CardContent>

            </Card>

        </div>
    );
}

export default WeatherCard;