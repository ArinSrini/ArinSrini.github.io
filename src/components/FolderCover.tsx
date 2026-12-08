import type { Thread } from "../content";

/* A paper folder with a tab on the right, its cover typeset per thread. */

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
      const rings = Array.from({ length: 9 }, (_, i) => i);
      return (
        <g className="fm">
          {rings.map((i) => {
            const rx = 30 + i * 15;
            const ry = 20 + i * 11;
            const wob = (k: number) => (Math.sin(i * 1.3 + k) * 6).toFixed(1);
            return (
              <path
                key={i}
                className={i % 3 === 0 ? "" : "fm-thin"}
                d={`M ${186 - rx} ${312} C ${186 - rx} ${312 - ry + +wob(1)}, ${186 + rx} ${312 - ry - +wob(2)}, ${186 + rx} ${312} S ${186 - rx} ${312 + ry + +wob(3)}, ${186 - rx} 312`}
              />
            );
          })}
          <circle cx="198" cy="306" r="6" className="fm-fill" />
        </g>
      );
    }
    case "product":
      return (
        <g className="fm">
          <rect x="70" y="206" width="112" height="222" rx="16" />
          <rect x="82" y="226" width="88" height="40" rx="6" className="fm-thin" />
          <path d="M82 282 H170 M82 298 H150 M82 314 H160" className="fm-thin" />
          <rect x="82" y="334" width="88" height="26" rx="13" className="fm-fill-soft" />
          <rect x="200" y="226" width="112" height="76" rx="10" />
          <path d="M212 246 H260 M212 262 H290 M212 278 H240" className="fm-thin" />
          <rect x="200" y="318" width="112" height="110" rx="10" />
          <path d="M214 410 L238 370 L258 390 L282 346 L298 362" />
          <circle cx="282" cy="346" r="5" className="fm-fill" />
        </g>
      );
    case "data": {
      const bars = [64, 102, 84, 140, 118, 170, 150, 196];
      return (
        <g className="fm">
          <path d="M60 430 H316 M60 430 V206" className="fm-thin" />
          {bars.map((h, i) => (
            <rect key={i} x={74 + i * 30} y={430 - h} width="18" height={h} rx="3" className={i === 7 ? "fm-fill" : "fm-fill-soft"} />
          ))}
          <path d="M83 352 L113 322 L143 334 L173 286 L203 300 L233 254 L263 268 L293 226" />
          {[[83, 352], [173, 286], [293, 226]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" className="fm-dot" />
          ))}
        </g>
      );
    }
    case "security": {
      const cells = [];
      for (let r = 0; r < 6; r++)
        for (let c = 0; c < 6; c++) {
          const x = 72 + c * 44 + (r % 2) * 22;
          const y = 210 + r * 38;
          const hex = Array.from({ length: 6 }, (_, k) => {
            const a = (Math.PI / 3) * k + Math.PI / 6;
            return `${(x + Math.cos(a) * 20).toFixed(1)},${(y + Math.sin(a) * 20).toFixed(1)}`;
          }).join(" ");
          cells.push(<polygon key={`${r}-${c}`} points={hex} className={(r * 7 + c * 3) % 11 === 0 ? "fm-fill-soft" : "fm-thin"} />);
        }
      return (
        <g className="fm">
          {cells}
          <rect x="150" y="300" width="72" height="58" rx="8" className="fm-fill" />
          <path d="M166 300 v-16 a20 20 0 0 1 40 0 v16" strokeWidth="5" />
        </g>
      );
    }
    case "teaching":
      return (
        <g className="fm">
          <path d="M60 430 L186 214 L312 430" className="fm-thin" />
          <path d="M100 430 L186 282 L272 430" className="fm-thin" />
          {[
            [186, 214], [124, 320], [248, 320], [92, 400], [156, 400], [216, 400], [280, 400],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 0 ? 13 : 8} className={i === 0 ? "fm-fill" : "fm-dot"} />
          ))}
          <path d="M186 214 L124 320 M186 214 L248 320 M124 320 L92 400 M124 320 L156 400 M248 320 L216 400 M248 320 L280 400" />
        </g>
      );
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
  return (
    <svg className={`folder-svg m-${thread.motif}`} viewBox="0 0 420 520" aria-hidden>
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
