export default function Technology() {
  return (
    <section className="section section-tinted" id="tech-stack">
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">Tools &amp; Technologies</p>
          <h2>Technology</h2>
        </header>
        <div className="ecosystem reveal">
          <div className="ecosystem-orbit" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <strong>
            Engineering
            <br />
            Ecosystem
          </strong>
          <div className="ecosystem-points" aria-hidden="true">
            <i>01</i>
            <i>02</i>
            <i>03</i>
            <i>04</i>
            <i>05</i>
            <i>06</i>
            <i>07</i>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div>
            <span>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#react"></use>
                </svg>
                React
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#typescript"></use>
                </svg>
                TypeScript
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#python"></use>
                </svg>
                Python
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#fastapi"></use>
                </svg>
                FastAPI
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#azure"></use>
                </svg>
                Microsoft Azure
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#data"></use>
                </svg>
                SQL
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#ai"></use>
                </svg>
                Azure AI Foundry
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#flow"></use>
                </svg>
                Informatica
              </b>
            </span>
            <span>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#react"></use>
                </svg>
                React
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#typescript"></use>
                </svg>
                TypeScript
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#python"></use>
                </svg>
                Python
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#fastapi"></use>
                </svg>
                FastAPI
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 128 128">
                  <use href="assets/img/technology.svg#azure"></use>
                </svg>
                Microsoft Azure
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#data"></use>
                </svg>
                SQL
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#ai"></use>
                </svg>
                Azure AI Foundry
              </b>
              <b>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#flow"></use>
                </svg>
                Informatica
              </b>
            </span>
          </div>
        </div>
        <div
          className="filters"
          data-filters="skills"
          role="group"
          aria-label="Filter skills"
          hidden
        >
          <button type="button" data-filter="all" aria-pressed="true">
            All Technologies
          </button>
          <button type="button" data-filter="frontend" aria-pressed="false">
            Frontend
          </button>
          <button type="button" data-filter="backend" aria-pressed="false">
            Backend
          </button>
          <button type="button" data-filter="database" aria-pressed="false">
            Databases
          </button>
          <button type="button" data-filter="cloud" aria-pressed="false">
            Cloud
          </button>
          <button type="button" data-filter="ai" aria-pressed="false">
            AI
          </button>
          <button type="button" data-filter="data" aria-pressed="false">
            Data Engineering
          </button>
          <button type="button" data-filter="analytics" aria-pressed="false">
            Analytics
          </button>
          <button type="button" data-filter="tools" aria-pressed="false">
            Developer Tools
          </button>
        </div>
        <p className="sr-only" id="skills-status" role="status"></p>
        <div className="skills-grid" id="skills-grid">
          <article
            className="card skill-card reveal"
            data-categories="frontend"
          >
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#code"></use>
              </svg>
            </span>
            <h3>Frontend Engineering</h3>
            <p>Reusable interfaces and workflow tools.</p>
            <ul className="tags">
              <li>React</li>
              <li>Angular</li>
              <li>Blazor</li>
              <li>RxJS</li>
              <li>TypeScript</li>
              <li>JavaScript</li>
              <li>Material UI</li>
              <li>HTML5</li>
              <li>CSS3</li>
            </ul>
          </article>
          <article className="card skill-card reveal" data-categories="backend">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#layers"></use>
              </svg>
            </span>
            <h3>Backend Engineering</h3>
            <p>Typed service interfaces and application logic.</p>
            <ul className="tags">
              <li>C#</li>
              <li>ASP.NET Core Web API</li>
              <li>EF Core</li>
              <li>LINQ</li>
              <li>Dapper</li>
              <li>Python</li>
              <li>FastAPI</li>
              <li>REST APIs</li>
              <li>Pydantic</li>
            </ul>
          </article>
          <article
            className="card skill-card reveal"
            data-categories="database"
          >
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#data"></use>
              </svg>
            </span>
            <h3>Database Technologies</h3>
            <p>Relational data modeling, queries and validation.</p>
            <ul className="tags">
              <li>Azure SQL</li>
              <li>Microsoft SQL Server</li>
              <li>Oracle Database</li>
              <li>Snowflake</li>
              <li>Eagle</li>
              <li>ODS</li>
              <li>SQL</li>
              <li>T-SQL</li>
              <li>PL/SQL</li>
            </ul>
          </article>
          <article className="card skill-card reveal" data-categories="cloud">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#cloud"></use>
              </svg>
            </span>
            <h3>Cloud &amp; Infrastructure</h3>
            <p>Application identity, configuration and deployment.</p>
            <ul className="tags">
              <li>Microsoft Azure</li>
              <li>Azure App Service</li>
              <li>Microsoft Entra ID</li>
              <li>Azure AI Foundry</li>
              <li>AWS ECS</li>
              <li>Amazon RDS</li>
              <li>AWS Lambda</li>
              <li>Amazon SQS</li>
              <li>Amazon SNS</li>
              <li>Amazon Cognito</li>
            </ul>
          </article>
          <article className="card skill-card reveal" data-categories="ai">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#ai"></use>
              </svg>
            </span>
            <h3>Artificial Intelligence</h3>
            <p>Conversational features integrated into applications.</p>
            <ul className="tags">
              <li>Azure AI Foundry</li>
              <li>Conversational AI Integration</li>
              <li>GitHub Copilot</li>
            </ul>
          </article>
          <article className="card skill-card reveal" data-categories="data">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#flow"></use>
              </svg>
            </span>
            <h3>Data Engineering</h3>
            <p>Orchestration, transformations and data quality.</p>
            <ul className="tags">
              <li>Informatica PowerCenter</li>
              <li>Apache Airflow</li>
              <li>Prefect</li>
              <li>PySpark</li>
              <li>ETL</li>
              <li>XML</li>
              <li>Data integration</li>
              <li>Data quality</li>
              <li>Pandas</li>
              <li>NumPy</li>
            </ul>
          </article>
          <article
            className="card skill-card reveal"
            data-categories="analytics"
          >
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#data"></use>
              </svg>
            </span>
            <h3>Analytics &amp; Visualization</h3>
            <p>Operational dashboards and analytical reporting.</p>
            <ul className="tags">
              <li>Power BI</li>
              <li>Tableau</li>
              <li>Looker Studio</li>
              <li>Excel</li>
              <li>Smartsheet</li>
            </ul>
          </article>
          <article className="card skill-card reveal" data-categories="tools">
            <span className="tile-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#code"></use>
              </svg>
            </span>
            <h3>Developer Tools</h3>
            <p>Collaboration, API testing and automation.</p>
            <ul className="tags">
              <li>Git</li>
              <li>GitHub</li>
              <li>Bitbucket</li>
              <li>VS Code</li>
              <li>Jira</li>
              <li>Postman</li>
              <li>GitHub Actions</li>
              <li>Docker</li>
              <li>AWS CodePipeline</li>
              <li>AWS CodeBuild</li>
              <li>SonarQube</li>
              <li>xUnit</li>
              <li>bUnit</li>
              <li>Playwright</li>
              <li>Agile Scrum</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
