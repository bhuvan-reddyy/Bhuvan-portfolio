import CapComparison from "../h1b/CapComparison.jsx";

export default function ProjectH1b() {
  return (
    <article
      className="card featured-case workforce-case reveal"
      id="h1b"
      data-categories="full data analytics"
    >
      <div className="feature-grid">
        <div className="feature-copy">
          <p className="eyebrow">
            <span className="case-index">04</span> Personal project /
            Interactive prototype
          </p>
          <h3>H-1B Intelligence</h3>
          <p className="feature-subtitle">
            U.S. Employment &amp; Visa Analytics
          </p>
          <p>
            Compare national H-1B cap seasons using published USCIS counts.
            Explore employer activity, geography and offered wages in the
            synthetic workforce demo below.
          </p>
          <p className="project-role">
            USCIS cap-season data · Synthetic workforce demo
          </p>
          <ul className="tags">
            <li>JavaScript prototype</li>
            <li>Data validation</li>
            <li>Relational modeling (design)</li>
            <li>Python ETL (design)</li>
            <li>FastAPI (design)</li>
          </ul>
          <div className="project-links">
            <a
              className="text-link"
              href="https://www.dol.gov/agencies/eta/foreign-labor/performance"
            >
              DOL disclosure data
            </a>
            <a
              className="text-link"
              href="https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub"
            >
              USCIS Employer Data Hub
            </a>
          </div>
        </div>
        <figure className="case-cover visual-reveal" data-visual="workforce">
          <a
            className="visual-trigger"
            href="assets/img/workforce-showcase.svg"
            data-lightbox="H-1B Intelligence dashboard"
            aria-label="Enlarge H-1B Intelligence dashboard"
            data-cursor="VIEW"
          >
            <img
              src="assets/img/workforce-showcase.svg"
              alt="Synthetic employer activity, worksite geography, and wage trends"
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
            Synthetic employer activity, worksite geography, and wage trends
          </figcaption>
        </figure>
        <CapComparison />
        <details className="project-sample">
          <summary>
            Open the sample workforce dashboard (fictional data)
          </summary>
          <section
            className="demo terminal case-console"
            aria-labelledby="workforce-demo-heading"
            data-demo="workforce"
          >
            <div className="terminal-bar">
              <h4 id="workforce-demo-heading">Workforce explorer</h4>
              <span>Synthetic data only</span>
            </div>
            <form className="demo-controls" hidden>
              <label>
                Dashboard{" "}
                <select name="view">
                  <option value="overview">Overview</option>
                  <option value="employers">Employers</option>
                  <option value="wages">Wages</option>
                  <option value="states">Geography</option>
                  <option value="occupations">Occupations</option>
                  <option value="petitions">Petition decisions</option>
                </select>
              </label>
              <label>
                Fiscal year{" "}
                <select name="year">
                  <option value="">All years</option>
                  <option>2025</option>
                  <option>2024</option>
                  <option>2023</option>
                </select>
              </label>
              <label>
                State{" "}
                <select name="state">
                  <option value="">All states</option>
                  <option>MA</option>
                  <option>NY</option>
                  <option>CA</option>
                  <option>TX</option>
                  <option>WA</option>
                </select>
              </label>
              <label data-filing-filter="">
                City{" "}
                <select name="city">
                  <option value="">All cities</option>
                  <option>Boston</option>
                  <option>New York</option>
                  <option>San Jose</option>
                  <option>Austin</option>
                  <option>Seattle</option>
                </select>
              </label>
              <label data-filing-filter="">
                Occupation{" "}
                <select name="occupation">
                  <option value="">All occupations</option>
                  <option>Software Developer</option>
                  <option>Data Engineer</option>
                  <option>Business Analyst</option>
                </select>
              </label>
              <label data-filing-filter="">
                Min. annual wage{" "}
                <input
                  name="wage"
                  type="number"
                  min="0"
                  step="5000"
                  placeholder="Any"
                />
              </label>
              <label data-filing-filter="">
                Max. annual wage{" "}
                <input
                  name="maxWage"
                  type="number"
                  min="0"
                  step="5000"
                  placeholder="Any"
                />
              </label>
              <label>
                Employer search{" "}
                <input
                  name="companySearch"
                  type="search"
                  placeholder="Employer name"
                />
              </label>
              <fieldset data-employer-group="">
                <legend>Employers (up to three)</legend>
                <div data-employers=""></div>
              </fieldset>
            </form>
            <div className="demo-output" data-output="" aria-live="polite">
              <p>
                Filter synthetic fiscal-year, location, occupation and wage
                data.
              </p>
            </div>
          </section>
        </details>
      </div>
      <div className="case-study">
        <section>
          <h4>Proposed ingestion and application architecture</h4>
          <ol className="diagram">
            <li>
              <details>
                <summary>Agency disclosures</summary>
                <p className="detail-body">
                  Version fiscal-year inputs independently for DOL and USCIS.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Ingest</summary>
                <p className="detail-body">
                  Keep source metadata and raw file checksums for repeatability.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Validate &amp; transform</summary>
                <p className="detail-body">
                  Normalize employer, location and occupation fields. Validate
                  wage units and deduplicate by source identifier.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Analytics storage</summary>
                <p className="detail-body">
                  Store LCA filings and USCIS petition aggregates in separate
                  fact tables.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>FastAPI endpoints</summary>
                <p className="detail-body">
                  Validate filters and pagination for overview, employers,
                  wages, geography and petition summaries.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Visualize</summary>
                <p className="detail-body">
                  Explain units, coverage, populations and calculation
                  denominators.
                </p>
              </details>
            </li>
          </ol>
        </section>
        <div className="contribution-grid">
          <details>
            <summary>Schema &amp; lineage</summary>
            <div className="detail-body">
              <p>
                Employer, geography, occupation and fiscal-year dimensions
                relate to separate filing and petition facts. Source and
                ingestion log IDs preserve lineage. The prototype generates
                aggregates client-side.
              </p>
            </div>
          </details>
          <details>
            <summary>Wage methodology</summary>
            <div className="detail-body">
              <p>
                Demo wages are synthetic annual USD values. Median, average and
                the 25th and 75th percentiles describe the filtered sample only.
                Production ingestion would retain the original unit and skip
                unsupported conversions.
              </p>
            </div>
          </details>
          <details>
            <summary>Petition methodology</summary>
            <div className="detail-body">
              <p>
                Decision rates divide approvals by approvals plus denials within
                each employment type. LCA certifications measure a separate
                process. These figures do not predict individual outcomes.
              </p>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}
