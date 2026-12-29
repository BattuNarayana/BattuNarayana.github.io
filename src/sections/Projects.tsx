import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const filters = ["All", "Featured", ...Array.from(new Set(projects.map((p) => p.tag)))];

export function Projects() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesFilter =
        filter === "All" ? true : filter === "Featured" ? Boolean(p.featured) : p.tag === filter;
      const matchesQuery =
        query.trim().length === 0 ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  return (
    <section id="projects" className="py-28 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Five selected projects focused on developer workflows, software analysis and automation."
        />

        <Reveal className="flex flex-col sm:flex-row gap-3 mb-8" delay={0.1}>
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-sm text-text placeholder:text-faint outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                  filter === f
                    ? "bg-accent text-white border-accent"
                    : "border-border text-muted hover:text-text hover:border-border-strong"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <p className="text-sm text-muted py-16 text-center">No projects match that search.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project, i) => (
              <Reveal key={project.slug} delay={Math.min(i * 0.05, 0.3)}>
                <ProjectCard project={project} onOpen={setActive} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
