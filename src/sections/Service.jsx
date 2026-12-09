export default function Service() {
  return (
    <section className="section" id="service">
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">Capabilities</p>
          <h2>Engineering Expertise</h2>
        </header>
        <div className="expertise-grid">
          <article className="card expertise-card reveal">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#code"></use>
              </svg>
            </span>
            <h3>Full Stack Application Development</h3>
            <p>
              Build responsive interfaces and connect them to application
              services and relational data.
            </p>
            <ul className="tags">
              <li>React</li>
              <li>TypeScript</li>
              <li>FastAPI</li>
            </ul>
          </article>
          <article className="card expertise-card reveal">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#layers"></use>
              </svg>
            </span>
            <h3>Backend &amp; API Engineering</h3>
            <p>
              Design REST services with typed validation, business rules and
              clear error handling.
            </p>
            <ul className="tags">
              <li>Python</li>
              <li>FastAPI</li>
              <li>Pydantic</li>
            </ul>
          </article>
          <article className="card expertise-card reveal">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#cloud"></use>
              </svg>
            </span>
            <h3>Cloud Application Development</h3>
            <p>
              Support application identity, environment configuration and cloud
              releases.
            </p>
            <ul className="tags">
              <li>Azure</li>
              <li>App Service</li>
              <li>Entra ID</li>
            </ul>
          </article>
          <article className="card expertise-card reveal">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#ai"></use>
              </svg>
            </span>
            <h3>AI-Powered Application Integration</h3>
            <p>
              Integrate conversational experiences and information retrieval
              into enterprise workflows.
            </p>
            <ul className="tags">
              <li>Azure AI Foundry</li>
              <li>React</li>
              <li>FastAPI</li>
            </ul>
          </article>
          <article className="card expertise-card reveal">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#data"></use>
              </svg>
            </span>
            <h3>Data Engineering &amp; Automation</h3>
            <p>
              Build repeatable pipelines that turn external data into validated
              inputs for downstream systems.
            </p>
            <ul className="tags">
              <li>Informatica</li>
              <li>Python</li>
              <li>SQL</li>
            </ul>
          </article>
          <article className="card expertise-card reveal">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#flow"></use>
              </svg>
            </span>
            <h3>Enterprise Application Modernization</h3>
            <p>
              Translate legacy business workflows into maintainable application
              components and services.
            </p>
            <ul className="tags">
              <li>Power Apps</li>
              <li>React</li>
              <li>REST APIs</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
