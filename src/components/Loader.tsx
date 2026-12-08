import { useEffect, useRef, useState } from "react";
import "./Loader.css";

const stages = ["Ingest", "Embed", "Retrieve", "Reason", "Answer"];

// Decided once per page load (not per effect run, which StrictMode doubles).
const showIntro = (() => {
  if (typeof window === "undefined") return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const seen = sessionStorage.getItem("intro") === "1";
    sessionStorage.setItem("intro", "1");
    return !seen;
  } catch {
    return true;
  }
})();

/**
 * A one-time intro: a retrieval pipeline lights up node by node while the
 * hero's particle field warms up behind it. Shown once per browser session.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(!showIntro);
  const done = useRef(false);

  useEffect(() => {
    if (!showIntro) {
      setGone(true);
      if (!done.current) {
        done.current = true;
        onDone();
      }
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const DURATION = 1700;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DURATION);
      // ease-out-quart so it slows into 100
      setPct(Math.round((1 - Math.pow(1 - p, 4)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else if (!done.current) {
        done.current = true;
        setTimeout(() => {
          setLeaving(true);
          onDone();
          document.documentElement.style.overflow = "";
          setTimeout(() => setGone(true), 1000);
        }, 180);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  const lit = Math.floor((pct / 100) * (stages.length - 1) + 0.0001);

  return (
    <div className={`loader${leaving ? " is-leaving" : ""}`} aria-hidden>
      <div className="loader-inner">
        <svg className="loader-graph" viewBox="0 0 520 60" preserveAspectRatio="xMidYMid meet">
          <line x1="20" y1="30" x2="500" y2="30" className="loader-track" />
          <line
            x1="20"
            y1="30"
            x2="500"
            y2="30"
            className="loader-fill"
            style={{ strokeDashoffset: 480 - (480 * pct) / 100 }}
          />
          {stages.map((s, i) => {
            const x = 20 + i * 120;
            const on = i <= lit;
            return (
              <g key={s} className={on ? "on" : ""}>
                <circle cx={x} cy="30" r={on ? 5 : 3.5} className="loader-node" />
                {on && <circle cx={x} cy="30" r="5" className="loader-ping" />}
                <text x={x} y="58" textAnchor="middle" className="loader-label">
                  {s}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="loader-foot">
          <span className="loader-name">Arindham Srinivasan</span>
          <span className="loader-pct mono">{String(pct).padStart(3, "0")}</span>
        </div>
      </div>
    </div>
  );
}
