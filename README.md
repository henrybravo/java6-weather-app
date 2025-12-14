# Weather App - Java 6

A simple weather web application built with Java 6, Servlet API 2.5, and JSP 2.1.
Runs on Tomcat 7 in a Docker container.

## Features

- Enter a city name to get current weather
- Uses Open-Meteo API (free, no API key required)
- Displays temperature, weather icon, and wind speed
- Based on your original weather.js script

## Project Structure

```
weather-app-java6/
├── Dockerfile
├── pom.xml
├── README.md
└── src/main/
    ├── java/weather/
    │   └── WeatherServlet.java
    └── webapp/
        ├── index.jsp
        ├── js/
        │   └── weather.js
        └── WEB-INF/
            └── web.xml
```

## Build & Run

### Option 1: Docker (Recommended)

```bash
# Build the image
docker build -t weather-java6 .

# Run the container
docker run -p 8080:8080 weather-java6

# Access the app
open http://localhost:8080
```

### Option 2: Manual Maven Build

```bash
# Build WAR file
mvn clean package

# Deploy target/weather.war to your Tomcat 7 server
cp target/weather.war $CATALINA_HOME/webapps/
```

## Technical Details

- **Java Version**: 1.6 (bytecode target)
- **Servlet API**: 2.5
- **JSP API**: 2.1
- **Container**: Tomcat 7.0.109
- **Weather API**: Open-Meteo (geocoding + forecast)

## How It Works

1. User enters a city name in the form
2. JavaScript calls Open-Meteo's geocoding API to get coordinates
3. JavaScript fetches weather data from Open-Meteo forecast API
4. Results are displayed with Font Awesome weather icons

The servlet is minimal - the heavy lifting is done client-side in weather.js
to keep the Java code simple and Java 6 compatible.
