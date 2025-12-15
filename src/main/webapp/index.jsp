<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Weather App - Java 6</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .container {
            background: white;
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            max-width: 500px;
            width: 100%;
        }
        h1 {
            margin: 0 0 30px;
            color: #333;
            text-align: center;
        }
        .search-box {
            display: flex;
            gap: 10px;
            margin-bottom: 30px;
        }
        input[type="text"] {
            flex: 1;
            padding: 15px 20px;
            border: 2px solid #ddd;
            border-radius: 10px;
            font-size: 16px;
            transition: border-color 0.3s;
        }
        input[type="text"]:focus {
            outline: none;
            border-color: #667eea;
        }
        button {
            padding: 15px 25px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
        }
        #weather-result {
            text-align: center;
            padding: 20px;
            border-radius: 15px;
            background: #f8f9fa;
            min-height: 150px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        .weather-icon {
            font-size: 64px;
            margin-bottom: 15px;
            color: #667eea;
        }
        .city-name {
            font-size: 24px;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
        }
        .temperature {
            font-size: 48px;
            font-weight: bold;
            color: #667eea;
        }
        .wind {
            font-size: 16px;
            color: #666;
            margin-top: 10px;
        }
        .error {
            color: #e74c3c;
            font-size: 16px;
        }
        .loading {
            color: #667eea;
        }
        #date-time-widget {
            text-align: center;
            color: #666;
            font-size: 14px;
            margin-bottom: 20px;
            padding: 10px;
            background: #f0f0f0;
            border-radius: 8px;
        }
        .java-badge {
            text-align: center;
            margin-top: 20px;
            padding: 10px;
            background: #f0f0f0;
            border-radius: 8px;
            font-size: 12px;
            color: #888;
        }
        .redis-stats {
            margin-top: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            font-size: 11px;
        }
        .redis-stats h3 {
            margin: 0 0 10px 0;
            font-size: 14px;
            color: #667eea;
            text-align: center;
        }
        .redis-stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }
        .redis-stat-item {
            display: flex;
            justify-content: space-between;
            padding: 5px;
            background: white;
            border-radius: 4px;
        }
        .redis-stat-label {
            color: #666;
            font-weight: 500;
        }
        .redis-stat-value {
            color: #333;
            font-weight: bold;
        }
        .redis-loading {
            text-align: center;
            color: #999;
            font-size: 11px;
        }
        .redis-error {
            text-align: center;
            color: #e74c3c;
            font-size: 11px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1><i class="fas fa-cloud-sun"></i>Java6 Weather App</h1>
        
        <div id="date-time-widget"></div>
        
        <div class="search-box">
            <input type="text" id="cityInput" placeholder="Enter city name..." 
                   onkeypress="if(event.key==='Enter')searchWeather()">
            <button onclick="searchWeather()">
                <i class="fas fa-search"></i> Search
            </button>
        </div>
        
        <div id="weather-result">
            <p style="color: #999;">Enter a city name to see the weather</p>
        </div>
        
        <div class="java-badge">
            <i class="fab fa-java"></i> Powered by Java 6 + Tomcat 7
        </div>

        <div class="redis-stats">
            <h3><i class="fas fa-database"></i> Redis Statistics</h3>
            <div id="redis-stats-content" class="redis-loading">
                <i class="fas fa-spinner fa-spin"></i> Loading Redis stats...
            </div>
        </div>
    </div>

    <script src="js/weather.js"></script>
    <script src="js/redis-stats.js"></script>
</body>
</html>
