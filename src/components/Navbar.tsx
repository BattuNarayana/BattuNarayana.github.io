import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Moon, Sun, Command, Download } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

type NavbarProps = {
  onOpenPalette: () => void;
};

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const active = useActiveSection(navLinks.map((l) => l.href.slice(1)));

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-4">
        <nav className="flex items-center justify-between rounded-2xl border border-border bg-surface/70 backdrop-blur-xl px-4 py-2.5 shadow-[0_1px_2px_rgb(0_0_0_/_0.4),0_8px_24px_-8px_rgb(0_0_0_/_0.5)]">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#home");
            }}
            className="font-display font-bold text-sm tracking-tight"
          >
            NB<span className="text-accent">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-lg transition-colors relative",
                    active === link.href.slice(1)
                      ? "text-text"
                      : "text-muted hover:text-text"
                  )}
                >
                  {link.label}
                  {active === link.href.slice(1) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-surface-2 border border-border"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenPalette}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border text-muted text-xs hover:text-text hover:border-border-strong transition-colors"
              aria-label="Open command palette"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="font-mono">K</span>
            </button>
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-muted hover:text-text hover:bg-surface-2 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-strong transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
            <button
              className="md:hidden p-2 rounded-lg text-muted hover:text-text hover:bg-surface-2"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 overflow-hidden rounded-2xl border border-border bg-surface/95 backdrop-blur-xl"
            >
              <ul className="flex flex-col p-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNav(link.href)}
                      className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-muted hover:text-text hover:bg-surface-2"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
                <li className="mt-1 border-t border-border pt-2">
                  <a
                    href={profile.resumeUrl}
                    download
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm bg-accent text-white font-medium"
                  >
                    <Download className="w-4 h-4" /> Download Resume
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
