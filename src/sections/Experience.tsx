
import { Briefcase, GraduationCap, Award } from "lucide-react";
import { experience, type ExperienceItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const icons: Record<ExperienceItem["type"], typeof Briefcase> = {
  internship: Briefcase,
  academic: GraduationCap,
  training: Award,
};

const updatedExperience: ExperienceItem[] = [
  {
    type: "training",
    date: "October 2026",
    org: "Tata Consultancy Services (TCS)",
    title: "TCS National Qualifier Test (NQT)",
    description:
      "Completed the TCS National Qualifier Test, covering quantitative aptitude, logical reasoning, verbal ability and programming. Received the official NQT scorecard with a validity of two years.",
  },
  ...experience.filter(
    (item) =>
      !`${item.org} ${item.title}`.toLowerCase().includes("beingzero") &&
      !`${item.org} ${item.title}`.toLowerCase().includes("nqt")
  ),
];

export function Experience() {
  return (
    <section id="experience" className="py-28 border-t border-border">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Career Journey"
          title="Professional Milestones"
        />

        <ol className="relative border-l border-border ml-3">
          {updatedExperience.map((item, i) => {
            const Icon = icons[item.type];

            return (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.08}
                className="relative mb-10 ml-7 last:mb-0"
              >
                <span className="absolute -left-[41px] top-0 grid place-items-center w-6 h-6 rounded-full bg-surface border border-border-strong">
                  <Icon className="w-3 h-3 text-accent" />
                </span>

                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-accent">
                    {item.date}
                  </span>

                  <span className="text-faint">·</span>

                  <span className="text-xs text-muted">
                    {item.org}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-text">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-sm text-muted leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
