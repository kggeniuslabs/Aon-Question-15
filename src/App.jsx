import { useState } from "react";
import "./App.css";

const DEFAULT_AVATAR =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqZ6dgwB26Ermd9UCkkVIQV6ukAwQplCCZTw&s";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [weather, setWeather] = useState({
    city: "Coimbatore",
    temp: "29",
    condition: "Sunny",
    humidity: "62",
    wind: "14",
    feelsLike: "31",
  });

  const [form, setForm] = useState({
    city: "",
    temp: "",
    condition: "",
    humidity: "",
    wind: "",
    feelsLike: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { city, temp, condition, humidity, wind, feelsLike } = form;

    if (!city || !temp || !condition || !humidity || !wind || !feelsLike) {
      alert("All fields are required!");
      return;
    }

    if (
      [temp, humidity, wind, feelsLike].some((value) => Number.isNaN(Number(value)))
    ) {
      alert("Temperature, humidity, wind and feels-like must be numeric!");
      return;
    }

    setWeather(form);
    setShowModal(false);
    setForm({
      city: "",
      temp: "",
      condition: "",
      humidity: "",
      wind: "",
      feelsLike: "",
    });
  };

  return (
    <div className="container">
      <div className="weather-layout">
        <div className="page-heading">
          <h1>Weather Snapshot</h1>
          <p>Track live conditions in one clean, easy-to-read card.</p>
        </div>

        <div className="card">
          <div className="card-head">
            <img src={DEFAULT_AVATAR} alt="weather avatar" className="weather-img" />
            <div>
              <p className="eyebrow">Today</p>
              <h2>{weather.city}</h2>
            </div>
          </div>

          <p className="temp">{weather.temp} °C</p>
          <p className="condition">{weather.condition}</p>

          <div className="stats-grid">
            <div className="stat-item">
              <span>Humidity</span>
              <strong>{weather.humidity}%</strong>
            </div>
            <div className="stat-item">
              <span>Wind</span>
              <strong>{weather.wind} km/h</strong>
            </div>
            <div className="stat-item">
              <span>Feels Like</span>
              <strong>{weather.feelsLike} °C</strong>
            </div>
          </div>

          <button onClick={() => setShowModal(true)} className="btn">
            Add Weather
          </button>
        </div>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-box">
            <h3>Enter Weather Details</h3>

            <input
              name="city"
              placeholder="City Name"
              value={form.city}
              onChange={handleChange}
            />

            <input
              type="number"
              name="temp"
              placeholder="Temperature"
              value={form.temp}
              onChange={handleChange}
            />

            <input
              name="condition"
              placeholder="Condition"
              value={form.condition}
              onChange={handleChange}
            />

            <input
              type="number"
              name="humidity"
              placeholder="Humidity (%)"
              value={form.humidity}
              onChange={handleChange}
            />

            <input
              type="number"
              name="wind"
              placeholder="Wind (km/h)"
              value={form.wind}
              onChange={handleChange}
            />

            <input
              type="number"
              name="feelsLike"
              placeholder="Feels Like (°C)"
              value={form.feelsLike}
              onChange={handleChange}
            />

            <button onClick={handleSubmit} className="btn">
              Submit
            </button>

            <button
              onClick={() => setShowModal(false)}
              className="btn cancel"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}