import { motion } from "framer-motion";
import { useMemo } from "react";

type Node = { id: string; x: number; y: number; r: number; label: string };
type Edge = { from: string; to: string };

const nodes: Node[] = [
  { id: "core", x: 260, y: 220, r: 10, label: "core-service" },
  { id: "auth", x: 120, y: 120, r: 6, label: "auth" },
  { id: "billing", x: 400, y: 110, r: 6, label: "billing" },
  { id: "graph", x: 420, y: 260, r: 7, label: "graph-engine" },
  { id: "api", x: 150, y: 300, r: 6, label: "api-gateway" },
  { id: "notify", x: 340, y: 340, r: 5, label: "notify" },
  { id: "db", x: 90, y: 220, r: 6, label: "db" },
  { id: "ai", x: 480, y: 180, r: 5, label: "ai-layer" },
];

const edges: Edge[] = [
  { from: "core", to: "auth" },
  { from: "core", to: "billing" },
  { from: "core", to: "graph" },
  { from: "core", to: "api" },
  { from: "core", to: "notify" },
  { from: "api", to: "db" },
  { from: "auth", to: "db" },
  { from: "graph", to: "ai" },
  { from: "billing", to: "notify" },
];

function findNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export function DependencyGraph() {
  const paths = useMemo(
    () =>
      edges.map((e) => {
        const a = findNode(e.from);
        const b = findNode(e.to);
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - 24;
        return { d: `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`, key: `${e.from}-${e.to}` };
      }),
    []
  );

  return (
    <div className="relative w-full aspect-square max-w-[560px] mx-auto" aria-hidden="true">
      <svg viewBox="0 0 560 420" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7986ff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7986ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {paths.map((p, i) => (
          <motion.path
            key={p.key}
            d={p.d}
            fill="none"
            stroke="var(--color-border-strong)"
            strokeWidth={1.25}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.15 * i, ease: "easeOut" }}
          />
        ))}

        {paths.map((p, i) => (
          <motion.circle
            key={`pulse-${p.key}`}
            r={2.2}
            fill="var(--color-accent)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 2.4,
              delay: 1 + i * 0.3,
              repeat: Infinity,
              repeatDelay: nodes.length * 0.4,
              ease: "linear",
            }}
          >
            <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${1 + i * 0.3}s`} path={p.d} />
          </motion.circle>
        ))}

        {nodes.map((n, i) => (
          <g key={n.id}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={n.r + 14}
              fill="url(#nodeGlow)"
              initial={{ opacity: 0 }}
              animate={{ opacity: n.id === "core" ? 0.8 : 0.3 }}
              transition={{ duration: 1, delay: 0.6 + i * 0.08 }}
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.id === "core" ? "var(--color-accent)" : "var(--color-surface-2)"}
              stroke={n.id === "core" ? "var(--color-accent-strong)" : "var(--color-border-strong)"}
              strokeWidth={1.5}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08, ease: "backOut" }}
            />
            <motion.text
              x={n.x}
              y={n.y - n.r - 10}
              textAnchor="middle"
              className="font-mono select-none"
              fontSize={10}
              fill="var(--color-muted)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 + i * 0.08 }}
            >
              {n.label}
            </motion.text>
          </g>
        ))}
      </svg>
    </div>
  );
}
