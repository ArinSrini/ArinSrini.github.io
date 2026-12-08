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

function Bites() {
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={28 + i * 22} cy={90} r="7" className="v-q" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <rect x="198" y="52" width="62" height="76" rx="8" className="v-ticket" />
      <text x="208" y="76" className="v-mono">#042</text>
      <text x="208" y="96" className="v-mono v-accent-fill">ready</text>
      <path d="M208 108 H250" className="v-line" />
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

const map = { cine: Cine, voice: Voice, restore: Restore, optim: Optim, bites: Bites, fighter: Fighter, chain: Chain };

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  const C = map[kind];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`pv pv-${kind}`} aria-hidden>
      <C />
    </svg>
  );
}
