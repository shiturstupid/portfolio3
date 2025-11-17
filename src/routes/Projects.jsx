// src/routes/Projects.jsx
import ProjectCard from "../components/ProjectCard.jsx";
import { PROJECTS } from "../data/projects.js";

export default function Projects() {
  return (
    <section className="page projects">
      <h1>Projects</h1>
      <div className="cards-grid">
        {PROJECTS.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}
