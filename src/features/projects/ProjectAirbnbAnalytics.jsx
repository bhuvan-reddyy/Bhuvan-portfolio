export default function ProjectAirbnbAnalytics() {
  return (
    <article
      className="card project-card reveal"
      id="airbnb-analytics"
      data-categories="data analytics"
    >
      <figure className="case-cover visual-reveal" data-visual="airbnb">
        <a
          className="visual-trigger"
          href="assets/img/airbnb-showcase.svg"
          data-lightbox="Airbnb analytics dashboard"
          aria-label="Enlarge Airbnb analytics dashboard"
          data-cursor="VIEW"
        >
          <img
            src="assets/img/airbnb-showcase.svg"
            alt="Conceptual rental listing profiles, pricing trends, and dashboard filters"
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
          Conceptual rental listing profiles, pricing trends, and dashboard
          filters
        </figcaption>
      </figure>
      <div className="project-content">
        <p className="eyebrow">Analytics · Data Engineering</p>
        <h3>Airbnb Data Analytics</h3>
        <p>
          Python pipelines and interactive dashboards for rental pricing and
          market trends.
        </p>
        <ul className="tags">
          <li>Python</li>
          <li>Google Sheets</li>
          <li>Jupyter Notebook</li>
          <li>Looker Studio</li>
        </ul>
        <details>
          <summary>Project details</summary>
          <div className="detail-body">
            <p>
              Collected and processed listing data into Google Sheets to explore
              pricing and customer preferences in Looker Studio. Built and
              hosted an Airbnb API on RapidAPI.
            </p>
          </div>
        </details>
        <details>
          <summary>Data flow &amp; trade-offs</summary>
          <div className="detail-body">
            Listing source → Python transforms → Google Sheets → Looker Studio.
            Keeping transforms upstream simplifies repeatable dashboard updates.
          </div>
        </details>
        <div className="project-links">
          <a
            className="text-link"
            href="https://github.com/Nitish36/airbnb-etl"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repository
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <use href="assets/img/icons.svg#arrow"></use>
            </svg>
          </a>
          <a
            className="text-link"
            href="https://lookerstudio.google.com/u/0/reporting/053eaab1-bbde-4de0-81c2-bc9a461ca4ad"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dashboard
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <use href="assets/img/icons.svg#arrow"></use>
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
