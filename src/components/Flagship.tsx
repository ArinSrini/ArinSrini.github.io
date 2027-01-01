import { beamVariant } from "../lib/accent";
import { useEffect, useRef, useState } from "react";
import { BorderBeam } from "border-beam";
import { ThinkingOrb } from "thinking-orbs";
import { flagship } from "../content";
import { useReducedMotion, useTheme } from "../lib/hooks";
import "./Flagship.css";

type NodeId = "q" | "plan" | "a1" | "a2" | "a3" | "vec" | "graph" | "synth" | "report";

const nodes: Record<NodeId, { x: number; y: number; w: number; label: string; sub: string; info: string }> = {
  q: { x: 58, y: 200, w: 92, label: "Question", sub: "plain language", info: "Someone asks in plain language. No keywords, no need to know which report holds the answer." },
  plan: { x: 186, y: 200, w: 100, label: "Planner", sub: "decompose", info: "An LLM planner breaks the question into sub-tasks and routes each one to a specialist agent." },
  a1: { x: 330, y: 96, w: 104, label: "Agent A", sub: "specialist", info: "Specialist agents run in parallel. Each output is kept separate, so a wrong answer traces back to the step that caused it." },
  a2: { x: 330, y: 200, w: 104, label: "Agent B", sub: "specialist", info: "Specialist agents run in parallel. Each output is kept separate, so a wrong answer traces back to the step that caused it." },
  a3: { x: 330, y: 304, w: 104, label: "Agent C", sub: "specialist", info: "Specialist agents run in parallel. Each output is kept separate, so a wrong answer traces back to the step that caused it." },
  vec: { x: 268, y: 396, w: 118, label: "Vector index", sub: "embeddings", info: "Embeddings over every regional source: retrieval by meaning, not by keyword." },
  graph: { x: 400, y: 396, w: 118, label: "Knowledge graph", sub: "GraphRAG", info: "GraphRAG links entities across sources that vector search alone treats as unrelated." },
  synth: { x: 476, y: 200, w: 104, label: "Synthesis", sub: "traced claims", info: "Findings are consolidated into one answer, each claim tied to the agent and source that produced it." },
  report: { x: 596, y: 200, w: 84, label: "Report", sub: "auto-built", info: "A business-ready report, generated automatically. 73% less time than assembling it by hand." },
};

const edges: [NodeId, NodeId, boolean?][] = [
  ["q", "plan"],
  ["plan", "a1"],
  ["plan", "a2"],
  ["plan", "a3"],
  ["a1", "synth"],
  ["a2", "synth"],
  ["a3", "synth"],
  ["synth", "report"],
  ["a3", "vec", true],
  ["a3", "graph", true],
];

