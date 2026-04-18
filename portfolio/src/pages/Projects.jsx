import ProjectCard from "../components/ProjectCard";
import projectsData from "../data/projectsData";
import "../components/project.css";

function Projects() {
  return (
    <div className="projects-page">

      <h1 className="projects-title">My Projects</h1>

      <div className="projects-container">
        {projectsData.map((project, index) => (
          <div
            key={index}
            style={{ animationDelay: `${index * 0.2}s` }}   // 🔥 stagger animation
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              tech={project.tech}
            />
          </div>
        ))}
      </div>

    </div>
  );
}

export default Projects;