import ReservationTrace from "../staysphere/ReservationTrace.jsx";

export default function ProjectStaysphere() {
  return (
    <article
      className="card featured-case stay-case reveal"
      id="staysphere"
      data-categories="full cloud data analytics"
    >
      <div className="feature-grid">
        <div className="feature-copy">
          <p className="eyebrow">
            <span className="case-index">03</span> Independent project /
            Full-stack demo
          </p>
          <h3>StaySphere</h3>
          <p className="feature-subtitle">
            Reservations, Host Operations &amp; Revenue Analytics
          </p>
          <p>
            Angular guests search and hold synthetic listings. Blazor hosts
            manage pricing and review occupancy and revenue. An ASP.NET Core API
            persists reservations and prevents overlapping bookings at the
            database level.
          </p>
          <p className="project-role">
            Independent engineering project · Local full-stack demo
          </p>
          <ul className="tags">
            <li>C# 14 / .NET 10</li>
            <li>ASP.NET Core</li>
            <li>Angular 22</li>
            <li>Blazor</li>
            <li>EF Core</li>
            <li>SQLite demo</li>
            <li>SQL Server option</li>
          </ul>
        </div>
        <figure className="case-cover visual-reveal" data-visual="stay">
          <a
            className="visual-trigger"
            href="assets/img/stay-showcase.svg"
            data-lightbox="StaySphere marketplace"
            aria-label="Enlarge StaySphere marketplace"
            data-cursor="VIEW"
          >
            <img
              src="assets/img/stay-showcase.svg"
              alt="Fictional listing previews, availability, and reservation workflows"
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
            Fictional listing previews, availability, and reservation workflows
          </figcaption>
        </figure>
        <ReservationTrace />
        <details className="project-sample">
          <summary>Open the advanced booking demo (sample listings)</summary>
          <section
            className="demo terminal case-console"
            aria-labelledby="stay-demo-heading"
            data-demo="stay"
          >
            <div className="terminal-bar">
              <h4 id="stay-demo-heading">Browser preview</h4>
              <span>Synthetic inventory · In-session only</span>
            </div>
            <form className="demo-controls" hidden>
              <label>
                Destination{" "}
                <select name="city">
                  <option value="">All destinations</option>
                  <option>Boston</option>
                  <option>Seattle</option>
                  <option>Austin</option>
                </select>
              </label>
              <label>
                Guests{" "}
                <select name="guests">
                  <option>1</option>
                  <option>2</option>
                  <option>4</option>
                  <option>6</option>
                </select>
              </label>
              <label>
                Check-in <input name="checkin" type="date" required />
              </label>
              <label>
                Check-out <input name="checkout" type="date" required />
              </label>
              <label>
                Max nightly rate{" "}
                <input
                  type="number"
                  name="price"
                  min="1"
                  max="1000"
                  defaultValue="400"
                />
              </label>
              <label>
                Sort{" "}
                <select name="sort">
                  <option value="price">Price</option>
                  <option value="capacity">Guest capacity</option>
                </select>
              </label>
              <label>
                Property type{" "}
                <select name="category">
                  <option value="">All types</option>
                  <option>Apartment</option>
                  <option>House</option>
                </select>
              </label>
              <label>
                Amenity{" "}
                <select name="amenity">
                  <option value="">All amenities</option>
                  <option>Kitchen</option>
                  <option>Parking</option>
                  <option>Workspace</option>
                </select>
              </label>
            </form>
            <div className="demo-output" data-output="" aria-live="polite">
              <p>
                Search fictional properties, hold a listing, confirm a booking
                and review host activity.
              </p>
            </div>
          </section>
        </details>
      </div>
      <div className="case-study">
        <section>
          <h4>Implemented system architecture</h4>
          <ol className="diagram">
            <li>
              <details>
                <summary>Angular guest</summary>
                <p className="detail-body">
                  Reactive search and date forms, paged API results, and booking
                  controls.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>ASP.NET Core API</summary>
                <p className="detail-body">
                  Role-scoped demo sessions, validation, OpenAPI, health checks
                  and rate limits.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Reservation workflow</summary>
                <p className="detail-body">
                  Search → availability → timed hold → mock confirmation →
                  booking management.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>EF Core persistence</summary>
                <p className="detail-body">
                  SQLite is the local default. A SQL Server provider is
                  configurable. Unique property-night rows prevent double
                  booking.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Event outbox</summary>
                <p className="detail-body">
                  Lifecycle events are recorded in the same transaction as
                  inventory. A production publisher could forward them to Kafka.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Blazor reporting</summary>
                <p className="detail-body">
                  Hosts adjust synthetic listings and filter revenue, occupancy
                  and reservation metrics by property, city and date.
                </p>
              </details>
            </li>
          </ol>
        </section>
        <div className="contribution-grid">
          <details>
            <summary>Relational model &amp; concurrency</summary>
            <div className="detail-body">
              Property → Reservations → Occupied Nights and Outbox Events. A
              unique key on property and night prevents two concurrent holds on
              the same date. Booking revisions, transactions and guest-scoped
              idempotency keys protect updates and retries.
            </div>
          </details>
          <details>
            <summary>Proposed AWS deployment &amp; events</summary>
            <div className="detail-body">
              The proposed deployment runs the ASP.NET Core and Blazor Server
              app on ECS Fargate behind an Application Load Balancer, with
              Amazon RDS for SQL Server. A separate outbox worker would publish
              reservation events to SNS and SQS for notifications and analytics.
            </div>
          </details>
          <details>
            <summary>Tests &amp; delivery</summary>
            <div className="detail-body">
              The local project includes xUnit concurrency and lifecycle tests,
              Angular request tests, and a sample Azure DevOps pipeline. Changes
              move from acceptance criteria through implementation, test review,
              and demo feedback.
            </div>
          </details>
          <details>
            <summary>Run the full demo locally</summary>
            <div className="detail-body">
              <p>
                Start the API and Blazor workspace from{" "}
                <code>projects/staysphere/StaySphere</code>, then run the
                Angular guest app. See{" "}
                <a className="text-link" href="projects/staysphere/README.md">
                  setup and architecture notes
                </a>{" "}
                for commands and scope.
              </p>
            </div>
          </details>
        </div>
        <section>
          <h4>Agile delivery walkthrough</h4>
          <ol className="diagram">
            <li>
              <details>
                <summary>Plan</summary>
                <p className="detail-body">
                  Refine backlog stories and acceptance criteria for date
                  filters and holds.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Design</summary>
                <p className="detail-body">
                  Agree on API contracts, unique night rules, and event
                  boundaries.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Build</summary>
                <p className="detail-body">
                  Deliver incremental guest, service and host changes with code
                  reviews.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Test</summary>
                <p className="detail-body">
                  Run cancellation, concurrent booking and analytics checks.
                  Triage defects.
                </p>
              </details>
            </li>
            <li>
              <details>
                <summary>Demo &amp; review</summary>
                <p className="detail-body">
                  Walk through the synthetic booking flow and use stakeholder
                  feedback to refine the next sprint.
                </p>
              </details>
            </li>
          </ol>
        </section>
      </div>
    </article>
  );
}
