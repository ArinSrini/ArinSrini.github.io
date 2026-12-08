/* Sport, drawn the way I'd read it: as data. Each 320×220, theme-aware. */

function Wagon() {
  // Broadcast-style wagon wheel. Angle 0 = straight down the ground (towards the bowler's end).
  // run: 1 single/double, 4 boundary, 6 six. length is 0..1 of the way to the rope.
  const shots: [number, number, 1 | 4 | 6][] = [
    [-160, 0.42, 1], [-128, 1, 4], [-104, 0.55, 1], [-82, 1.06, 6], [-58, 0.62, 1], [-34, 1, 4],
    [-10, 0.38, 1], [14, 1.08, 6], [38, 0.7, 1], [64, 1, 4], [92, 0.5, 1], [118, 1, 4], [146, 0.46, 1], [172, 1, 4],
  ];
  const cx = 160;
  const cy = 104; // striker's end
  const RX = 140;
  const RY = 98;
  const fielders: [number, number][] = [
    [176, 58], [188, 62], [118, 74], [92, 120], [232, 112], [124, 178], [198, 182], [52, 160], [268, 68],
  ];
  return (
    <svg viewBox="0 0 320 220" className="sv" aria-hidden>
      <defs>
        <clipPath id="field">
          <ellipse cx="160" cy="112" rx={RX} ry={RY} />
        </clipPath>
        <pattern id="mow" width="320" height="22" patternUnits="userSpaceOnUse">
          <rect width="320" height="11" className="sv-grass-a" />
          <rect y="11" width="320" height="11" className="sv-grass-b" />
        </pattern>
      </defs>
      <ellipse cx="160" cy="112" rx={RX} ry={RY} fill="url(#mow)" />
      <ellipse cx="160" cy="112" rx={RX} ry={RY} className="sv-rope" />
      <ellipse cx="160" cy="112" rx="74" ry="56" className="sv-circle" />
      <g clipPath="url(#field)">
        {shots.map(([a, l, run], i) => {
          const r = (a * Math.PI) / 180;
          const x2 = cx + Math.sin(r) * RX * l;
          const y2 = cy + Math.cos(r) * RY * l * (Math.cos(r) > 0 ? 1.05 : 0.9);
          const len = Math.hypot(x2 - cx, y2 - cy);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              className={`sv-shot r${run}`}
              style={{ ["--len" as string]: len, animationDelay: `${i * 0.2}s` }}
            />
          );
        })}
      </g>
      <rect x="153" y="94" width="14" height="38" rx="1.5" className="sv-strip" />
      <path d="M150 100 H170 M150 126 H170" className="sv-crease" />
      <path d="M158 98 V102 M160 98 V102 M162 98 V102 M158 122 V126 M160 122 V126 M162 122 V126" className="sv-stumps" />
      {fielders.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.2" className="sv-fielder" />
      ))}
    </svg>
  );
}

function Passes() {
  const pos: [number, number][] = [
    [30, 110],
    [82, 44], [74, 88], [74, 132], [82, 176],
    [140, 70], [130, 110], [140, 150],
    [210, 50], [228, 110], [210, 170],
  ];
  const links: [number, number][] = [
    [0, 2], [0, 3], [1, 2], [2, 3], [3, 4], [1, 5], [2, 6], [3, 6], [4, 7], [5, 6], [6, 7], [5, 8], [6, 9], [7, 10], [8, 9], [9, 10], [5, 9],
  ];
  const route = [0, 3, 6, 5, 8, 9].map((i) => pos[i]);
  const d = route.map((p, i) => `${i ? "L" : "M"} ${p[0] + 24} ${p[1]}`).join(" ");
  return (
    <svg viewBox="0 0 320 220" className="sv" aria-hidden>
      <rect x="14" y="14" width="292" height="192" rx="8" className="sv-line" />
      <line x1="160" y1="14" x2="160" y2="206" className="sv-line" />
      <circle cx="160" cy="110" r="26" className="sv-line" />
      <rect x="14" y="70" width="34" height="80" className="sv-line" />
      <rect x="272" y="70" width="34" height="80" className="sv-line" />
      <g transform="translate(24 0)">
        {links.map(([a, b], i) => (
          <line key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} className="sv-pass" style={{ opacity: 0.25 + ((i * 7) % 5) / 8 }} />
        ))}
        {pos.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={i === 6 ? 7 : 5.5} className="sv-player" />
        ))}
      </g>
      <path d={d} className="sv-route" />
      <circle r="3.2" className="sv-ball">
        <animateMotion dur="4.2s" repeatCount="indefinite" path={d} />
      </circle>
    </svg>
  );
}

