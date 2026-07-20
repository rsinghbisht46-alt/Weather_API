import "./SearchBox.css";

import { useState } from "react";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";

function SearchBox({ updateWeather, darkMode }) {

    const [city, setCity] = useState("");

    const handleChange = (event) => {
        setCity(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (city.trim() === "") {
            alert("Please enter a city name.");
            return;
        }

        updateWeather(city);

        setCity("");
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            handleSubmit(event);
        }
    };

    return (
        <div className="search-box">

            <TextField
                id="City"
                label="Enter City"
                variant="outlined"
                fullWidth
                value={city}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                sx={{
                    "& .MuiOutlinedInput-root": {
                        color: darkMode ? "#fff" : "#000",

                        "& fieldset": {
                            borderColor: darkMode ? "#fff" : "#1976d2",
                        },

                        "&:hover fieldset": {
                            borderColor: darkMode ? "#90caf9" : "#1976d2",
                        },

                        "&.Mui-focused fieldset": {
                            borderColor: darkMode ? "#90caf9" : "#1976d2",
                        },
                    },

                    "& .MuiInputLabel-root": {
                        color: darkMode ? "#fff" : "#1976d2",
                    },

                    "& .MuiInputLabel-root.Mui-focused": {
                        color: darkMode ? "#90caf9" : "#1976d2",
                    },
                }}
            />

            <Button
                variant="contained"
                startIcon={<SearchIcon />}
                onClick={handleSubmit}
            >
                Search
            </Button>

        </div>
    );
}

export default SearchBox;