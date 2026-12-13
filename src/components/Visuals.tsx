import { useId } from "react";
import type { Project } from "../content";
import "./Visuals.css";

/* Small authored visuals, one per project. 280×180, animated with CSS. */

const W = 280;
const H = 180;

function Cine() {
  const cells = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 6; c++) {
      const hot = [1, 8, 15, 10].indexOf(r * 6 + c);
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={22 + c * 41}
          y={24 + r * 46}
          width="32"
          height="40"
          rx="4"
          className={hot >= 0 ? "v-hot" : "v-cell"}
          style={hot >= 0 ? { animationDelay: `${hot * 0.35}s` } : undefined}
        />,
      );
    }
  return (
    <>
      {cells}
      <path d="M79 44 L120 90 L161 136 L104 90" className="v-link" />
    </>
  );
}

function Voice() {
  const wave = (y: number) => {
    let d = `M 20 ${y}`;
    for (let x = 20; x <= 260; x += 4) d += ` L ${x} ${y + Math.sin(x / 9) * 12 * Math.sin(x / 55)}`;
    return d;
  };
  return (
    <>
      <path d={wave(38)} className="v-line" />
      {Array.from({ length: 30 }, (_, i) => (
        <rect key={i} x={22 + i * 8} y={78} width="4" height="26" rx="1" className="v-cipher" style={{ animationDelay: `${(i * 37) % 11 / 10}s` }} />
      ))}
      <path d={wave(144)} className="v-line v-accent-stroke" />
      <text x="20" y="128" className="v-mono">BFV · ciphertext</text>
    </>
  );
}

function Restore() {
  const clipId = `v-restore-clip-${useId().replace(/:/g, "")}`;
  const clean = [];
  const noisy = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 14; c++) {
      const x = 20 + c * 17.2;
      const y = 20 + r * 17.5;
      const v = 0.12 + 0.7 * (c / 14) * (1 - r / 11);
      const noise = ((r * 31 + c * 17 + r * c) % 9) / 9;
      clean.push(<rect key={`c${r}-${c}`} x={x} y={y} width="16" height="16.5" className="v-fg-fill" style={{ opacity: v }} />);
      noisy.push(<rect key={`n${r}-${c}`} x={x} y={y} width="16" height="16.5" className="v-fg-fill" style={{ opacity: 0.08 + noise * 0.7 }} />);
    }
  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect x="20" y="0" width="242" height={H} className="v-scan-rect" />
        </clipPath>
      </defs>
      <g>{clean}</g>
      <g clipPath={`url(#${clipId})`}>
        <rect x="20" y="20" width="242" height="140" className="v-bg" />
        {noisy}
      </g>
      <line x1="20" x2="20" y1="14" y2="166" className="v-scanline" />
    </>
  );
}

function Optim() {
  return (
    <>
      <path d="M30 20 V156 H262" className="v-axis" />
      <path d="M32 40 C 80 120, 120 140, 260 146" className="v-curve" style={{ animationDelay: "0s" }} />
      <path d="M32 30 C 70 90, 140 128, 260 138" className="v-curve" style={{ animationDelay: "0.3s" }} />
      <path d="M32 50 C 60 140, 100 150, 260 150" className="v-curve v-accent-stroke" style={{ animationDelay: "0.6s" }} />
      <text x="36" y="30" className="v-mono">fitness ↓</text>
      <text x="216" y="170" className="v-mono">iter →</text>
    </>
  );
}

/* Remote Bites: hold the last samosas from your seat, the kitchen ticket moves
   New → Cooking → Packed → Ready, and you leave at 1:04 to arrive as it's plated. */
function Bites() {
  const sold = [0, 1, 2, 3, 5, 8];
  const stages = ["new", "cooking", "packed", "ready"];
  return (
    <>
      {/* diner app */}
      <rect x="18" y="16" width="80" height="148" rx="13" className="v-ticket" />
      <path d="M48 24 H68" className="v-line" />
      <text x="28" y="44" className="v-mono">samosa</text>
      {Array.from({ length: 10 }, (_, i) => (
        <circle
          key={i}
          cx={32 + (i % 5) * 12}
          cy={i < 5 ? 56 : 68}
          r="3.4"
          className={i === 6 ? "v-rb-mine" : sold.includes(i) ? "v-rb-sold" : "v-cell"}
        />
      ))}
      <text x="28" y="92" className="v-mono">− 1 +</text>
      <path d="M28 104 H86 M28 114 H72" className="v-line v-rb-thin" />
      <rect x="28" y="130" width="60" height="20" rx="10" className="v-accent-fill v-rb-tap" />
      <text x="58" y="143" className="v-mono v-rb-on" textAnchor="middle">pay</text>

      {/* the walk */}
      <text x="137" y="112" className="v-mono v-rb-leave" textAnchor="middle">leave 1:04</text>
      <path d="M102 126 H172" className="v-line v-rb-route" />
      <circle cx="104" cy="126" r="4" className="v-accent-fill v-rb-walker" />

      {/* kitchen ticket */}
      <rect x="176" y="16" width="86" height="148" rx="11" className="v-ticket" />
      <text x="188" y="38" className="v-mono">#042</text>
      <path d="M188 46 H250" className="v-line v-rb-thin" />
      {stages.map((st, i) => (
        <g key={st}>
          <circle cx="192" cy={62 + i * 22} r="4" className={`v-cell v-rb-s${i + 1}`} />
          <text x="202" y={65 + i * 22} className={`v-mono v-rb-l${i + 1}`}>
            {st}
          </text>
        </g>
      ))}
      <path d="M188 150 l5 5 l10 -11" className="v-check v-rb-check" />
      <text x="212" y="155" className="v-mono v-rb-time">1:10</text>
    </>
  );
}

