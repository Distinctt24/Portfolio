import { projects } from "./data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-white/8 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Selected Projects
          </h2>
          <p className="mt-1 text-sm text-neutral-400">
            Web applications and interactive builds currently live.
          </p>
        </div>
        <span className="hidden text-xs text-neutral-500 sm:inline">
          {projects.length} projects
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
