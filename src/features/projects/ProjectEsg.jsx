import IssuerFlow from "../esg/IssuerFlow.jsx";

export default function ProjectEsg() {
  return (
    <article
      className="card esg featured-case reveal"
      id="esg"
      data-categories="data"
    >
      <div className="feature-grid">
        <div className="feature-copy">
          <p className="eyebrow">
            <span className="case-index">02</span> Data engineering / Private
            enterprise
          </p>
          <h3>ESG Compliance &amp; Charles River Integration</h3>
          <p className="project-role">
            MFS Investment Management · Informatica Developer
          </p>
          <p>
            I pull MSCI ESG data into Informatica PowerCenter and transform it
            by issuer ID. I map string, Boolean, and numeric fields, apply
            revenue-percentage and category or flag rules, and deliver the
            resulting compliance lists to Charles River Development (CRD).
          </p>
          <ul className="tags">
            <li>Informatica PowerCenter</li>
            <li>Oracle SQL</li>
            <li>PL/SQL</li>
            <li>Eagle</li>
            <li>ODS</li>
            <li>Snowflake</li>
            <li>Bitbucket</li>
            <li>MSCI ESG APIs</li>
            <li>XML</li>
            <li>CRD</li>
          </ul>
          <p className="private-label">Private enterprise integration</p>
        </div>
        <figure className="case-cover visual-reveal" data-visual="esg">
          <a
            className="visual-trigger"
            href="assets/img/esg-showcase.svg"
            data-lightbox="ESG integration dashboard"
            aria-label="Enlarge ESG integration dashboard"
            data-cursor="VIEW"
          >
            <img
              src="assets/img/esg-showcase.svg"
              alt="Synthetic source feeds, validation stages, and compliance delivery states"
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
            Synthetic source feeds, validation stages, and compliance delivery
            states
          </figcaption>
        </figure>
        <IssuerFlow />
      </div>
      <div className="case-study">
        <section className="esg-spec" aria-labelledby="esg-spec-title">
          <h4 id="esg-spec-title">Source-to-target specification</h4>
          <dl>
            <div>
              <dt>Source and key</dt>
              <dd>
                MSCI ESG feed. Use issuer ID to keep source fields attached to
                the same issuer through transformation and delivery.
              </dd>
            </div>
            <div>
              <dt>String path</dt>
              <dd>
                Map category or text-based indicators for lists that match a
                configured value.
              </dd>
            </div>
            <div>
              <dt>Boolean path</dt>
              <dd>
                Normalize involvement indicators for lists that depend on a true
                or false condition.
              </dd>
            </div>
            <div>
              <dt>Numeric path</dt>
              <dd>
                Transform revenue percentages for lists that use a configured
                cutoff.
              </dd>
            </div>
            <div>
              <dt>Target</dt>
              <dd>
                Publish the resulting issuer lists to Charles River Development
                for downstream compliance workflows.
              </dd>
            </div>
            <div>
              <dt>Validation</dt>
              <dd>
                Check mapped issuer IDs and source-to-target values. The public
                walkthrough demonstrates how a missing value can be routed for
                review.
              </dd>
            </div>
          </dl>
          <a href="https://www.msci.com/data-and-analytics/sustainability-solutions/msci-business-involvement-screening-research">
            MSCI screening data overview
          </a>
        </section>
        <details>
          <summary>Validation &amp; release workflow</summary>
          <div className="detail-body">
            <p>
              Check source-to-target mappings in Informatica and SQL, track
              workflow defects, and review downstream CRD delivery during
              release validation. Bitbucket supports version control for
              workflow changes.
            </p>
          </div>
        </details>
      </div>
    </article>
  );
}
