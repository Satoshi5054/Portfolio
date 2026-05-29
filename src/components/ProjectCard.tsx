import type { Project } from "../types/project";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps)=> {
  return (
    <div className="border border-slate-200 bg-gradient-to-br from-amber-50 via-white to-sky-50 rounded-[1.5rem] p-6 flex flex-col shadow-[0_18px_50px_rgba(15,23,42,0.07)]">
      <h3 className="text-2xl font-semibold mb-3 text-slate-900">
        {project.title}
      </h3>

      <p className="text-slate-600 mb-5">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="bg-slate-100 px-3 py-1 rounded-full text-sm text-slate-700 border border-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto flex gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-sky-500 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-blue-500"
        >
          GitHub
        </a>

        {project.linkedin && (
          <a
            href={project.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-sky-500 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-blue-500"
          >
            LinkedIn
          </a>
        )}

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-sky-200 px-4 py-2 rounded-lg text-sky-700 hover:bg-sky-50 transition-colors"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;