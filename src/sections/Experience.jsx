export default function Experience() {
  return (
    <section className="section section-tinted" id="experience">
      <span id="qualification" className="legacy-anchor"></span>
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">Career</p>
          <h2>Professional Experience</h2>
          <p>
            Enterprise application development and data engineering across
            financial services and operations.
          </p>
        </header>
        <ol className="timeline career-grid">
          <li className="card timeline-card featured-role reveal">
            <div className="timeline-heading">
              <div>
                <p className="eyebrow">
                  Financial Services · Investment Compliance · United States
                </p>
                <h3>MFS Investment Management</h3>
                <p className="role">Full Stack Application Developer</p>
              </div>
              <span className="badge badge-current">
                <time dateTime="2025-08">August 2025</time> – Present
              </span>
            </div>
            <p>
              Develop and modernize investment compliance solutions across
              full-stack development, API engineering, Azure deployment,
              conversational AI and enterprise data integration.
            </p>
            <ul className="tags">
              <li>React</li>
              <li>TypeScript</li>
              <li>JavaScript</li>
              <li>Material UI</li>
              <li>Python</li>
              <li>FastAPI</li>
              <li>Pydantic</li>
              <li>REST APIs</li>
              <li>Azure SQL</li>
              <li>Microsoft Azure</li>
              <li>Azure App Service</li>
              <li>Microsoft Entra ID</li>
              <li>Azure AI Foundry</li>
              <li>Informatica PowerCenter</li>
              <li>Oracle SQL</li>
              <li>PL/SQL</li>
              <li>Snowflake</li>
              <li>Eagle</li>
              <li>ODS</li>
              <li>Bitbucket</li>
              <li>CRD</li>
              <li>Jira</li>
              <li>Agile</li>
            </ul>
            <details>
              <summary>Responsibilities</summary>
              <div className="detail-body">
                <ul>
                  <li>
                    Developed GMT-Manager end to end, modernizing legacy
                    Microsoft Power Apps functionality into a scalable web
                    application.
                  </li>
                  <li>
                    Built responsive React and TypeScript interfaces with
                    Material UI, reusable components, dynamic forms, interactive
                    tables, dialogs and filters.
                  </li>
                  <li>
                    Developed and integrated FastAPI REST services with Pydantic
                    validation, connecting frontend workflows to backend modules
                    and Azure SQL persistence.
                  </li>
                  <li>
                    Implemented business logic for account management,
                    investment guidelines, regulatory templates and compliance
                    workflows.
                  </li>
                  <li>
                    Developed multi-stage account onboarding, dynamic
                    checklists, workflow tracking, conditional rules and
                    validation.
                  </li>
                  <li>
                    Contributed to Azure AI Foundry conversational AI, supported
                    Microsoft Entra ID authentication and integrated enterprise
                    systems.
                  </li>
                  <li>
                    Supported Azure App Service deployments, environment
                    configuration, release coordination and disaster recovery
                    planning.
                  </li>
                  <li>
                    Developed and validated ESG data integration in Informatica
                    PowerCenter using Oracle SQL and PL/SQL, with data across
                    Eagle, ODS and Snowflake. Supported compliance-list
                    integration with Charles River Development, release
                    validation and troubleshooting.
                  </li>
                  <li>
                    Worked with business stakeholders and engineering teams in
                    Agile Scrum, using Jira and Bitbucket for sprint planning,
                    code reviews, QA validation, and release coordination.
                  </li>
                </ul>
              </div>
            </details>
            <div className="project-links">
              <a className="text-link" href="#gmt" data-cursor="VIEW">
                GMT-Manager
              </a>
              <a className="text-link" href="#esg" data-cursor="VIEW">
                ESG &amp; CRD integration
              </a>
            </div>
          </li>
          <li className="card timeline-card reveal">
            <div className="timeline-heading">
              <div>
                <p className="eyebrow">
                  Hospitality Technology · Bengaluru, India
                </p>
                <h3>Airbnb</h3>
                <p className="role">Full Stack .NET Developer</p>
              </div>
              <span className="badge">
                <time dateTime="2022-02">February 2022</time> –{" "}
                <time dateTime="2024-07">July 2024</time>
              </span>
            </div>
            <p>
              Built full-stack hospitality applications with Angular, Blazor,
              and ASP.NET Core, supporting reservation workflows, host
              operations, and product analytics.
            </p>
            <details>
              <summary>Frontend, APIs, and database</summary>
              <div className="detail-body">
                <p>
                  Built reusable Angular components, reactive forms, and Blazor
                  dashboards. Developed asynchronous C# APIs with EF Core, LINQ,
                  and Dapper. Designed SQL Server models and T-SQL stored
                  procedures, tuned queries and indexes, and used transactions
                  for reservation workflows.
                </p>
              </div>
            </details>
            <details>
              <summary>AWS and application security</summary>
              <div className="detail-body">
                <p>
                  Worked with EC2, ECS, S3, RDS, Lambda, API Gateway, SQS, SNS,
                  ElastiCache, and CloudWatch. Implemented OAuth 2.0, JWT
                  authentication, and role-based authorization using Amazon
                  Cognito and AWS IAM.
                </p>
              </div>
            </details>
            <details>
              <summary>Reservation and revenue analytics</summary>
              <div className="detail-body">
                <p>
                  Used SQL to analyze reservations and built interactive Blazor
                  and Power BI dashboards for occupancy, booking conversion,
                  pricing, and revenue.
                </p>
              </div>
            </details>
            <details>
              <summary>Testing and delivery</summary>
              <div className="detail-body">
                <p>
                  Used xUnit, Moq, bUnit, Jasmine, Karma, and Playwright for
                  automated testing. Verified APIs with Postman and documented
                  endpoints with Swagger. Supported Docker-based CI/CD with
                  CodePipeline, CodeBuild, Bitbucket, and SonarQube, and
                  delivered work through Jira-based Agile Scrum.
                </p>
              </div>
            </details>
            <ul className="tags">
              <li>Angular</li>
              <li>Blazor</li>
              <li>C#</li>
              <li>ASP.NET Core</li>
              <li>EF Core</li>
              <li>SQL Server</li>
              <li>AWS</li>
              <li>Power BI</li>
              <li>Agile Scrum</li>
            </ul>
            <div className="project-links">
              <a className="text-link" href="#staysphere">
                StaySphere · Related independent .NET project
              </a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
