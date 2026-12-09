import WeatherSnapshot from "../weather/WeatherSnapshot.jsx";

export default function ProjectWeatherEtl() {
  return (
    <article
      className="card project-card reveal"
      id="weather-etl"
      data-categories="data"
    >
      <figure className="case-cover visual-reveal" data-visual="weather">
        <a
          className="visual-trigger"
          href="assets/img/weather-showcase.svg"
          data-lightbox="Weather ETL dashboard"
          aria-label="Enlarge Weather ETL dashboard"
          data-cursor="VIEW"
        >
          <img
            src="assets/img/weather-showcase.svg"
            alt="Conceptual weather extraction, orchestration, storage, and reporting"
            width="960"
            height="560"
            loading="lazy"
            decoding="async"
          />
          <span className="visual-expand" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <use href="assets/img/icons.svg#expand"></use>
            </svg>{" "}
            Enlarge
          </span>
        </a>
        <figcaption>
          Conceptual weather extraction, orchestration, storage, and reporting
        </figcaption>
      </figure>
      <div className="project-content">
        <p className="eyebrow">Data Engineering</p>
        <h3>Live Weather ETL Pipeline</h3>
        <p>
          Orchestrated a weather data pipeline feeding an interactive Power BI
          dashboard.
        </p>
        <WeatherSnapshot />
        <ul className="tags">
          <li>Python</li>
          <li>Prefect</li>
          <li>Selenium</li>
          <li>Beautiful Soup</li>
          <li>MySQL</li>
          <li>Google Sheets</li>
          <li>Power BI</li>
        </ul>
        <details>
          <summary>Project details</summary>
          <div className="detail-body">
            <p>
              Collected weather data from Microsoft News, stored structured
              records in MySQL and connected Google Sheets to Power BI for
              updates and trend analysis.
            </p>
          </div>
        </details>
        <details>
          <summary>Data flow &amp; trade-offs</summary>
          <div className="detail-body">
            Weather source → Prefect job → MySQL and Google Sheets → Power BI.
            Orchestration separates refresh failures from reporting.
          </div>
        </details>
        <div className="project-links">
          <a
            className="text-link"
            href="https://github.com/Nitish36/Live-WeatherData-ETL"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repository
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <use href="assets/img/icons.svg#arrow"></use>
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
