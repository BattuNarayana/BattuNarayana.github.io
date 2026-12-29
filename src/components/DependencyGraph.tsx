
import { motion } from "framer-motion";
import { useMemo } from "react";

type Node = {
  id: string;
  x: number;
  y: number;
  r: number;
  label: string;
};

type Edge = {
  from: string;
  to: string;
};

const nodes: Node[] = [
  {
    id: "core",
    x: 280,
    y: 210,
    r: 11,
    label: "my_projects",
  },
  {
    id: "easedemo",
    x: 125,
    y: 105,
    r: 7,
    label: "easeDemo",
  },
  {
    id: "copylinker",
    x: 435,
    y: 105,
    r: 7,
    label: "CopyLinker",
  },
  {
    id: "impactgraph",
    x: 460,
    y: 255,
    r: 7,
    label: "ImpactGraph",
  },
  {
    id: "gitglance",
    x: 280,
    y: 350,
    r: 7,
    label: "GitGlance",
  },
  {
    id: "intellisort",
    x: 100,
    y: 255,
    r: 7,
    label: "IntelliSort",
  },
];

const edges: Edge[] = [
  { from: "core", to: "easedemo" },
  { from: "core", to: "copylinker" },
  { from: "core", to: "impactgraph" },
  { from: "core", to: "gitglance" },
  { from: "core", to: "intellisort" },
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

        return {
          d: `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`,
          key: `${e.from}-${e.to}`,
        };
      }),
    []
  );

  return (
    <div
      className="relative w-full aspect-square max-w-[560px] mx-auto"
      role="img"
      aria-label="My project ecosystem: easeDemo, CopyLinker, ImpactGraph, GitGlance and IntelliSort"
    >
      <svg
        viewBox="0 0 560 420"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <radialGradient
            id="nodeGlow"
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop
              offset="0%"
              stopColor="#7986ff"
              stopOpacity="0.55"
            />

            <stop
              offset="100%"
              stopColor="#7986ff"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        {/* Project connections */}

        {paths.map((p, i) => (
          <motion.path
            key={p.key}
            d={p.d}
            fill="none"
            stroke="var(--color-border-strong)"
            strokeWidth={1.25}
            initial={{
              pathLength: 0,
              opacity: 0,
            }}
            animate={{
              pathLength: 1,
              opacity: 1,
            }}
            transition={{
              duration: 1.1,
              delay: 0.15 * i,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Animated connection pulses */}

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
            <animateMotion
              dur="2.4s"
              repeatCount="indefinite"
              begin={`${1 + i * 0.3}s`}
              path={p.d}
            />
          </motion.circle>
        ))}

        {/* Project nodes */}

        {nodes.map((n, i) => (
          <g key={n.id}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={n.r + 14}
              fill="url(#nodeGlow)"
              initial={{ opacity: 0 }}
              animate={{
                opacity: n.id === "core" ? 0.8 : 0.3,
              }}
              transition={{
                duration: 1,
                delay: 0.6 + i * 0.08,
              }}
            />

            <motion.circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={
                n.id === "core"
                  ? "var(--color-accent)"
                  : "var(--color-surface-2)"
              }
              stroke={
                n.id === "core"
                  ? "var(--color-accent-strong)"
                  : "var(--color-border-strong)"
              }
              strokeWidth={1.5}
              initial={{
                scale: 0,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              transition={{
                duration: 0.5,
                delay: 0.5 + i * 0.08,
                ease: "backOut",
              }}
            />

            <motion.text
              x={n.x}
              y={n.y - n.r - 12}
              textAnchor="middle"
              className="font-mono select-none"
              fontSize={n.id === "core" ? 14 : 13}
              fontWeight={n.id === "core" ? 600 : 400}
              fill={
                n.id === "core"
                  ? "var(--color-accent)"
                  : "var(--color-text)"
              }
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.9 + i * 0.08,
              }}
            >
              {n.label}
            </motion.text>
          </g>
        ))}
      </svg>
    </div>
  );
}
