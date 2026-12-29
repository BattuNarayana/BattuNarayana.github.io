import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex flex-col rounded-2xl border border-border bg-surface overflow-hidden hover:border-border-strong transition-colors"
    >
      <button
        onClick={() => onOpen(project)}
        className="relative aspect-[16/10] w-full overflow-hidden bg-surface-2 text-left"
        aria-label={`Open case study for ${project.title}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-faint">
            <Layers className="w-8 h-8" strokeWidth={1.25} />
            <span className="font-mono text-[11px] tracking-wide">{project.tag}</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
      </button>

      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <span className="font-mono text-[11px] tracking-wide text-accent">{project.tag}</span>
          <h3 className="mt-1 font-display font-semibold text-text leading-snug">{project.title}</h3>
        </div>
        <p className="text-sm text-muted leading-relaxed line-clamp-3">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-full border border-border text-[11px] font-mono text-muted"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="px-2 py-0.5 rounded-full border border-border text-[11px] font-mono text-faint">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-border mt-1">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" /> Live
            </a>
          )}
          <button
            onClick={() => onOpen(project)}
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-strong transition-colors"
          >
            Case study <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
