import { useEffect, useRef } from "react";
import type { Thread } from "../content";

/* A paper folder with a tab on the right, its cover typeset per thread. */

type Pt = [number, number];

const segLen = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const polyLen = (pts: Pt[]) => pts.slice(1).reduce((s, p, i) => s + segLen(pts[i], p), 0);
const toD = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
/** Arc-length position (0–1) of each vertex along a polyline. */
const vertexT = (pts: Pt[]) => {
  const L = polyLen(pts);
  let acc = 0;
  return pts.map((p, i) => (i ? (acc += segLen(pts[i - 1], p)) / L : 0));
};
const f = (n: number) => +n.toFixed(3);

/* Teaching: a figure at a whiteboard, drawing a rising line with a marker.
   The arm is a two-bone limb solved per frame so it bends naturally. */
const SHOULDER: Pt = [128, 290];
const BONE = 54;
const REST: Pt = [140, 384];
const STROKE: Pt[] = [
  [168, 300],
  [188, 266],
  [208, 284],
  [228, 252],
];
function solveArm(t: Pt): string {
  const [sx, sy] = SHOULDER;
  const dx = t[0] - sx;
  const dy = t[1] - sy;
  const d = Math.min(Math.hypot(dx, dy), BONE * 2 - 0.5);
  const theta = Math.atan2(dy, dx);
  const alpha = Math.acos(d / (2 * BONE));
  const e1: Pt = [sx + BONE * Math.cos(theta + alpha), sy + BONE * Math.sin(theta + alpha)];
  const e2: Pt = [sx + BONE * Math.cos(theta - alpha), sy + BONE * Math.sin(theta - alpha)];
  const e = e1[1] > e2[1] ? e1 : e2; // elbow drops below the line, like a real arm
  return `M${sx} ${sy} L${e[0].toFixed(1)} ${e[1].toFixed(1)} L${t[0].toFixed(1)} ${t[1].toFixed(1)}`;
}
function teachingTimeline() {
  const DRAW_A = 0.1;
  const DRAW_B = 0.58;
  const L = polyLen(STROKE);
  const samples: { t: number; p: Pt }[] = [];
  const N = 24;
  for (let k = 0; k <= N; k++) {
    let s = (k / N) * L;
    let i = 0;
    while (i < STROKE.length - 2 && s > segLen(STROKE[i], STROKE[i + 1])) {
      s -= segLen(STROKE[i], STROKE[i + 1]);
      i++;
    }
    const a = STROKE[i];
    const b = STROKE[i + 1];
    const u = Math.min(1, s / segLen(a, b));
    samples.push({ t: DRAW_A + (DRAW_B - DRAW_A) * (k / N), p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u] });
  }
  const frames: { t: number; p: Pt }[] = [{ t: 0, p: REST }, ...samples, { t: 0.84, p: STROKE[STROKE.length - 1] }, { t: 0.94, p: REST }, { t: 1, p: REST }];
  return {
    L,
    keyTimes: frames.map((fr) => f(fr.t)).join(";"),
    arm: frames.map((fr) => solveArm(fr.p)).join(";"),
    cx: frames.map((fr) => fr.p[0].toFixed(1)).join(";"),
    cy: frames.map((fr) => fr.p[1].toFixed(1)).join(";"),
    vertexAt: vertexT(STROKE).map((v) => DRAW_A + (DRAW_B - DRAW_A) * v),
  };
}
const TEACH = teachingTimeline();

/** Moment each motif is frozen at when the visitor prefers reduced motion. */
const STILL: Record<Thread["motif"], number> = {
  agents: 1,
  research: 2,
  product: 4,
  data: 4.4,
  security: 2.4,
  teaching: 4.4,
};

