import { useEffect, useRef, useState } from "react";
import { places, sports } from "../content";
import { hexToRgb01, readAccent, useInView, useReducedMotion, useTheme } from "../lib/hooks";
import { Pin } from "../lib/icons";
import { sportViz } from "./SportViz";
import "./Life.css";

const toAngles = (lat: number, lng: number): [number, number] => [
  Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
  (lat * Math.PI) / 180,
];

function Globe({ focus }: { focus: number | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const reduced = useReducedMotion();
  const visible = useInView(box, "200px");
  const state = useRef({ phi: toAngles(22, 52)[0], theta: 0.38, vPhi: 0, dragging: false, lastX: 0, lastT: 0, target: null as null | [number, number], arc: 0 });

  useEffect(() => {
    if (!canvas.current || !visible) return;
    let globe: { update: (s: object) => void; destroy: () => void } | null = null;
    let raf = 0;
    let disposed = false;
    const dark = theme === "dark";
    import("cobe").then(({ default: createGlobe }) => {
      if (disposed || !canvas.current) return;
      const size = canvas.current.offsetWidth;
      const home = places.find((p) => p.home)!;
      const accent = hexToRgb01(readAccent().a);
      const trips = places.filter((p) => !p.home);
      const from: [number, number] = [home.lat, home.lng];
      // a quieter version of the accent for the full routes
      const mix = dark ? 0.45 : 0.4;
      const base = dark ? [0, 0, 0] : [1, 1, 1];
      const dim = accent.map((c, i) => c * mix + base[i] * (1 - mix)) as [number, number, number];
      const arcsAt = (t: number) => [
        // faint full routes
        ...trips.map((p) => ({ from, to: [p.lat, p.lng] as [number, number], color: dim, progress: reduced ? 1 : Math.min(1, t * 1.2) })),
        // a bright comet travelling each route, staggered
        ...(reduced
          ? []
          : trips.map((p, i) => {
              const u = (t * 0.35 + i * 0.19) % 1.3;
              return {
                from,
                to: [p.lat, p.lng] as [number, number],
                color: accent,
                progress: [Math.max(0, u - 0.22), Math.min(1, u)] as [number, number],
              };
            })),
      ];
      globe = createGlobe(canvas.current, {
        devicePixelRatio: Math.min(2, devicePixelRatio),
        width: size * 2,
        height: size * 2,
        phi: state.current.phi,
        theta: state.current.theta,
        dark: dark ? 1 : 0,
        diffuse: dark ? 1.2 : 1.4,
        mapSamples: 20000,
        mapBrightness: dark ? 3.2 : 4.5,
        mapBaseBrightness: 0,
        baseColor: dark ? [0.14, 0.14, 0.16] : [0.97, 0.96, 0.94],
        markerColor: accent,
        glowColor: dark ? [0.08, 0.08, 0.09] : [0.93, 0.91, 0.87],
        arcColor: accent,
        arcWidth: 0.35,
        arcHeight: 0.3,
        markerElevation: 0.01,
        markers: places.map((p) => ({ location: [p.lat, p.lng] as [number, number], size: p.home ? 0.028 : 0.018 })),
        arcs: arcsAt(0),
        opacity: dark ? 0.92 : 1,
      });
      let t0 = performance.now();
      const tick = () => {
        const s = state.current;
        if (!s.dragging) {
          if (s.target) {
            // critically-damped approach to the chosen place
            let dp = s.target[0] - s.phi;
            dp = Math.atan2(Math.sin(dp), Math.cos(dp));
            s.phi += dp * 0.08;
            s.theta += (s.target[1] - s.theta) * 0.08;
          } else {
            s.phi += s.vPhi;
            s.vPhi *= 0.95;
            if (!reduced) s.phi += 0.0016;
          }
        }
        const t = (performance.now() - t0) / 1000;
        globe?.update({ phi: s.phi, theta: s.theta, arcs: arcsAt(t) });
        raf = requestAnimationFrame(tick);
      };
      tick();
      canvas.current.style.opacity = "1";
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      globe?.destroy();
    };
  }, [theme, visible, reduced]);

  useEffect(() => {
    if (focus === null) return;
    const p = places[focus];
    state.current.target = toAngles(p.lat, p.lng);
  }, [focus]);

  const onDown = (e: React.PointerEvent) => {
    const s = state.current;
    s.dragging = true;
    s.target = null;
    s.lastX = e.clientX;
    s.lastT = performance.now();
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const now = performance.now();
    s.phi += dx * 0.006;
    s.vPhi = (dx * 0.006) / Math.max(1, (now - s.lastT) / 16);
    s.lastX = e.clientX;
    s.lastT = now;
  };
  const onUp = () => {
    state.current.dragging = false;
  };

  return (
    <div className="globe" ref={box}>
      <canvas
        ref={canvas}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        aria-label="Interactive globe with the places I have travelled to. Drag to rotate."
        role="img"
      />
    </div>
  );
}

export function Life() {
  const [focus, setFocus] = useState<number | null>(null);
  return (
    <section className="section" id="life" aria-labelledby="life-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="life-title" className="h-section reveal-lines">
            <span className="line-mask">
              <span>Off the Clock.</span>
            </span>
          </h2>
          <p className="lede reveal">
            What I’m into when I’m not building: the sports I follow and the places I’ve been.
          </p>
        </div>

        <ul className="sports">
          {sports.map((s, i) => {
            const Viz = sportViz[s.viz];
            return (
              <li key={s.id} className={`sport sport-${s.id} reveal`} style={{ ["--d" as string]: `${i * 70}ms` }}>
                <div className="sport-viz">
                  <Viz />
                </div>
                <div className="sport-text">
                  <h3>{s.name}</h3>
                  <p className="muted">{s.line}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="travel">
          <div className="travel-copy reveal">
            <h3 className="h-3">Where I’ve Been</h3>
            <p className="muted">
              From Chennai, Delhi and Bengaluru to Switzerland, Paris, Italy, Singapore, Dubai and Malaysia. Pick a place to fly there, or
              drag the globe.
            </p>
            <ul className="places">
              {places.map((p, i) => (
                <li key={p.name}>
                  <button
                    className={`place${focus === i ? " is-active" : ""}${p.home ? " is-home" : ""}`}
                    onClick={() => setFocus(i)}
                    aria-pressed={focus === i}
                  >
                    <Pin />
                    <span>{p.name}</span>
                    <span className="mono muted">{p.region}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={{ ["--d" as string]: "100ms" }}>
            <Globe focus={focus} />
          </div>
        </div>
      </div>
    </section>
  );
}
