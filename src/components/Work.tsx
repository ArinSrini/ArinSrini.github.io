import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { projects } from "../content";
import { ArrowUpRight } from "../lib/icons";
import { Flagship } from "./Flagship";
import { ProjectVisual } from "./Visuals";
import "./Work.css";

export function Work() {
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 32, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 32, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX + 28);
    y.set(e.clientY - 90);
  };

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-title" className="h-section reveal-lines">
            <span className="line-mask">
              <span>Selected Work.</span>
            </span>
          </h2>
          <p className="lede reveal">
            One system I architected end to end, and the projects that taught me how to build it.
          </p>
        </div>

        <Flagship />

        <div className="index" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          <h3 className="index-title reveal">More Projects</h3>
          <ul>
            {projects.map((p, i) => (
              <li
                key={p.id}
                className={`row reveal${hover !== null && hover !== i ? " is-dim" : ""}`}
                style={{ ["--d" as string]: `${i * 40}ms` }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
              >
                <div className="row-main">
                  <span className="row-year mono">{p.year}</span>
                  <a className="row-name" href={p.links[0].href} target="_blank" rel="noreferrer">
                    {p.name}
                  </a>
                  <span className="row-line muted">{p.line}</span>
                  <span className="row-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </span>
                  <span className="row-links">
                    {p.links.map((l) => (
                      <a key={l.label} className="chip" href={l.href} target="_blank" rel="noreferrer" aria-label={`${p.name}: ${l.label}`}>
                        {l.label} <ArrowUpRight />
                      </a>
                    ))}
                  </span>
                  <a
                    className="row-arrow"
                    href={(p.links.find((l) => l.label === "Repo") ?? p.links[0]).href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} on GitHub`}
                  >
                    <ArrowUpRight />
                  </a>
                </div>
                <span className="row-visual-inline" aria-hidden>
                  <ProjectVisual kind={p.visual} />
                </span>
              </li>
            ))}
          </ul>

          <motion.div className="preview" style={{ x: sx, y: sy }} aria-hidden>
            <AnimatePresence mode="popLayout">
              {hover !== null && (
                <motion.div
                  key={projects[hover].id}
                  className="preview-card"
                  initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                  transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                >
                  <ProjectVisual kind={projects[hover].visual} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
