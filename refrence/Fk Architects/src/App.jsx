import { useEffect } from "react";
import { useGlobal } from "./context/GlobalContext";
import Hero from "./components/Hero";
import DisciplineCards from "./components/DisciplineCards";
import Projects from "./components/Projects";
import TechnicalDrawings from "./components/TechnicalDrawings";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";

function SectionObserver() {
  const { setActiveSection } = useGlobal();
  useEffect(() => {
    const sections = document.querySelectorAll("[data-section]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setActiveSection]);
  return null;
}

export default function App() {
  return (
    <div>
      <SectionObserver />
      <Hero />
      <DisciplineCards />
      <Projects />
      <TechnicalDrawings />
      <Services />
      <About />
      <Contact />
    </div>
  );
}
