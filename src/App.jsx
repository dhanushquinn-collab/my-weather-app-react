import { useState } from 'react'
import './App.css'

const API_KEY = '4c1efd03468a5b281506eaaa17e24c1d'

function App() {

  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function getWeather() {
    if (city === '') return

    setLoading(true)
    setError('')
    setWeather(null)

    const url = 'https://api.openweathermap.org/data/2.5/weather?q='
      + city
      + '&appid=' + API_KEY
      + '&units=metric'

    fetch(url)
      .then(function(response) {
        return response.json()
      })
      .then(function(data) {
        setLoading(false)
        if (data.cod === '404') {
          setError('City not found. Try again!')
          return
        }
        setWeather(data)
      })
  }

  return (
    <div className="container">
      <h1>🌤️ Weather App</h1>

      <div className="search-row">
        <input
          type="text"
          placeholder="Enter a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && getWeather()}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="desc">{weather.weather[0].description}</p>
          <div className="details">
            <div className="detail">
              <span>Feels like</span>
              <strong>{Math.round(weather.main.feels_like)}°C</strong>
            </div>
            <div className="detail">
              <span>Humidity</span>
              <strong>{weather.main.humidity}%</strong>
            </div>
            <div className="detail">
              <span>Wind</span>
              <strong>{weather.wind.speed} m/s</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App