function Motif({ kind }: { kind: Thread["motif"] }) {
  switch (kind) {
    case "agents": {
      const nodes = [
        [186, 300],
        [96, 248], [276, 248], [96, 360], [276, 360],
        [186, 206], [186, 404],
      ];
      return (
        <g className="fm">
          <circle cx="186" cy="304" r="118" className="fm-thin" />
          <circle cx="186" cy="304" r="74" className="fm-thin" />
          {nodes.slice(1).map(([x, y], i) => (
            <line key={i} x1={186} y1={304} x2={x} y2={y} />
          ))}
          <line x1="96" y1="248" x2="186" y2="206" className="fm-thin" />
          <line x1="276" y1="248" x2="186" y2="206" className="fm-thin" />
          <line x1="96" y1="360" x2="186" y2="404" className="fm-thin" />
          <line x1="276" y1="360" x2="186" y2="404" className="fm-thin" />
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 0 ? 16 : 9} className={i === 0 ? "fm-fill" : "fm-dot"} />
          ))}
          <circle r="4" className="fm-fill fm-pulse">
            <animateMotion dur="3s" repeatCount="indefinite" path="M186 304 L276 248 L186 206 L96 248 Z" />
          </circle>
        </g>
      );
    }
    case "research": {
      // Contour lines of a search landscape; two probes walk the contours around the optimum.
      const rings = Array.from({ length: 9 }, (_, i) => i);
      const ringD = (i: number) => {
        const rx = 30 + i * 15;
        const ry = 20 + i * 11;
        const wob = (k: number) => +(Math.sin(i * 1.3 + k) * 6).toFixed(1);
        return `M ${186 - rx} 312 C ${186 - rx} ${312 - ry + wob(1)}, ${186 + rx} ${312 - ry - wob(2)}, ${186 + rx} 312 S ${186 - rx} ${312 + ry + wob(3)}, ${186 - rx} 312`;
      };
      return (
        <g className="fm">
          {rings.map((i) => (
            <path key={i} className={i % 3 === 0 ? "" : "fm-thin"} d={ringD(i)} />
          ))}
          <circle cx="198" cy="306" r="6" className="fm-fill" />
          <circle r="5" className="fm-dot">
            <animateMotion dur="9s" repeatCount="indefinite" path={ringD(6)} />
          </circle>
          <circle r="4" className="fm-fill">
            <animateMotion dur="6s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path={ringD(3)} />
          </circle>
        </g>
      );
    }
    case "product": {
      // An app screen gets tapped; the metric on the dashboard climbs.
      const chart: Pt[] = [[214, 410], [238, 370], [258, 390], [282, 346], [298, 362]];
      const L = Math.ceil(polyLen(chart));
      const at = vertexT(chart).map((v) => 0.12 + 0.36 * v);
      return (
        <g className="fm">
          <rect x="70" y="206" width="112" height="222" rx="16" />
          <rect x="82" y="226" width="88" height="40" rx="6" className="fm-thin" />
          <path d="M82 282 H170 M82 298 H150 M82 314 H160" className="fm-thin" />
          <rect x="82" y="334" width="88" height="26" rx="13" className="fm-fill-soft">
            <animate attributeName="fill-opacity" values="0.22;0.22;0.55;0.22;0.22" keyTimes="0;0.04;0.1;0.2;1" dur="5s" repeatCount="indefinite" />
          </rect>
          <circle cx="126" cy="347" r="4" className="fm-thin">
            <animate attributeName="r" values="4;4;30;30" keyTimes="0;0.04;0.24;1" dur="5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.9;0;0" keyTimes="0;0.04;0.24;1" dur="5s" repeatCount="indefinite" />
          </circle>
          <rect x="200" y="226" width="112" height="76" rx="10" />
          <path d="M212 246 H260 M212 262 H290 M212 278 H240" className="fm-thin" />
          <rect x="200" y="318" width="112" height="110" rx="10" />
          <path d={toD(chart)} strokeDasharray={L} strokeDashoffset={L}>
            <animate attributeName="stroke-dashoffset" values={`${L};${L};0;0;${L}`} keyTimes="0;0.12;0.48;0.92;1" dur="5s" repeatCount="indefinite" />
          </path>
          {chart.slice(1).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 2 ? 5 : 3.2} className={i === 2 ? "fm-fill" : "fm-dot"} opacity="0">
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes={`0;${f(at[i + 1])};${f(at[i + 1] + 0.02)};0.92;1`} dur="5s" repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      );
    }
    case "data": {
      // Bars rise in turn, then the trend line is drawn across them.
      const bars = [64, 102, 84, 140, 118, 170, 150, 196];
      const line: Pt[] = bars.map((_, i) => [83 + i * 30, [352, 322, 334, 286, 300, 254, 268, 226][i]]);
      const L = Math.ceil(polyLen(line));
      const lineAt = vertexT(line).map((v) => 0.42 + 0.26 * v);
      const kt = (a: number) => `0;${f(a)};${f(a + 0.14)};0.9;1`;
      return (
        <g className="fm">
          <path d="M60 430 H316 M60 430 V206" className="fm-thin" />
          {bars.map((h, i) => {
            const a = 0.04 + i * 0.035;
            return (
              <rect key={i} x={74 + i * 30} y={430 - h} width="18" height={h} rx="3" className={i === 7 ? "fm-fill" : "fm-fill-soft"}>
                <animate attributeName="height" values={`0;0;${h};${h};0`} keyTimes={kt(a)} dur="6s" repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;0.16 1 0.3 1;0 0 1 1;0.7 0 0.84 0" />
                <animate attributeName="y" values={`430;430;${430 - h};${430 - h};430`} keyTimes={kt(a)} dur="6s" repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;0.16 1 0.3 1;0 0 1 1;0.7 0 0.84 0" />
              </rect>
            );
          })}
          <path d={toD(line)} strokeDasharray={L} strokeDashoffset={L}>
            <animate attributeName="stroke-dashoffset" values={`${L};${L};0;0;${L};${L}`} keyTimes="0;0.42;0.68;0.88;0.96;1" dur="6s" repeatCount="indefinite" />
          </path>
          {[0, 3, 7].map((i) => (
            <circle key={i} cx={line[i][0]} cy={line[i][1]} r="5" className="fm-dot" opacity="0">
              <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={`0;${f(lineAt[i])};${f(lineAt[i] + 0.02)};0.88;0.92;1`} dur="6s" repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      );
    }
    case "security": {
      // A real padlock: the long leg stays seated while the short leg lifts out and the
      // shackle swings open around it, then swings back and drops shut. Locking sends a
      // wave of verified cells out from the lock.
      const LOCK = "5s";
      const cells = [];
      const cx = 186;
      const cy = 322;
      for (let r = 0; r < 6; r++)
        for (let c = 0; c < 6; c++) {
          const x = 72 + c * 44 + (r % 2) * 22;
          const y = 210 + r * 38;
          const hex = Array.from({ length: 6 }, (_, k) => {
            const a = (Math.PI / 3) * k + Math.PI / 6;
            return `${(x + Math.cos(a) * 20).toFixed(1)},${(y + Math.sin(a) * 20).toFixed(1)}`;
          }).join(" ");
          const a = 0.24 + (Math.hypot(x - cx, y - cy) / 170) * 0.38;
          cells.push(
            <g key={`${r}-${c}`}>
              <polygon points={hex} className={(r * 7 + c * 3) % 11 === 0 ? "fm-fill-soft" : "fm-thin"} />
              <polygon points={hex} className="fm-fill" opacity="0">
                <animate attributeName="opacity" values="0;0;0.32;0;0" keyTimes={`0;${f(a)};${f(a + 0.05)};${f(a + 0.2)};1`} dur={LOCK} repeatCount="indefinite" />
              </polygon>
            </g>,
          );
        }
      return (
        <g className="fm">
          {cells}
          {/* shackle: lifts, then rotates about its long left leg (x = 166) */}
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 -14;0 -14;0 0;0 0;0 -14;0 -14" keyTimes="0;0.16;0.24;0.7;0.78;1" dur={LOCK} repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;0.6 0 0.9 0.5;0 0 1 1;0.2 0.6 0.4 1;0 0 1 1" />
            <g transform="translate(166 0)">
              <g>
                <animateTransform attributeName="transform" type="scale" values="-1 1;-1 1;1 1;1 1;-1 1;-1 1" keyTimes="0;0.06;0.16;0.78;0.9;1" dur={LOCK} repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1;0 0 1 1" />
                <path d="M0 322 V284 a20 20 0 0 1 40 0 v16" strokeWidth="5" />
              </g>
            </g>
          </g>
          <rect x="150" y="300" width="72" height="58" rx="8" className="fm-fill" />
          <circle cx="186" cy="324" r="6" fill="var(--cover)" stroke="none" />
          <path d="M186 326 v12" stroke="var(--cover)" strokeWidth="4" />
        </g>
      );
    }
    case "teaching": {
      const { L, keyTimes, arm, cx, cy, vertexAt } = TEACH;
      const DUR = "6s";
      return (
        <g className="fm">
          {/* floor and whiteboard */}
          <path d="M56 430 H320" className="fm-thin" />
          <rect x="148" y="206" width="170" height="124" rx="8" />
          <path d="M170 330 L164 430 M296 330 L302 430" className="fm-thin" />
          <path d="M160 338 H306" className="fm-thin" />
          {/* notes already on the board */}
          <path d="M164 224 H214 M164 236 H196" className="fm-thin" />
          <path d="M252 288 H298 M252 300 H286 M252 312 H292" className="fm-thin" />
          <path d="M164 314 H236" className="fm-thin" />
          <path d="M164 250 V314" className="fm-thin" />
          {/* the line being drawn */}
          <path d={toD(STROKE)} strokeDasharray={Math.ceil(L)} strokeDashoffset={Math.ceil(L)}>
            <animate attributeName="stroke-dashoffset" values={`${Math.ceil(L)};${Math.ceil(L)};0;0;${Math.ceil(L)};${Math.ceil(L)}`} keyTimes="0;0.1;0.58;0.97;0.98;1" dur={DUR} repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.86;0.94;0.98;1" dur={DUR} repeatCount="indefinite" />
          </path>
          {STROKE.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === STROKE.length - 1 ? 5 : 3.5} className={i === STROKE.length - 1 ? "fm-fill" : "fm-dot"} opacity="0">
              <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={`0;${f(vertexAt[i])};${f(vertexAt[i] + 0.015)};0.86;0.94;1`} dur={DUR} repeatCount="indefinite" />
            </circle>
          ))}
          {/* the teacher */}
          <circle cx="128" cy="262" r="14" className="fm-dot" />
          <path d="M128 276 V354 M128 354 L114 430 M128 354 L142 430" />
          <path d="M128 290 L114 336 L116 384" />
          <path d={solveArm(REST)}>
            <animate attributeName="d" values={arm} keyTimes={keyTimes} dur={DUR} repeatCount="indefinite" />
          </path>
          <circle cx={REST[0]} cy={REST[1]} r="4" className="fm-fill">
            <animate attributeName="cx" values={cx} keyTimes={keyTimes} dur={DUR} repeatCount="indefinite" />
            <animate attributeName="cy" values={cy} keyTimes={keyTimes} dur={DUR} repeatCount="indefinite" />
          </circle>
        </g>
      );
    }
  }
}

