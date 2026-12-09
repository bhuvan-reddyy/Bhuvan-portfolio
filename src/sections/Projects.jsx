import ProjectGmt from "../features/projects/ProjectGmt.jsx";
import ProjectEsg from "../features/projects/ProjectEsg.jsx";
import ProjectStaysphere from "../features/projects/ProjectStaysphere.jsx";
import ProjectH1b from "../features/projects/ProjectH1b.jsx";
import ProjectAirbnbAnalytics from "../features/projects/ProjectAirbnbAnalytics.jsx";
import ProjectWeatherEtl from "../features/projects/ProjectWeatherEtl.jsx";

export default function Projects() {
  return (
    <section className="section projects-section" id="project">
      <div className="shell">
        <header className="section-heading reveal">
          <p className="eyebrow">Selected Work</p>
          <h2>Projects</h2>
          <p>Four case studies and two analytics projects.</p>
        </header>
        <div
          className="filters"
          data-filters="projects"
          role="group"
          aria-label="Filter projects"
          hidden
        >
          <button type="button" data-filter="all" aria-pressed="true">
            All Projects
          </button>
          <button type="button" data-filter="full" aria-pressed="false">
            Full Stack
          </button>
          <button type="button" data-filter="cloud" aria-pressed="false">
            AI &amp; Cloud
          </button>
          <button type="button" data-filter="data" aria-pressed="false">
            Data Engineering
          </button>
          <button type="button" data-filter="analytics" aria-pressed="false">
            Analytics
          </button>
        </div>
        <p className="sr-only" id="projects-status" role="status"></p>
        <div className="projects-grid" id="projects-grid">
          <ProjectGmt />
          <ProjectEsg />
          <ProjectStaysphere />
          <ProjectH1b />
          <ProjectAirbnbAnalytics />
          <ProjectWeatherEtl />
        </div>
      </div>
    </section>
  );
}