function edgePath(a: NodeId, b: NodeId) {
  const A = nodes[a];
  const B = nodes[b];
  if (b === "vec" || b === "graph") {
    return `M ${A.x} ${A.y + 20} C ${A.x} ${A.y + 50}, ${B.x} ${B.y - 50}, ${B.x} ${B.y - 18}`;
  }
  const x1 = A.x + A.w / 2;
  const x2 = B.x - B.w / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${A.y} C ${mx} ${A.y}, ${mx} ${B.y}, ${x2} ${B.y}`;
}

type OrbState = "working" | "searching" | "solving" | "connecting" | "weaving" | "composing" | "breathing";
const IDLE = "Hover a stage, or run an example query.";

const steps: { on: NodeId[]; status: string; orb?: OrbState }[] = [
  { on: ["q"], status: "“How did our brand do in Southeast Asia last quarter?”", orb: "breathing" },
  { on: ["plan"], status: "Planning: splitting it into 3 sub-questions…", orb: "weaving" },
  { on: ["a1", "a2", "a3"], status: "3 agents working in parallel…", orb: "working" },
  { on: ["a1", "a2", "a3", "vec", "graph"], status: "Retrieving by meaning, linking across sources…", orb: "searching" },
  { on: ["synth"], status: "Consolidating findings, tracing every claim…", orb: "connecting" },
  { on: ["report"], status: "Drafting the report…", orb: "composing" },
  { on: ["report"], status: "Report ready. Every claim traced to its agent and source." },
];

const CAPTIONS = [...new Set([IDLE, ...Object.values(nodes).map((n) => n.info), ...steps.map((s) => s.status)])];

export function Flagship() {
  const [hover, setHover] = useState<NodeId | null>(null);
  const [step, setStep] = useState(-1);
  const theme = useTheme();
  const reduced = useReducedMotion();
  const timers = useRef<number[]>([]);

  const run = () => {
    timers.current.forEach(clearTimeout);
    // 2.3 s per stage: slow enough to read each caption
    const STEP = 2300;
    timers.current = steps.map((_, i) => window.setTimeout(() => setStep(i), i * STEP));
    timers.current.push(window.setTimeout(() => setStep(-1), steps.length * STEP + 6400));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const lit = new Set<NodeId>(step >= 0 ? steps[step].on : []);
  const running = step >= 0 && step < steps.length - 1;
  const orb = step >= 0 && !hover ? steps[step].orb : undefined;
  const caption = hover ? nodes[hover].info : step >= 0 ? steps[step].status : IDLE;

  return (
    <article className="flag reveal" aria-labelledby="flag-title">
      <div className="flag-copy">
        <p className="mono muted">{flagship.context}</p>
        <h3 id="flag-title" className="flag-title">
          {flagship.title}
        </h3>
        <p className="flag-summary">{flagship.summary}</p>
        <ul className="flag-points">
          {flagship.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <dl className="flag-results">
          {flagship.results.map((r) => (
            <div key={r.label}>
              <dt className="tnum">{r.value}</dt>
              <dd className="muted">{r.label}</dd>
            </div>
          ))}
        </dl>
        <ul className="flag-stack">
          {flagship.stack.map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <BorderBeam
        className="flag-beam"
        size="md"
        colorVariant={beamVariant}
        theme={theme}
        strength={0.85}
        active={running && !reduced}
      >
      <figure className="flag-diagram" aria-label="Simplified architecture of the agent platform" aria-busy={running}>
        <div className="diagram-bar">
          <span className="mono">Simplified Architecture</span>
          <button className="chip run" onClick={run} disabled={running}>
            <span className="run-dot" aria-hidden /> Run an Example
          </button>
        </div>
        {/* No <title> here: browsers show it as a native tooltip that floats over the nodes. */}
        <svg
          viewBox="0 0 660 440"
          className={`diagram${step >= 0 ? " is-running" : ""}`}
          role="group"
          aria-label="Question to planner, three parallel agents using a vector index and knowledge graph, synthesis, report."
        >
          <defs>
            <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" className="grid-dot" />
            </pattern>
          </defs>
          <rect width="660" height="440" fill="url(#grid)" />
          {edges.map(([a, b, dashed]) => {
            const d = edgePath(a, b);
            const on = lit.has(a) && lit.has(b);
            const hot = hover && (hover === a || hover === b);
            return (
              <g key={a + b}>
                <path id={`e-${a}-${b}`} d={d} className={`edge${dashed ? " dashed" : ""}${on || hot ? " on" : ""}`} />
                {!dashed && (
                  <circle r="2.6" className="pulse">
                    <animateMotion dur={`${2.4 + (a.length + b.length) * 0.15}s`} repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}
          {(Object.keys(nodes) as NodeId[]).map((id) => {
            const n = nodes[id];
            const on = lit.has(id) || hover === id;
            return (
              <g
                key={id}
                className={`node${on ? " on" : ""}`}
                transform={`translate(${n.x - n.w / 2}, ${n.y - 20})`}
                onPointerEnter={() => setHover(id)}
                onPointerLeave={() => setHover(null)}
                tabIndex={0}
                onFocus={() => setHover(id)}
                onBlur={() => setHover(null)}
                role="button"
                aria-label={`${n.label}: ${n.info}`}
              >
                <rect width={n.w} height="40" rx="10" />
                <text x="12" y="17" className="n-label">
                  {n.label}
                </text>
                <text x="12" y="31" className="n-sub">
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>
        <figcaption className="diagram-caption" aria-live="polite">
          <span className="orb-slot" aria-hidden>
            {orb && <ThinkingOrb key={orb} state={orb} size={20} theme={theme} paused={reduced} />}
          </span>
          {/* Every possible caption is laid out invisibly in the same cell, so the caption is always
              as tall as its longest text and hovering never resizes (and jolts) the pinned diagram. */}
          <span className="caption-stack">
            {CAPTIONS.map((t) => (
              <span key={t} className="caption-ghost" aria-hidden>
                {t}
              </span>
            ))}
            <span className="caption-live">{caption}</span>
          </span>
        </figcaption>
      </figure>
      </BorderBeam>
    </article>
  );
}
