import Header from "./layout/Header.jsx";
import PageEffects from "./layout/PageEffects.jsx";
import PageUtilities from "./layout/PageUtilities.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Experience from "./sections/Experience.jsx";
import Projects from "./sections/Projects.jsx";
import Playground from "./sections/Playground.jsx";
import DeveloperPulse from "./sections/DeveloperPulse.jsx";
import Technology from "./sections/Technology.jsx";
import Service from "./sections/Service.jsx";
import Education from "./sections/Education.jsx";
import Certification from "./sections/Certification.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  return (
    <>
      <PageEffects />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Playground />
        <DeveloperPulse />
        <Technology />
        <Service />
        <Education />
        <Certification />
        <Contact />
      </main>
      <PageUtilities />
    </>
  );
}
