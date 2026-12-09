export default function CapComparison() {
  return (
    <section
      className="demo terminal case-console h1b-cap"
      aria-labelledby="h1b-cap-title"
    >
      <div className="terminal-bar">
        <h4 id="h1b-cap-title">How many H-1B registrations were selected?</h4>
        <span>Public USCIS data</span>
      </div>
      <div className="h1b-cap-body">
        <p className="h1b-average" data-cap-average="" hidden>
          <strong></strong>
          <span>
            average selected registrations per year
            <br />
            FY 2021–2026
          </span>
        </p>
        <div className="h1b-year-controls" data-cap-controls="" hidden>
          <label>
            First fiscal year <select data-cap-year="from"></select>
          </label>
          <label>
            Second fiscal year <select data-cap-year="to"></select>
          </label>
        </div>
        <p className="h1b-result" data-cap-result=""></p>
        <div className="h1b-metrics" data-cap-metrics=""></div>
        <p className="h1b-sr-only" role="status" data-cap-announcement=""></p>
        <details>
          <summary>How USCIS counts selections</summary>
          <p>
            One person can have multiple registrations. USCIS switched to
            beneficiary-centric selection in FY 2025 and introduced weighted
            selection in FY 2027. FY 2027 is outside the historical series shown
            here.
          </p>
          <p>
            The selected-people figure is available here for FY 2026 from the
            USCIS annual report. Changes compare counts between years.
          </p>
        </details>
        <div className="h1b-cap-links">
          <a href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations-and-fashion-models/h-1b-electronic-registration-process">
            USCIS registration table
          </a>
          <a href="https://www.uscis.gov/sites/default/files/document/data/fy25_h1b_characteristics_congress_signed_04242026.pdf#page=12">
            USCIS annual report
          </a>
          <button className="button" type="button" data-cap-share="" hidden>
            Copy comparison link
          </button>
        </div>
        <p data-cap-share-status="" role="status" hidden></p>
      </div>
    </section>
  );
}