function Court() {
  // Top-down doubles court at 0.9 px per 10 cm: 23.77 m × 10.97 m, net across the middle.
  const k = 9;
  const L = 23.77 * k;
  const W = 10.97 * k;
  const x0 = (320 - L) / 2;
  const y0 = (220 - W) / 2;
  const sx = 1.37 * k; // singles inset
  const svc = 6.4 * k; // service line from the net
  const net = x0 + L / 2;
  const cy = y0 + W / 2;
  // serves from the right baseline land in the left deuce box
  const serves: [number, number][] = [
    [net - svc + 5, cy - 4], [net - svc + 9, cy - 8], [net - svc + 4, y0 + sx + 6],
    [net - svc + 12, cy - 3], [net - svc + 7, y0 + sx + 10], [net - svc + 15, cy - 12],
  ];
  const serveFrom: [number, number] = [x0 + L + 2, cy + W * 0.3];
  const bounce = serves[0];
  const ballPath = `M ${serveFrom[0]} ${serveFrom[1]} L ${bounce[0]} ${bounce[1]} L ${x0 + 14} ${cy - W * 0.34}`;
  return (
    <svg viewBox="0 0 320 220" className="sv" aria-hidden>
      <rect x={x0 - 24} y={y0 - 20} width={L + 48} height={W + 40} rx="6" className="sv-court-out" />
      <rect x={x0} y={y0} width={L} height={W} className="sv-court-in" />
      <g className="sv-court-lines">
        <rect x={x0} y={y0} width={L} height={W} />
        <path d={`M${x0} ${y0 + sx} H${x0 + L} M${x0} ${y0 + W - sx} H${x0 + L}`} />
        <path d={`M${net - svc} ${y0 + sx} V${y0 + W - sx} M${net + svc} ${y0 + sx} V${y0 + W - sx}`} />
        <path d={`M${net - svc} ${cy} H${net + svc}`} />
        <path d={`M${x0} ${cy} h4 M${x0 + L} ${cy} h-4`} />
      </g>
      <line x1={net} y1={y0 - 8} x2={net} y2={y0 + W + 8} className="sv-net" />
      <circle cx={net} cy={y0 - 8} r="2" className="sv-post" />
      <circle cx={net} cy={y0 + W + 8} r="2" className="sv-post" />
      {serves.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.2" className="sv-serve" style={{ animationDelay: `${i * 0.45}s` }} />
      ))}
      <path d={ballPath} className="sv-arc" />
      <circle r="3.4" className="sv-tball">
        <animateMotion dur="2.8s" repeatCount="indefinite" path={ballPath} />
      </circle>
    </svg>
  );
}

