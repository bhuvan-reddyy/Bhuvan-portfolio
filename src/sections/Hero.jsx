import { useState } from "react";
import ParticlePortrait from "../features/portrait/ParticlePortrait.jsx";

export default function Hero() {
  const [replay, setReplay] = useState(0);
  return (
    <section
      className="hero portrait-hero"
      id="hero"
      aria-labelledby="hero-heading"
    >
      <div className="hero-backdrop" aria-hidden="true">
        <canvas id="network"></canvas>
      </div>
      <ParticlePortrait replay={replay} />
      <div className="shell hero-inner">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-name">
              <span></span> DESIGN. ENGINEER. INNOVATE.
            </p>
            <h1 id="hero-heading">
              <span>Bhuvan Sai</span>
              <span className="gradient-text">Reddy.</span>
            </h1>
            <p className="hero-role">
              <span className="sr-only">
                Full Stack Software Engineer, Enterprise Application Developer,
                Cloud Application Engineer, AI Integration Engineer, and Data
                Engineer
              </span>
              <span id="rotating-role" aria-hidden="true">
                Full Stack Software Engineer
              </span>
            </p>
            <p className="hero-statement" id="hero-statement">
              Building Enterprise Applications.
            </p>
            <p className="hero-summary">
              I engineer enterprise-grade applications, scalable backend
              services, intelligent automation, cloud integrations, and
              data-driven platforms. My experience spans full-stack software
              development, investment compliance applications, enterprise data
              engineering, and product analytics.
            </p>
            <p className="current">
              <span aria-hidden="true"></span>{" "}
              <strong className="mobile-current-title">
                Full Stack Application Developer at
              </strong>
              <em className="desktop-current-title">
                Currently engineering enterprise solutions at
              </em>{" "}
              <strong>MFS Investment Management</strong>
            </p>
            <div className="actions">
              <a
                className="button button-primary"
                href="#project"
                data-cursor="EXPLORE"
              >
                Explore My Work{" "}
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#arrow"></use>
                </svg>
              </a>
              <a
                className="button"
                href="assets/cv/dotnet/Bhuvan_Sai_Reddy_Resume.pdf?v=20261204-2"
                download
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#download"></use>
                </svg>{" "}
                Download Resume
              </a>
              <a className="button button-quiet" href="#footer">
                Let’s Connect
              </a>
            </div>
            <button
              className="button portrait-replay"
              type="button"
              onClick={() => setReplay((value) => value + 1)}
            >
              <span aria-hidden="true">↻</span> Replay portrait
            </button>
            <div className="socials">
              <a
                className="icon-button"
                href="https://www.linkedin.com/in/bhuvan-reddyy"
                aria-label="LinkedIn"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#linkedin"></use>
                </svg>
              </a>
              <a
                className="icon-button"
                href="https://github.com/bhuvan-reddyy"
                aria-label="GitHub"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href="assets/img/icons.svg#github"></use>
                </svg>
              </a>
              <button
                className="button button-quiet motion-toggle"
                type="button"
                aria-pressed="false"
                hidden
              >
                Pause motion
              </button>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <ul className="stats" aria-label="Portfolio statistics">
            <li>
              <strong data-count="2" data-pad="2">
                02
              </strong>
              <span>Companies</span>
            </li>
            <li>
              <strong data-count="6" data-pad="2">
                06
              </strong>
              <span>Selected Projects</span>
            </li>
            <li>
              <strong>5+</strong>
              <span>Years of Professional Experience</span>
            </li>
          </ul>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About">
            <span aria-hidden="true"></span>
          </a>
        </div>
        <div className="mobile-home" hidden>
          <a className="mobile-feature card" href="#gmt">
            <img
              alt=""
              width="960"
              height="560"
              src="assets/img/gmt-showcase.svg"
              decoding="async"
            />
            <span>
              <small>Featured project</small>
              <strong>GMT-Manager</strong>
            </span>
            <svg aria-hidden="true">
              <use href="assets/img/icons.svg#arrow"></use>
            </svg>
          </a>
          <div className="mobile-quick">
            <a className="button" href="#experience">
              Experience
            </a>
            <a className="button" href="#footer">
              Contact
            </a>
            <a className="button" href="https://github.com/bhuvan-reddyy">
              GitHub
            </a>
            <a
              className="button"
              href="https://www.linkedin.com/in/bhuvan-reddyy"
            >
              LinkedIn
            </a>
          </div>
          <p>
            <time data-boston-day=""></time> <time data-boston-time=""></time>
          </p>
        </div>
      </div>
    </section>
  );
}
