import React from "react";
import { ArrowUpRight, Github } from "lucide-react";

const ProjectCard = ({ project }) => {
  const primaryUrl = project.liveUrl || project.githubUrl || "";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-foreground/25 hover:-translate-y-0.5">
      {primaryUrl ? (
        <a
          href={primaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {project.status && (
            <span className="absolute top-3 right-3 rounded-full border border-border/70 bg-background/90 backdrop-blur-sm px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brand">
              {project.status}
            </span>
          )}
        </a>
      ) : (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {project.status && (
            <span className="absolute top-3 right-3 rounded-full border border-border/70 bg-background/90 backdrop-blur-sm px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brand">
              {project.status}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        {primaryUrl ? (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start justify-between gap-2"
          >
            <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
          </a>
        ) : (
          <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
            {project.title}
          </h3>
        )}

        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground flex-1">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm font-medium">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-foreground hover:text-brand transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>{project.liveUrl ? "Source Code" : "View on GitHub"}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
