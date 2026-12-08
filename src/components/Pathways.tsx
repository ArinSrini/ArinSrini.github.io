import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { threads, type Thread } from "../content";
import { ArrowUpRight, Close } from "../lib/icons";
import { scrollToId, setScrollLocked } from "../lib/scroll";
import { FolderCover } from "./FolderCover";
import { OrgPill } from "./OrgPill";
import "./Pathways.css";

function span(t: Thread) {
  const years = t.nodes.map((n) => parseInt(n.when.match(/\d{4}/)?.[0] ?? "", 10)).filter((y) => !isNaN(y));
  const a = Math.min(...years);
  const b = Math.max(...years);
  return a === b ? `${a}` : `${a}–${b}`;
}

function Path({ t, onNavigate }: { t: Thread; onNavigate: (id: string) => void }) {
  return (
    <ol className="path">
      <motion.span
        className="path-line"
        aria-hidden
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      />
      {t.nodes.map((n, i) => {
        const internal = n.href?.startsWith("#");
        return (
          <motion.li
            key={n.title}
            className="stop"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 + i * 0.05, type: "spring", bounce: 0, duration: 0.6 }}
          >
            <span className="stop-when mono">{n.when}</span>
            <span className="stop-dot" aria-hidden />
            <div className="stop-body">
              <h4>
                <span>{n.title}</span>
                {n.org && <OrgPill org={n.org} />}
              </h4>
              <p className="muted">{n.body}</p>
              {n.href && (
                <a
                  className="chip"
                  href={n.href}
                  {...(internal
                    ? {
                        onClick: (e: React.MouseEvent) => {
                          e.preventDefault();
                          onNavigate(n.href!.slice(1));
                        },
                      }
                    : { target: "_blank", rel: "noreferrer" })}
                >
                  {n.linkLabel} <ArrowUpRight />
                </a>
              )}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

export function Pathways() {
  const [open, setOpen] = useState<number | null>(null);
  const origin = useRef<HTMLButtonElement | null>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const t = open !== null ? threads[open] : null;

  useEffect(() => {
    setScrollLocked(open !== null);
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(null);
    origin.current?.focus();
  };
  const navigate = (id: string) => {
    setOpen(null);
    setTimeout(() => scrollToId(id), 350);
  };

  return (
    <section className="section paths" aria-labelledby="paths-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="paths-title" className="h-section reveal-lines">
            <span className="line-mask">
              <span>Pick a Thread.</span>
            </span>
          </h2>
          <p className="lede reveal">Six ways into my work. Open a folder and follow the path in the order it happened.</p>
        </div>

        <ul className="shelf">
          {threads.map((th, i) => (
            <li key={th.id} className="reveal" style={{ ["--d" as string]: `${(i % 3) * 70}ms` }}>
              <button
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className={`shelf-card t-${th.motif}`}
                aria-haspopup="dialog"
                onClick={(e) => {
                  origin.current = e.currentTarget;
                  setOpen(i);
                }}
              >
                <span className="shelf-folder">
                  <FolderCover thread={th} />
                </span>
                <span className="shelf-title">{th.title}</span>
                <span className="shelf-points">
                  {th.points.map((p) => (
                    <span key={p}>
                      <span aria-hidden className="plus">
                        +
                      </span>
                      {p}
                    </span>
                  ))}
                </span>
                <span className="shelf-meta mono">
                  {String(th.nodes.length).padStart(2, "0")} Stops · <b>{span(th)}</b>
                </span>
                <span className="shelf-open">
                  Open
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {t && (
          <motion.div
            className="sheet-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onMouseDown={close}
          >
            <motion.div
              className={`thread-sheet t-${t.motif}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="sheet-title"
              initial={{ y: 60, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ type: "spring", bounce: 0, duration: 0.5 }}
              onMouseDown={(e) => e.stopPropagation()}
              data-lenis-prevent
            >
              <div className="sheet-side">
                <div className="sheet-folder">
                  <FolderCover thread={t} />
                </div>
                <h3 id="sheet-title" className="h-3">
                  {t.title}
                </h3>
                <p className="muted">{t.blurb}</p>
                <span className="shelf-meta mono">
                  {String(t.nodes.length).padStart(2, "0")} Stops · <b>{span(t)}</b>
                </span>
              </div>
              <div className="sheet-main">
                <Path t={t} onNavigate={navigate} />
              </div>
              <button className="sheet-close" onClick={close} aria-label="Close" autoFocus>
                <Close />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
