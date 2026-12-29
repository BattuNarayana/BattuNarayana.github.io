import { GraduationCap, Sparkles } from "lucide-react";
import { about, profile } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="about" className="py-28 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="About" title="A little about how I work" />

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-muted leading-relaxed text-[15px]">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.3} className="flex flex-wrap gap-2 pt-2">
              {about.focusAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-surface text-xs text-text"
                >
                  <Sparkles className="w-3 h-3 text-accent" />
                  {area}
                </span>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-border bg-surface p-6 h-full">
              <div className="flex items-center gap-2 text-accent mb-4">
                <GraduationCap className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-wider">Education</span>
              </div>
              <p className="font-display font-semibold text-text">{profile.education.degree}</p>
              <p className="text-sm text-muted mt-1">{profile.education.college}</p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-display font-bold text-text">{profile.education.cgpa}</p>
                  <p className="text-xs text-muted mt-0.5">CGPA</p>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-text">{profile.education.batch}</p>
                  <p className="text-xs text-muted mt-0.5">Graduating</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
