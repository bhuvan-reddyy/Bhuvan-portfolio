export default function Education() {
  return (
    <section className="section section-tinted" id="education">
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">Academic Background</p>
          <h2>Education</h2>
        </header>
        <ol className="timeline education-grid">
          <li className="card timeline-card reveal">
            <img
              className="institution-logo"
              src="assets/img/hult-logo.webp"
              alt=""
              width="218"
              height="120"
              loading="lazy"
            />
            <p className="date">
              <time dateTime="2024-08">August 2024</time> –{" "}
              <time dateTime="2025-08">August 2025</time>
            </p>
            <h3>Master of Science in Business Analytics</h3>
            <p className="role">Hult International Business School</p>
            <p>Boston, Massachusetts, United States</p>
            <p>
              Focus areas include statistical analysis, business intelligence,
              data management and visualization.
            </p>
          </li>
          <li className="card timeline-card reveal">
            <img
              className="institution-logo institution-logo-light"
              src="assets/img/presidency-logo.webp"
              alt=""
              width="400"
              height="70"
              loading="lazy"
            />
            <p className="date">
              <time dateTime="2018-08">August 2018</time> –{" "}
              <time dateTime="2022-06">June 2022</time>
            </p>
            <h3>Bachelor of Information Science Engineering</h3>
            <p className="role">Presidency University</p>
            <p>Bengaluru, Karnataka, India</p>
            <p>
              Focus areas include software engineering, programming, databases
              and data structures.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