/* VeriGraph: a question sets a three-hop route across the knowledge graph (lamps light
   segment by segment, as on a signal-box panel), the drafted claims are verified one by one,
   a false one is struck and healed by a re-query, and only then is the answer released.
   Verdict lamps are position lights: a horizontal row is "stop", vertical is "clear". */
function Veri() {
  const lattice: [number, number][] = [
    [24, 40], [54, 40], [90, 40], [120, 40], [140, 58],
    [24, 72], [54, 72], [90, 72], [140, 108], [24, 108], [54, 138], [90, 146],
  ];
  const routeNodes: [number, number, string][] = [
    [24, 138, "q"], [54, 108, "a"], [90, 108, "b"], [112, 86, "c"], [140, 86, "d"],
  ];
  const segs = [
    "M24 138 L54 108",
    "M54 108 L90 108",
    "M90 108 L112 86",
    "M112 86 L140 86",
  ];
  const rows = [52, 86, 120];
  const lamp = (cls: string, y: number) => (
    <g className={`vg-lamp ${cls}`} transform={`translate(173 ${y})`}>
      <g className="vg-lamp-row">
        <circle cx="0" cy="-4.2" r="1.7" />
        <circle cx="0" cy="0" r="1.7" />
        <circle cx="0" cy="4.2" r="1.7" />
      </g>
    </g>
  );
  return (
    <>
      {/* the panel: background track */}
      <path
        d="M24 40 H140 M24 72 H90 M24 40 V138 M54 40 V72 M90 40 V72 M90 72 L120 40 M120 40 L140 58 M140 58 V108 M24 108 H54 M54 138 L90 146 M90 108 L108 126 H140 M140 86 V108"
        className="v-line vg-track"
      />
      {lattice.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" className="v-cell" />
      ))}
      {/* heal branch, lit only on re-query */}
      <path d="M90 108 L108 126 H140" className="vg-route vg-heal" pathLength={1} />
      <circle cx="140" cy="126" r="3.6" className="vg-node vg-n-heal" />
      {/* the proven route */}
      {segs.map((d, i) => (
        <path key={i} d={d} className={`vg-route vg-s${i + 1}`} pathLength={1} />
      ))}
      {routeNodes.map(([x, y, k]) => (
        <circle key={k} cx={x} cy={y} r={k === "q" ? 4.6 : 3.6} className={`vg-node vg-n-${k}`} />
      ))}
      <text x="58" y="100" className="v-mono vg-label">etcd</text>
      <text x="120" y="78" className="v-mono vg-label">raft</text>

      {/* the proof sheet */}
      <rect x="160" y="18" width="104" height="146" rx="10" className="v-ticket" />
      <rect x="170" y="27" width="30" height="13" rx="2.5" className="vg-berth" />
      <text x="185" y="37" className="v-mono vg-head" textAnchor="middle">1A04</text>
      {rows.map((y, i) => (
        <g key={y}>
          {lamp(`vg-l${i + 1}`, y + 4)}
          <path d={`M184 ${y} H${i === 1 ? 252 : 246} M184 ${y + 9} H${i === 0 ? 226 : 236}`} className={`vg-claim vg-c${i + 1}`} />
        </g>
      ))}
      <path d="M180 120 H250 M180 129 H240" className="vg-strike" />
      <path d="M184 120 H250 M184 129 H232" className="vg-claim vg-c3b" />
      <text x="212" y="155" className="v-mono vg-proven" textAnchor="middle">3/3 proven</text>
    </>
  );
}

function Fighter() {
  return (
    <>
      <rect x="20" y="22" width="110" height="8" rx="2" className="v-cell" />
      <rect x="20" y="22" width="78" height="8" rx="2" className="v-accent-fill v-hp" />
      <rect x="150" y="22" width="110" height="8" rx="2" className="v-cell" />
      <rect x="150" y="22" width="110" height="8" rx="2" className="v-fg-fill v-hp2" />
      <g className="v-f1">
        <rect x="70" y="80" width="26" height="40" rx="3" className="v-fg-fill" />
        <rect x="76" y="62" width="14" height="14" rx="3" className="v-fg-fill" />
        <rect x="96" y="88" width="22" height="7" rx="2" className="v-fg-fill v-punch" />
      </g>
      <g>
        <rect x="178" y="80" width="26" height="40" rx="3" className="v-accent-fill" />
        <rect x="184" y="62" width="14" height="14" rx="3" className="v-accent-fill" />
      </g>
      <path d="M20 128 H260" className="v-axis" />
    </>
  );
}

function Chain() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={18 + i * 64} y="62" width="50" height="56" rx="7" className={i === 3 ? "v-ticket v-last" : "v-ticket"} style={{ animationDelay: `${i * 0.4}s` }} />
          <text x={26 + i * 64} y="84" className="v-mono">0x{(0x3fa + i * 0x1b7).toString(16)}</text>
          {i < 3 && <path d={`M${68 + i * 64} 90 H${82 + i * 64}`} className="v-line" />}
        </g>
      ))}
      <path d="M216 100 l6 6 l12 -13" className="v-check" />
    </>
  );
}

const map = { cine: Cine, voice: Voice, restore: Restore, optim: Optim, bites: Bites, fighter: Fighter, chain: Chain, veri: Veri };

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  const C = map[kind];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`pv pv-${kind}`} aria-hidden>
      <C />
    </svg>
  );
}
