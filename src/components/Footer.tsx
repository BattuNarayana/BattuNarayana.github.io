import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-faint font-mono">
          © {new Date().getFullYear()} {profile.name}. Built from scratch.
        </p>
        <p className="text-xs text-faint">
          React · TypeScript · Tailwind CSS · Framer Motion
        </p>
      </div>
    </footer>
  );
}
