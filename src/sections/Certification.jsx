export default function Certification() {
  return (
    <section className="section" id="certification">
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">Professional Development</p>
          <h2>Achievements &amp; Certifications</h2>
        </header>
        <div className="achievement-grid">
          <article className="card achievement reveal">
            <div className="achievement-art opensrc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#github"></use>
              </svg>
            </div>
            <div>
              <h3>Hacktoberfest Contributions</h3>
              <p>
                Completed four qualifying GitHub pull requests and earned
                digital badges.
              </p>
            </div>
          </article>
          <article className="card achievement reveal">
            <div className="achievement-art api-art" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#code"></use>
              </svg>
            </div>
            <div>
              <h3>Published FastAPI Services</h3>
              <p>Built and published four APIs on RapidAPI using FastAPI.</p>
            </div>
          </article>
        </div>
        <ul className="credential-grid">
          <li className="card reveal">
            <a
              href="https://www.udemy.com/certificate/UC-2b30f34b-7208-4afd-b9a1-5ee85f96ad83/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="tile-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#ai"></use>
                </svg>
              </span>
              <span>
                <strong>Power BI Mastery</strong>
                <small>Udemy</small>
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#arrow"></use>
              </svg>
            </a>
          </li>
          <li className="card reveal">
            <a
              href="https://www.credly.com/badges/a982a8a4-92f7-45ff-991f-b2ffd7f38203/public_url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="tile-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#ai"></use>
                </svg>
              </span>
              <span>
                <strong>Analyze and Visualize Looker Data</strong>
                <small>Credly</small>
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#arrow"></use>
              </svg>
            </a>
          </li>
          <li className="card reveal">
            <a
              href="https://api.badgr.io/public/assertions/ICz0dlWOQhWonkJ32sr8RQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="tile-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#ai"></use>
                </svg>
              </span>
              <span>
                <strong>Postman API Fundamentals</strong>
                <small>Badgr</small>
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#arrow"></use>
              </svg>
            </a>
          </li>
          <li className="card reveal">
            <a
              href="https://drive.google.com/file/d/1l5aPNrLRrULfYxfQ_CJUSBzF1l3Bw0Dk/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="tile-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#ai"></use>
                </svg>
              </span>
              <span>
                <strong>Git and GitHub</strong>
                <small>Credential document</small>
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#arrow"></use>
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
