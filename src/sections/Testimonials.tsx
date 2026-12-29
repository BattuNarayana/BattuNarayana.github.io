import { Quote } from "lucide-react";
import { testimonials } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Testimonials() {
  return (
    <section className="py-28 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Principles" title="How I approach engineering" />
        <div className="grid sm:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="rounded-2xl border border-border bg-surface p-6 h-full flex flex-col">
                <Quote className="w-5 h-5 text-accent mb-4" />
                <p className="text-sm text-muted leading-relaxed flex-1">{t.quote}</p>
                <div className="mt-5 pt-4 border-t border-border">
                  <p className="text-sm font-medium text-text">{t.name}</p>
                  <p className="text-xs text-faint">{t.title}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
