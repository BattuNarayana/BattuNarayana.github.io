import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-14 max-w-2xl", align === "center" && "mx-auto text-center")}>
      <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">{eyebrow}</span>
      <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-text">{title}</h2>
      {description && <p className="mt-4 text-muted leading-relaxed">{description}</p>}
    </Reveal>
  );
}
