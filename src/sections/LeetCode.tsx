import { Code2, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";

// Historical solved count; update after checking the linked profile.
const totalSolved = 400;

export function LeetCode() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 text-accent">
          <Code2 className="w-4 h-4" />
          <span className="font-mono text-xs uppercase tracking-wider">LeetCode</span>
        </div>
        <a
          href={profile.socials.leetcode}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs text-muted hover:text-accent transition-colors"
        >
          View profile <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid sm:grid-cols-[auto_1fr] gap-8 items-center">
        <div className="flex sm:flex-col items-center gap-6 sm:gap-4">
          <div className="text-center">
            <p className="text-4xl font-display font-bold text-gradient">{totalSolved}+</p>
            <p className="text-xs text-muted mt-1">Problems Solved</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-muted">Data structures, algorithms and interview problem-solving.</p>
          <p className="text-xs text-faint">Historical solved count. Visit the linked profile for current statistics and difficulty breakdown.</p>
        </div>
      </div>

    </div>
  );
}
