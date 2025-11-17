// src/components/ProjectCard.jsx
import { useNavigate } from "react-router-dom";
import TechBadge from "./TechBadge.jsx";
import ProgressBar from "./ProgressBar.jsx";

export default function ProjectCard({ project }) {
  const navigate = useNavigate();
  return (
    <article className="project-card">
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <div className="badges">
        {project.tech.map(t => <TechBadge key={t} label={t} />)}
      </div>
      <ProgressBar value={project.progress} />
      <button onClick={() => navigate(`/projects/${project.id}`)}>
        View Details
      </button>
    </article>
  );
}
