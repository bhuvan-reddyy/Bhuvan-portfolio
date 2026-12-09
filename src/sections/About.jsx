export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">About</p>
          <h2>About Me</h2>
        </header>
        <div className="about-grid">
          <div className="card about-copy reveal">
            <p>
              I am a Full Stack Application Developer with a background in
              Information Science Engineering and Business Analytics,
              specializing in enterprise application development, cloud
              technologies, API engineering, database systems, and intelligent
              automation.
            </p>
            <p>
              Currently, I work with MFS Investment Management, where my
              experience involves developing and modernizing investment
              compliance applications using React, TypeScript, Python FastAPI,
              Microsoft Azure, and relational database technologies.
            </p>
            <p>
              My work spans the complete software development lifecycle, from
              understanding business requirements and designing application
              interfaces to implementing backend services, database operations,
              enterprise integrations, testing, and deployment.
            </p>
            <p>
              My background in data analytics and data engineering enables me to
              approach software development with a strong understanding of data
              architecture, automation, business workflows, and analytical
              problem-solving.
            </p>
            <p>
              I am passionate about building scalable applications, integrating
              AI capabilities into enterprise systems, and solving complex
              technical challenges through clean, maintainable software
              engineering.
            </p>
            <a
              className="button about-resume"
              href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
              target="_blank"
              rel="noopener"
            >
              View Resume
            </a>
          </div>
          <div className="about-capabilities">
            <article className="card capability reveal">
              <span className="tile-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#code"></use>
                </svg>
              </span>
              <div>
                <h3>Application Engineering</h3>
                <p>Interfaces, APIs and relational persistence.</p>
              </div>
            </article>
            <article className="card capability reveal">
              <span className="tile-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#cloud"></use>
                </svg>
              </span>
              <div>
                <h3>Cloud &amp; AI</h3>
                <p>
                  Application delivery, identity and conversational integration.
                </p>
              </div>
            </article>
            <article className="card capability reveal">
              <span className="tile-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#data"></use>
                </svg>
              </span>
              <div>
                <h3>Data Engineering</h3>
                <p>ETL, quality checks and workflow automation.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
