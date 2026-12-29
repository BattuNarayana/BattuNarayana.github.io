import { Code2, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { achievements, profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { GithubStats } from "./GithubStats";
import { LeetCode } from "./LeetCode";

export function Achievements() {
  return (
    <section id="achievements" className="py-28 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Achievements" title="By the numbers" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {achievements.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-border bg-surface p-6 text-center h-full">
                <p className="text-3xl sm:text-4xl font-display font-bold text-gradient">{stat.value}</p>
                <p className="mt-2 text-xs text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="flex flex-wrap gap-3">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-text hover:border-accent hover:text-accent transition-colors"
          >
            <GithubIcon className="w-4 h-4" /> GitHub
          </a>
          <a
            href={profile.socials.leetcode}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-text hover:border-accent hover:text-accent transition-colors"
          >
            <Code2 className="w-4 h-4" /> LeetCode
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-text hover:border-accent hover:text-accent transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" /> LinkedIn
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-strong transition-colors"
          >
            <Download className="w-4 h-4" /> Resume
          </a>
        </Reveal>

        <div className="mt-14 space-y-4">
          <GithubStats />
          <LeetCode />
        </div>
      </div>
    </section>
  );
}
