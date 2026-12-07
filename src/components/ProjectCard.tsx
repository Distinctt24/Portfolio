import type { Project } from "./data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/8 bg-[#111111] p-5 transition duration-200 hover:border-white/18">
      <div>
        {/* Top Metadata Row (Matches Reference KPI Cards) */}
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight text-white">
            {project.title}
          </h3>
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          )}
        </div>

        {/* Framed Preview Image */}
        <div className="mt-4 overflow-hidden rounded-xl border border-white/6 bg-[#171717]">
          <img
            src={project.image}
            alt={project.title}
            className="aspect-16/10 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          {project.description}
        </p>
      </div>

      {/* Nested Bottom Tray (Matches Reference Sub-Card Pattern) */}
      <div className="mt-5 rounded-xl border border-white/6 bg-[#171717] p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/8 bg-[#111111] px-2 py-0.5 text-[11px] font-medium text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-white/6 pt-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-medium text-black transition hover:bg-neutral-200"
            >
              <span>{project.liveLabel ?? "Live Demo"}</span>
              <span aria-hidden="true">&nearr;</span>
            </a>
          ) : (
            <span className="text-xs text-neutral-500">Private build</span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-neutral-400 transition hover:text-white"
            >
              Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
