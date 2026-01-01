# Egyptian Cities Weather App

A simple and beautiful weather application displaying temperature forecasts for Egyptian cities.

## Features

- 🌡️ Displays high and low temperatures for 30+ Egyptian cities
- 🔍 Real-time search functionality (supports both Arabic and English)
- 📱 Responsive design that works on all devices
- 🎨 Modern, gradient-based UI with smooth animations

## Files

- `index.html` - Main HTML structure
- `style.css` - Styling and responsive design
- `app.js` - Application logic and search functionality
- `weatherData.js` - Weather data for Egyptian cities

## How to Use

Simply open `index.html` in your web browser. No server or build process required!

## Updating Weather Data

To update the temperature values:

1. Open `weatherData.js`
2. Update the `high` and `low` values for each city
3. You can also add new cities by adding objects to the `weatherData` array:

```javascript
{ city: "المدينة", cityEn: "City Name", high: 30, low: 20 }
```

## Data Source

Temperature data is based on the Egyptian Meteorological Authority (EMA) forecasts.

Update the values in `weatherData.js` according to the latest data from:
http://ema.gov.eg/wp/images/pdf/db.png

## Browser Compatibility

Works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## License

Free to use and modify.