function splitTitle(t: string) {
  const words = t.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 10 && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

export function FolderCover({ thread }: { thread: Thread }) {
  const lines = splitTitle(thread.cover);
  const size = lines.length > 2 ? 50 : 60;
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg || !matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    svg.pauseAnimations();
    svg.setCurrentTime(STILL[thread.motif]);
  }, [thread.motif]);
  return (
    <svg ref={ref} className={`folder-svg m-${thread.motif}`} viewBox="0 0 420 520" aria-hidden>
      <defs>
        <filter id={`paper-${thread.id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed={thread.id.length * 7} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g className="folder-back">
        <path d="M352 30 h34 a16 16 0 0 1 16 16 v176 a16 16 0 0 1 -16 16 h-34 z" className="f-tab" />
        <rect x="10" y="8" width="358" height="500" rx="16" className="f-sheet" />
      </g>
      <g className="folder-front">
        <rect x="0" y="0" width="368" height="504" rx="16" className="f-cover" />
        <rect x="0" y="0" width="368" height="504" rx="16" filter={`url(#paper-${thread.id})`} className="f-grain" />
        <text className="f-title" x="34" y={34 + size} style={{ fontSize: size }}>
          {lines.map((l, i) => (
            <tspan key={l} x="34" dy={i === 0 ? 0 : size * 0.92}>
              {l}
            </tspan>
          ))}
        </text>
        <g transform={lines.length > 2 ? "translate(0 34)" : undefined}>
          <Motif kind={thread.motif} />
        </g>
        <g className="f-mark">
          <circle cx="40" cy="474" r="4" />
          <text x="52" y="479">
            Arindham
          </text>
        </g>
      </g>
    </svg>
  );
}
