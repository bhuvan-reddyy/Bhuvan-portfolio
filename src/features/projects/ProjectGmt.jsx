export default function ProjectGmt() {
  return (
    <article
      className="card flagship featured-case reveal"
      id="gmt"
      data-categories="full cloud"
    >
      <div className="feature-grid">
        <div className="feature-copy">
          <div className="badge-row">
            <span className="badge badge-blue">01 / Flagship Project</span>
            <span className="badge">Enterprise Internal Application</span>
          </div>
          <p className="eyebrow">
            Full Stack · Investment Compliance · Cloud &amp; AI
          </p>
          <h3>GMT-Manager</h3>
          <p className="feature-subtitle">Guideline Management Tool</p>
          <p className="project-role">
            MFS Investment Management · End-to-End Full Stack Application
            Developer
          </p>
          <p>
            GMT-Manager centralizes investment guidelines, regulatory
            restrictions, account information and compliance workflows. I
            developed frontend interfaces, backend APIs, relational database
            operations, workflow functionality and enterprise integrations, and
            supported deployment.
          </p>
          <p>
            The project modernizes legacy Power Apps functionality into a React,
            TypeScript, FastAPI and Azure SQL application.
          </p>
          <ul className="tags">
            <li>React</li>
            <li>TypeScript</li>
            <li>Material UI</li>
            <li>FastAPI</li>
            <li>Azure SQL</li>
            <li>Azure AI Foundry</li>
          </ul>
          <p className="private-label">
            Private Project — Source Code Not Publicly Available
          </p>
        </div>
        <figure className="case-cover visual-reveal" data-visual="gmt">
          <a
            className="visual-trigger"
            href="assets/img/gmt-showcase.svg"
            data-lightbox="GMT-Manager dashboard"
            aria-label="Enlarge GMT-Manager dashboard"
            data-cursor="VIEW"
          >
            <img
              src="assets/img/gmt-showcase.svg"
              alt="Fictional account reviews, guideline activity, and approval states"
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
            Fictional account reviews, guideline activity, and approval states
          </figcaption>
        </figure>
      </div>
      <div className="case-study">
        <section aria-labelledby="architecture-heading">
          <h4 id="architecture-heading">Conceptual system architecture</h4>
          <ol className="diagram">
            <li>
              <details>
                <summary>React frontend</summary>
                <p className="detail-body">
                  Material UI forms, search, validation and reusable workflow
                  views.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>FastAPI REST</summary>
                <p className="detail-body">
                  Pydantic validation and request-response contracts.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Workflow services</summary>
                <p className="detail-body">
                  Apply application rules and maintain task state.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Azure SQL</summary>
                <p className="detail-body">
                  Persist relational account, guideline and workflow data.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Enterprise integrations</summary>
                <p className="detail-body">
                  Connect authorized enterprise services through application
                  interfaces.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Azure AI Foundry</summary>
                <p className="detail-body">
                  Support conversational retrieval through authenticated
                  application services.
                </p>
              </details>
            </li>
          </ol>
        </section>
        <section aria-labelledby="contributions-heading">
          <h4 id="contributions-heading">End-to-End Contributions</h4>
          <div className="contribution-grid">
            <details>
              <summary>Frontend Engineering</summary>
              <div className="detail-body">
                <ul>
                  <li>React and TypeScript components</li>
                  <li>
                    Enterprise data tables with search, filtering, sorting and
                    pagination
                  </li>
                  <li>
                    Responsive forms and dialogs, client-side validation and API
                    integration
                  </li>
                </ul>
              </div>
            </details>
            <details>
              <summary>Backend Engineering</summary>
              <div className="detail-body">
                <ul>
                  <li>Python FastAPI REST services and Pydantic validation</li>
                  <li>
                    Business logic, CRUD operations and API error handling
                  </li>
                  <li>Workflow processing and database integration</li>
                </ul>
              </div>
            </details>
            <details>
              <summary>Database Engineering</summary>
              <div className="detail-body">
                <ul>
                  <li>Azure SQL relational structures and query development</li>
                  <li>Data validation and workflow persistence</li>
                  <li>Application data troubleshooting</li>
                </ul>
              </div>
            </details>
            <details>
              <summary>Workflow Development</summary>
              <div className="detail-body">
                <ul>
                  <li>
                    Account onboarding and investment guideline management
                  </li>
                  <li>Regulatory templates and compliance tracking</li>
                  <li>
                    Dynamic checklists, conditional validations, review and
                    approval
                  </li>
                </ul>
              </div>
            </details>
            <details>
              <summary>AI Integration</summary>
              <div className="detail-body">
                <ul>
                  <li>
                    Azure AI Foundry and natural-language information retrieval
                  </li>
                  <li>React chat interface and FastAPI integration</li>
                  <li>Context-aware conversations</li>
                </ul>
              </div>
            </details>
            <details>
              <summary>Cloud and Deployment</summary>
              <div className="detail-body">
                <ul>
                  <li>Azure App Service and Microsoft Entra ID</li>
                  <li>
                    Environment configuration, deployment and release support
                  </li>
                  <li>Disaster recovery coordination</li>
                </ul>
              </div>
            </details>
          </div>
        </section>
        <section aria-labelledby="workflow-heading">
          <h4 id="workflow-heading">
            Conceptual Onboarding &amp; Approval Workflow
          </h4>
          <ol className="pipeline">
            <li>
              <details>
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <use href="assets/img/icons.svg#layers"></use>
                  </svg>
                  <span>Intake</span>
                </summary>
                <div className="detail-body">
                  <p>
                    Collect the information and documentation needed to start a
                    request.
                  </p>
                </div>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <use href="assets/img/icons.svg#code"></use>
                  </svg>
                  <span>Setup</span>
                </summary>
                <div className="detail-body">
                  <p>Prepare the record and configure relevant requirements.</p>
                </div>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <use href="assets/img/icons.svg#flow"></use>
                  </svg>
                  <span>Review</span>
                </summary>
                <div className="detail-body">
                  <p>Validate inputs and route the request for review.</p>
                </div>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <use href="assets/img/icons.svg#ai"></use>
                  </svg>
                  <span>Approval</span>
                </summary>
                <div className="detail-body">
                  <p>Confirm the final review and record the outcome.</p>
                </div>
              </details>
            </li>
          </ol>
        </section>
        <details className="project-sample">
          <summary>
            Open the sample guideline workspace (fictional accounts)
          </summary>
          <section
            className="demo terminal"
            aria-labelledby="gmt-demo-heading"
            data-demo="gmt"
          >
            <div className="terminal-bar">
              <h4 id="gmt-demo-heading">Guideline workspace</h4>
              <span>Fictional accounts</span>
            </div>
            <form className="demo-controls" hidden>
              <label>
                Module{" "}
                <select name="module">
                  <option value="accounts">Accounts</option>
                  <option value="guidelines">Guidelines</option>
                  <option value="workflow">Checklist</option>
                  <option value="retrieval">Retrieval walkthrough</option>
                </select>
              </label>
              <label>
                Search{" "}
                <input
                  type="search"
                  name="search"
                  placeholder="Search records"
                />
              </label>
            </form>
            <div className="demo-output" data-output="" aria-live="polite">
              <p>Explore fictional records and a review checklist.</p>
            </div>
          </section>
        </details>
      </div>
    </article>
  );
}
