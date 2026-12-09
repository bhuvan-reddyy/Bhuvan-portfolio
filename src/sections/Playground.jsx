export default function Playground() {
  return (
    <section
      className="section playground-section"
      id="playground"
      aria-labelledby="playground-heading"
    >
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">Interactive Engineering Playground</p>
          <h2 id="playground-heading">Beyond the Code</h2>
          <p>Explore how a request, a query or a workflow changes state.</p>
        </header>
        <div className="playground-grid">
          <section className="demo terminal reveal" data-demo="playground">
            <div className="terminal-bar">
              <h3>Engineering console</h3>
              <span>Local simulation</span>
            </div>
            <form className="demo-controls" hidden>
              <label>
                Experiment{" "}
                <select name="experiment">
                  <option value="api">REST request</option>
                  <option value="query">Database query</option>
                  <option value="pipeline">Informatica ETL</option>
                  <option value="reservation">Reservation concurrency</option>
                  <option value="events">AWS event-driven processing</option>
                  <option value="scrum">Agile Scrum workflow</option>
                  <option value="compliance">Compliance processing</option>
                  <option value="workforce">H-1B filtering</option>
                  <option value="revenue">Hospitality revenue</option>
                  <option value="retrieval">Information retrieval</option>
                </select>
              </label>
              <label data-play-label="">
                Input <select name="input" data-play-options=""></select>
              </label>
              <button className="button button-primary" type="submit">
                Run
              </button>
            </form>
            <pre className="demo-output" data-output="" aria-live="polite">
              Choose an experiment and run it to inspect the result.
            </pre>
          </section>
          <div className="playground-links">
            <a href="#gmt" className="text-link">
              Explore guideline workflows
            </a>
            <a href="#esg" className="text-link">
              Follow an ESG issuer to Charles River
            </a>
            <a href="#staysphere" className="text-link">
              Simulate a reservation
            </a>
            <a href="#h1b" className="text-link">
              Filter workforce data
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