/* Circuit de Spa-Francorchamps, traced in driving order from the S3/S1 line (image space 1240×700). */
const SPA: [number, number][] = [
  // sector 1: start straight, La Source, Eau Rouge / Raidillon, Kemmel
  [356, 524], [300, 563], [245, 604], [208, 634], [190, 650], [194, 634], [212, 596], [240, 530], [276, 472],
  [320, 418], [352, 372], [374, 340], [404, 321], [440, 305], [472, 287], [520, 246], [572, 208], [652, 170],
  [760, 125], [860, 82], [905, 62],
  // sector 2: Les Combes to Blanchimont approach
  [930, 52], [950, 66], [966, 74], [992, 67], [1035, 55], [1062, 74], [1102, 122], [1144, 172], [1147, 196],
  [1129, 205], [1104, 189], [1084, 160], [1058, 142], [1028, 148], [958, 173], [880, 200], [823, 223], [801, 254],
  [808, 300], [833, 340], [880, 361], [960, 386], [1004, 411], [1021, 446], [1030, 483], [1052, 511], [1100, 536],
  [1140, 560], [1141, 586], [1130, 610],
  // sector 3: Blanchimont, back to the Bus Stop chicane
  [1118, 640], [1100, 670], [1078, 681], [1048, 671], [985, 640], [926, 590], [876, 530], [830, 478], [770, 441],
  [700, 421], [640, 440], [580, 469], [540, 486], [482, 496], [446, 500], [433, 489], [428, 474], [419, 477],
  [410, 493], [382, 508],
];
const S1_END = 20; // index of the S1/S2 boundary point
const S2_END = 51;

function spline(pts: [number, number][], closed: boolean) {
  const n = pts.length;
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return closed ? d + " Z" : d;
}
const spaLap = spline(SPA, true);
const spaSectors = [
  spline(SPA.slice(0, S1_END + 1), false),
  spline(SPA.slice(S1_END, S2_END + 1), false),
  spline([...SPA.slice(S2_END), SPA[0]], false),
];
const spaTurns: [string, number, number][] = [
  ["01", 168, 670], ["05", 926, 22], ["08", 1170, 228], ["10", 845, 262], ["15", 1098, 698], ["18", 428, 536],
];

function Track() {
  return (
    <svg viewBox="0 0 320 220" className="sv sv-f1" aria-hidden>
      <g transform="translate(-34 6) scale(0.296)">
        {/* DRS zones */}
        <path d="M 552 186 L 896 36" className="f1-drs" />
        <path d="M 212 676 L 414 518" className="f1-drs" />
        {/* tarmac */}
        <path d={spaLap} className="f1-edge" />
        <path d={spaLap} className="f1-tarmac" />
        {/* sectors */}
        <path d={spaSectors[0]} className="f1-sector s1" />
        <path d={spaSectors[1]} className="f1-sector s2" />
        <path d={spaSectors[2]} className="f1-sector s3" />
        {/* a lap of light chasing the car */}
        <path d={spaLap} pathLength={1000} className="f1-comet">
          <animate attributeName="stroke-dashoffset" values="1070;70" dur="7s" repeatCount="indefinite" />
        </path>
        {/* detection points and speed trap */}
        <circle cx="284" cy="465" r="11" className="f1-det" />
        <circle cx="535" cy="488" r="11" className="f1-det" />
        <circle cx="482" cy="280" r="11" className="f1-trap" />
        {/* start line */}
        <g transform="translate(372 552) rotate(-36)" className="f1-flag">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 9} y={(i % 2) * 9} width="9" height="9" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={`b${i}`} x={i * 9} y={((i + 1) % 2) * 9} width="9" height="9" className="f1-flag-w" />
          ))}
        </g>
        {spaTurns.map(([n, x, y]) => (
          <g key={n} className="f1-turn" transform={`translate(${x} ${y})`}>
            <circle r="30" />
            <text y="9">{n}</text>
          </g>
        ))}
        <circle r="15" className="f1-car">
          <animateMotion dur="7s" repeatCount="indefinite" path={spaLap} rotate="auto" />
        </circle>
      </g>
      <g className="sv-mono">
        <text x="14" y="20">
          S1
        </text>
        <text x="30" y="20" className="sv-purple">
          31.02
        </text>
        <text x="14" y="34">
          S2
        </text>
        <text x="30" y="34" className="sv-green">
          47.19
        </text>
        <text x="14" y="48">
          S3
        </text>
        <text x="30" y="48" className="sv-yellow">
          27.84
        </text>
      </g>
    </svg>
  );
}

export const sportViz = { wagon: Wagon, passes: Passes, court: Court, track: Track };
