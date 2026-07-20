import "./Header.css";

function Header({ darkMode }) {
    return (
        <header
            className="header"
            style={{
                color: darkMode ? "#ffffff" : "#1976d2",
                transition: "0.3s",
            }}
        >
            <h1 className="header-title">
                Weather Forecast
            </h1>

            <p
                className="header-subtitle"
                style={{
                    color: darkMode ? "#cccccc" : "#555555",
                }}
            >
                Check Weather Anywhere in the World
            </p>
        </header>
    );
}

export default Header;