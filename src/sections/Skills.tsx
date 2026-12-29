import { motion } from "framer-motion";
import { Code2, Layout, Server, Database, Wrench, BrainCircuit } from "lucide-react";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const icons = [Code2, Layout, Server, Database, Wrench, BrainCircuit];

export function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for"
          description="Not an exhaustive list — the stack I'm most fluent in, and use across my projects."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((category, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={category.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-border bg-surface p-5 h-full hover:border-border-strong transition-colors"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="p-1.5 rounded-lg bg-accent-soft text-accent">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-semibold text-sm text-text">{category.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="px-2.5 py-1 rounded-lg bg-surface-2 text-xs text-muted font-mono"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
