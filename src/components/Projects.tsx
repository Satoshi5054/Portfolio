import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section
      id="projects"
      className="px-4 sm:px-6 lg:px-8 py-20 max-w-screen-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-4 text-slate-900">
        Projects
      </h2>
      <p className="text-slate-600 mb-8">Visit the linkedIn links for screenshots and details</p>
      <div className="grid lg:grid-cols-2 gap-6 xl:gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;