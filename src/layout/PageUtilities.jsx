export default function PageUtilities() {
  return (
    <>
      <nav className="mobile-nav" aria-label="Mobile navigation" hidden>
        <a href="#hero" aria-current="location">
          <svg aria-hidden="true">
            <use href="assets/img/icons.svg#home"></use>
          </svg>
          Home
        </a>
        <a href="#experience">
          <svg aria-hidden="true">
            <use href="assets/img/icons.svg#work"></use>
          </svg>
          Experience
        </a>
        <a href="#project">
          <svg aria-hidden="true">
            <use href="assets/img/icons.svg#layers"></use>
          </svg>
          Projects
        </a>
        <a href="#tech-stack">
          <svg aria-hidden="true">
            <use href="assets/img/icons.svg#code"></use>
          </svg>
          Skills
        </a>
        <button type="button" data-open-more="" aria-haspopup="dialog">
          <svg aria-hidden="true">
            <use href="assets/img/icons.svg#more"></use>
          </svg>
          More
        </button>
      </nav>
      <dialog
        id="mobile-more"
        className="portfolio-dialog bottom-sheet"
        aria-labelledby="more-heading"
      >
        <header className="dialog-toolbar">
          <h2 id="more-heading">More</h2>
          <button
            className="icon-button"
            type="button"
            data-close-dialog=""
            aria-label="Close menu"
          >
            ×
          </button>
        </header>
        <nav className="sheet-links" aria-label="More portfolio links">
          <a href="#about">About me</a>
          <a href="#education">Education</a>
          <a href="#engineering-facts">Engineering facts</a>
          <a href="#github-activity">GitHub activity</a>
          <a
            href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
            target="_blank"
            rel="noopener"
          >
            View resume
          </a>
          <a
            href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
            download
          >
            Download resume
          </a>
          <a href="#footer">Contact</a>
          <a href="https://www.linkedin.com/in/bhuvan-reddyy">LinkedIn</a>
          <button type="button" data-recruiter-toggle="">
            Recruiter View
          </button>
        </nav>
      </dialog>
      <dialog
        id="portfolio-search"
        className="portfolio-dialog search-dialog"
        aria-labelledby="search-heading"
      >
        <header className="dialog-toolbar">
          <h2 id="search-heading">Search portfolio</h2>
          <button
            className="icon-button"
            type="button"
            data-close-dialog=""
            aria-label="Close search"
          >
            ×
          </button>
        </header>
        <label className="sr-only" htmlFor="portfolio-query">
          Search projects, technologies or experience
        </label>
        <input
          id="portfolio-query"
          type="search"
          placeholder="Try AWS, StaySphere or resume"
          autoComplete="off"
          autoFocus
        />
        <p className="sr-only" data-search-status="" role="status"></p>
        <ul className="search-results" data-search-results=""></ul>
      </dialog>
      <dialog
        id="project-reader"
        className="portfolio-dialog project-reader"
        aria-labelledby="project-reader-title"
      >
        <header className="dialog-toolbar">
          <button className="button" type="button" data-project-back="">
            Back to projects
          </button>
          <h2 id="project-reader-title">Project</h2>
        </header>
        <div className="project-reader-body"></div>
      </dialog>
      <div className="recruiter-toolbar" hidden>
        <button className="button" type="button" data-recruiter-toggle="">
          Return to portfolio
        </button>
        <a
          className="button button-primary"
          href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
          download
        >
          Download resume
        </a>
      </div>
      <footer className="page-footer">
        <div className="shell">
          <a className="brand" href="#hero">
            <img
              src="assets/img/monogram.svg"
              alt=""
              width="40"
              height="40"
              decoding="async"
            />{" "}
            Bhuvan Sai Reddy
          </a>
          <span className="footer-resume">
            <a
              className="text-link"
              href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
              target="_blank"
              rel="noopener"
            >
              View Resume
            </a>
            <a
              className="text-link"
              href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.docx?v=20261204-2"
              download
            >
              Download DOCX
            </a>
          </span>
          <span>
            © <span id="copyright-year">2026</span> Bhuvan Sai Reddy
          </span>
        </div>
      </footer>
      <a
        className="icon-button back-top"
        href="#hero"
        aria-label="Back to top"
        hidden
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <use href="assets/img/icons.svg#up"></use>
        </svg>
      </a>
      <dialog
        className="image-dialog"
        aria-labelledby="image-dialog-title"
        aria-describedby="image-dialog-caption"
      >
        <div className="image-dialog-panel">
          <header>
            <h2 id="image-dialog-title">Project visual</h2>
            <button
              className="icon-button image-dialog-close"
              type="button"
              aria-label="Close image"
              autoFocus
            >
              ×
            </button>
          </header>
          <figure>
            <img alt="" width="960" height="560" />
            <figcaption id="image-dialog-caption"></figcaption>
          </figure>
        </div>
      </dialog>
    </>
  );
}
