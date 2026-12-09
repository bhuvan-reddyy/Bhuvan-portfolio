import { useState } from "react";
import snapshot from "./weather-snapshot.json";
import "./weather-snapshot.css";

const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const formatDate = (date) => dateLabel.format(new Date(date));
const sourceUrl =
  "https://archive-api.open-meteo.com/v1/archive?latitude=42.36,30.27&longitude=-71.06,-97.74&start_date=2025-07-01&end_date=2025-07-07&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&models=era5&temperature_unit=fahrenheit&precipitation_unit=inch&timezone=auto";

export default function WeatherSnapshot() {
  const [city, setCity] = useState("Boston");
  const days = snapshot[city];
  const warmest = days.reduce((best, day) =>
    day.high > best.high ? day : best,
  );
  return (
    <section
      className="weather-snapshot"
      aria-labelledby="weather-snapshot-title"
    >
      <h4 id="weather-snapshot-title">Which day was hottest?</h4>
      <p>Pick a city to explore July 1–7, 2025.</p>
      <label>
        City
        <select value={city} onChange={(event) => setCity(event.target.value)}>
          {Object.keys(snapshot).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <p className="weather-answer" aria-live="polite">
        {city} reached <strong>{warmest.high}°F</strong> on{" "}
        {formatDate(warmest.date)}, its highest temperature that week.
      </p>
      <details>
        <summary>See all seven days</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">High °F</th>
              <th scope="col">Low °F</th>
              <th scope="col">Precip. (in)</th>
            </tr>
          </thead>
          <tbody>
            {days.map(({ date, high, low, precipitation }) => (
              <tr key={date}>
                <th scope="row">{formatDate(date)}</th>
                <td>{high}</td>
                <td>{low}</td>
                <td>{precipitation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="weather-credit">
        <a href={sourceUrl}>Open-Meteo source data</a> · ERA5 historical
        estimates
      </p>
    </section>
  );
}
