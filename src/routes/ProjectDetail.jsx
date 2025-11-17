// src/routes/ProjectDetail.jsx
import { useParams } from "react-router-dom";
import { PROJECTS } from "../data/projects.js";
import TechBadge from "../components/TechBadge.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS.find(p => String(p.id) === id);

  if (!project) return <h1>Project not found</h1>;

  return (
    <section className="page project-detail">
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <div className="badges">
        {project.tech.map(t => <TechBadge key={t} label={t} />)}
      </div>
      <ProgressBar value={project.progress} />
      <div className="links">
        {project.links.live && <a href={project.links.live}>Live Demo</a>}
        {project.links.repo && <a href={project.links.repo}>Code Repo</a>}
      </div>
    </section>
  );
}
