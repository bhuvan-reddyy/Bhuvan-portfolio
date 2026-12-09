export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="Primary">
        <a className="brand" href="#hero" aria-label="Bhuvan Sai Reddy, home">
          <img
            src="assets/img/monogram.svg"
            alt=""
            width="40"
            height="40"
            decoding="async"
          />
        </a>
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label="Open navigation"
          aria-expanded="false"
          aria-controls="site-menu"
          hidden
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <use href="assets/img/icons.svg#menu"></use>
          </svg>
        </button>
        <ul className="nav-links" id="site-menu">
          <li>
            <a href="#hero" aria-current="location">
              Home
            </a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#project">Projects</a>
          </li>
          <li>
            <a href="#pulse">Pulse</a>
          </li>
          <li>
            <a href="#tech-stack">Technology</a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
          <li>
            <a href="#footer">Contact</a>
          </li>
        </ul>
        <div className="nav-actions">
          <button
            className="icon-button mobile-search"
            data-open-search=""
            type="button"
            aria-label="Search portfolio"
            hidden
          >
            <svg aria-hidden="true">
              <use href="assets/img/icons.svg#search"></use>
            </svg>
          </button>
          <a
            className="icon-button nav-social"
            href="https://github.com/bhuvan-reddyy"
            aria-label="GitHub"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <use href="assets/img/icons.svg#github"></use>
            </svg>
          </a>
          <a
            className="icon-button nav-social"
            href="https://www.linkedin.com/in/bhuvan-reddyy"
            aria-label="LinkedIn"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <use href="assets/img/icons.svg#linkedin"></use>
            </svg>
          </a>
          <a
            className="button nav-resume"
            href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
            target="_blank"
            rel="noopener"
          >
            View Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
