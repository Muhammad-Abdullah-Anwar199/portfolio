import "../components/project.css";

function ProjectCard({ title, description, tech }) {
  return (
    <div className="project-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <p><strong>Tech:</strong> {tech}</p>
    </div>
  );
}

export default ProjectCard;