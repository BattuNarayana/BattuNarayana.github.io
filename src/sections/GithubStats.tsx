import { useEffect, useState } from "react";
import { Users, GitFork, Star, BookMarked } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { profile, projects } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

type GhUser = {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
  bio: string | null;
};

type GhRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
};

const username = profile.socials.github.split("/").pop() ?? "";

export function GithubStats() {
  const [user, setUser] = useState<GhUser | null>(null);
  const [repos, setRepos] = useState<GhRepo[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
        ]);
        if (!userRes.ok || !repoRes.ok) throw new Error("GitHub API error");
        const userData = (await userRes.json()) as GhUser;
        const repoData = (await repoRes.json()) as GhRepo[];
        if (!cancelled) {
          setUser(userData);
          setRepos(repoData.filter((repo) => projects.some((project) => project.slug === repo.name.toLowerCase().replace(/[^a-z0-9]/g, ""))).sort((a, b) => b.stargazers_count - a.stargazers_count));
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <Reveal className="lg:col-span-1">
        <div className="rounded-2xl border border-border bg-surface p-6 h-full flex flex-col">
          <div className="flex items-center gap-2 text-accent mb-5">
            <GithubIcon className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-wider">GitHub</span>
          </div>

          {status === "loading" && <StatsSkeleton />}

          {status === "error" && (
            <p className="text-sm text-muted">
              Live stats are unavailable right now.{" "}
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-accent underline">
                View profile directly
              </a>
              .
            </p>
          )}

          {status === "ready" && user && (
            <>
              <div className="flex items-center gap-3 mb-5">
                <img src={user.avatar_url} alt={username} className="w-11 h-11 rounded-full border border-border" />
                <div>
                  <p className="font-display font-semibold text-text text-sm">@{username}</p>
                  <p className="text-xs text-muted line-clamp-1">{user.bio ?? "Software Engineer"}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-auto">
                <Stat icon={BookMarked} value={user.public_repos} label="Repos" />
                <Stat icon={Users} value={user.followers} label="Followers" />
                <Stat icon={Users} value={user.following} label="Following" />
              </div>
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs text-text hover:border-accent hover:text-accent transition-colors"
              >
                View full profile
              </a>
            </>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-2">
        <div className="rounded-2xl border border-border bg-surface p-6 h-full">
          <div className="flex items-center gap-2 text-accent mb-5">
            <Star className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-wider">Selected Repositories</span>
          </div>

          {status === "loading" && (
            <div className="grid sm:grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 rounded-xl bg-surface-2 animate-pulse" />
              ))}
            </div>
          )}

          {status === "ready" && repos.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-border p-4 hover:border-border-strong transition-colors block"
                >
                  <p className="font-mono text-sm text-text truncate">{repo.name}</p>
                  <p className="text-xs text-muted mt-1 line-clamp-2 min-h-[2.2em]">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-faint">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3" /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3 h-3" /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          {status === "ready" && repos.length === 0 && (
            <p className="text-sm text-muted">No matching public project repositories found.</p>
          )}

          {status === "error" && <p className="text-sm text-muted">Couldn't load repositories right now.</p>}
        </div>
      </Reveal>
    </div>
  );
}

function Stat({ icon: Icon, value, label }: { icon: typeof Users; value: number; label: string }) {
  return (
    <div className="rounded-lg bg-surface-2 p-2.5 text-center">
      <Icon className="w-3.5 h-3.5 text-muted mx-auto mb-1" />
      <p className="font-display font-semibold text-sm text-text">{value}</p>
      <p className="text-[10px] text-faint">{label}</p>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-surface-2 animate-pulse" />
        <div className="space-y-2">
          <div className="h-3 w-24 rounded bg-surface-2 animate-pulse" />
          <div className="h-2.5 w-32 rounded bg-surface-2 animate-pulse" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 rounded-lg bg-surface-2 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
