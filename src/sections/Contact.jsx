export default function Contact() {
  return (
    <section className="section contact-section" id="footer">
      <div className="shell contact-panel card reveal">
        <canvas
          className="sphere contact-sphere"
          data-sphere=""
          aria-hidden="true"
        ></canvas>
        <div>
          <header className="section-heading reveal">
            <p className="eyebrow">Contact</p>
            <h2>Let’s Build Something Extraordinary.</h2>
            <p>
              I enjoy solving complex engineering challenges, designing scalable
              applications, building intelligent systems, and transforming data
              into meaningful digital experiences.
            </p>
          </header>
          <div className="actions">
            <a
              className="button button-primary"
              href="mailto:bhuvann.reddyy@email.com"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#mail"></use>
              </svg>
              Email Me
            </a>
            <a
              className="button "
              href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
              download
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#download"></use>
              </svg>
              Download Resume
            </a>
          </div>
        </div>
        <address className="contact-links">
          <div className="email-row">
            <a id="email-address" href="mailto:bhuvann.reddyy@email.com">
              bhuvann.reddyy@email.com
            </a>
            <button className="button copy-email" type="button" hidden>
              Copy email
            </button>
          </div>
          <p id="copy-status" role="status"></p>
          <div className="contact-secondary">
            <a href="tel:+18608059244">(860) 805-9244</a>
            <a
              className="text-link"
              href="https://wa.me/18608059244"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#arrow"></use>
              </svg>
            </a>
          </div>
          <div className="contact-secondary">
            <a
              className="text-link"
              href="https://www.linkedin.com/in/bhuvan-reddyy"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#arrow"></use>
              </svg>
            </a>
            <a
              className="text-link"
              href="https://github.com/bhuvan-reddyy"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <use href="assets/img/icons.svg#arrow"></use>
              </svg>
            </a>
          </div>
          <button
            className="button"
            type="button"
            data-share-portfolio=""
            hidden
          >
            Share portfolio
          </button>
          <p data-share-status="" role="status"></p>
        </address>
      </div>
    </section>
  );
}
