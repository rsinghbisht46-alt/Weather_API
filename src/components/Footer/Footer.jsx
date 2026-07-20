function Footer({ darkMode }) {
    return (
        <footer
            style={{
                textAlign: "center",
                padding: "20px",
                marginTop: "30px",
                color: darkMode ? "#ffffff" : "#666666",
                transition: "0.3s",
            }}
        >
            Made with ❤️ by Rohit Singh Bisht
        </footer>
    );
}

export default Footer;