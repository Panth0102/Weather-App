# 🌤️ Weather By Panth

A clean, responsive weather app that shows real-time weather data with dynamic backgrounds that change based on the current weather condition and time of day.

🔗 **Live Site:** [panth0102.github.io/Weather-App](https://panth0102.github.io/Weather-App/)

---

## Features

- **Real-time weather data** powered by [WeatherAPI](https://www.weatherapi.com/)
- **Dynamic backgrounds** — backgrounds change automatically based on the weather condition (sunny, rainy, snowy, stormy, foggy, etc.) and whether it is day or night
- **Weather details panel** showing cloudiness, humidity, and wind speed
- **Search any city** using the search bar or press Enter to look up
- **Quick-select cities** — one-click access to Ahmedabad, Gandhinagar, Surat, and Vadodara
- **Weather icons** mapped to each condition type
- **Graceful error handling** with fallback gradient backgrounds if an image fails to load

---

## Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Markup     | HTML5                   |
| Styling    | CSS3 (`style.css`, `all.css`) |
| Logic      | Vanilla JavaScript      |
| Weather API | WeatherAPI (REST)      |
| Backgrounds | Unsplash (dynamic URLs) |

---

## Project Structure

```
Weather App/
├── index.html      # App layout and structure
├── style.css       # Main styles and weather animations
├── all.css         # Font Awesome and utility styles
├── script.js       # API calls, background logic, event handlers
└── webfonts/       # Local font assets
```

---

## How It Works

1. On load, the app fetches weather data for **Gandhinagar** as the default city.
2. The API response updates the temperature, condition, humidity, wind speed, and cloudiness.
3. Based on the condition text (e.g. `"Partly cloudy"`, `"Heavy rain"`) and the `is_day` flag, a matching Unsplash background image is selected and preloaded.
4. If the image fails to load, a CSS gradient fallback is applied instead.
5. A corresponding CSS class (`sunny`, `rainy`, `snowy`, etc.) is added to the container to trigger any condition-specific animations.

---

## Screenshots

> _The background and weather icon update live when you switch cities or search._

| Sunny Day | Rainy Night |
|-----------|-------------|
| ☀️ Clear blue sky background | 🌧️ Dark rainy scene background |

---

## Getting Started Locally

No build tools or dependencies required.

```bash
git clone https://github.com/Panth0102/Weather-App.git
cd Weather-App
# Open index.html in your browser
open index.html
```

> The app calls WeatherAPI directly from the browser. The API key is already embedded in `script.js` for demo use.

---

## Author

Made by **Panth** — [github.com/Panth0102](https://github.com/Panth0102)
