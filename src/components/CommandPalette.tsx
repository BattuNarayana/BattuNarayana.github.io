import { Command } from "cmdk";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  User,
  FolderGit2,
  Sparkles,
  Trophy,
  Briefcase,
  Mail,
  Code2,
  Download,
} from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "#home": Home,
  "#about": User,
  "#projects": FolderGit2,
  "#skills": Sparkles,
  "#achievements": Trophy,
  "#experience": Briefcase,
  "#contact": Mail,
};

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onOpenChange]);

  const go = (href: string) => {
    onOpenChange(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const external = (url: string) => {
    onOpenChange(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            className="fixed z-[101] left-1/2 top-28 -translate-x-1/2 w-[92vw] max-w-lg"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
          >
            <Command
              className="rounded-2xl border border-border-strong bg-surface shadow-[0_20px_60px_-15px_rgb(0_0_0_/_0.7)] overflow-hidden"
              label="Command Palette"
            >
              <div className="flex items-center border-b border-border px-4">
                <Command.Input
                  autoFocus
                  placeholder="Jump to a section, or open a profile..."
                  className="w-full bg-transparent py-3.5 text-sm text-text placeholder:text-faint outline-none font-body"
                />
              </div>
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-muted">No results found.</Command.Empty>
                <Command.Group heading="Navigate" className="text-xs text-faint px-2 py-1.5 font-mono uppercase tracking-wider">
                  {navLinks.map((link) => {
                    const Icon = icons[link.href] ?? Home;
                    return (
                      <Command.Item
                        key={link.href}
                        onSelect={() => go(link.href)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-text cursor-pointer aria-selected:bg-surface-2 data-[selected=true]:bg-surface-2"
                      >
                        <Icon className="w-4 h-4 text-muted" />
                        {link.label}
                      </Command.Item>
                    );
                  })}
                </Command.Group>
                <Command.Group heading="Profiles" className="text-xs text-faint px-2 py-1.5 font-mono uppercase tracking-wider mt-1">
                  <Command.Item
                    onSelect={() => external(profile.socials.github)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-text cursor-pointer aria-selected:bg-surface-2 data-[selected=true]:bg-surface-2"
                  >
                    <GithubIcon className="w-4 h-4 text-muted" /> GitHub
                  </Command.Item>
                  <Command.Item
                    onSelect={() => external(profile.socials.leetcode)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-text cursor-pointer aria-selected:bg-surface-2 data-[selected=true]:bg-surface-2"
                  >
                    <Code2 className="w-4 h-4 text-muted" /> LeetCode
                  </Command.Item>
                  <Command.Item
                    onSelect={() => external(profile.socials.linkedin)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-text cursor-pointer aria-selected:bg-surface-2 data-[selected=true]:bg-surface-2"
                  >
                    <LinkedinIcon className="w-4 h-4 text-muted" /> LinkedIn
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      onOpenChange(false);
                      const a = document.createElement("a");
                      a.href = profile.resumeUrl;
                      a.download = "";
                      a.click();
                    }}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-text cursor-pointer aria-selected:bg-surface-2 data-[selected=true]:bg-surface-2"
                  >
                    <Download className="w-4 h-4 text-muted" /> Download Resume
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
