import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, site } from "../content";
import { asset } from "../lib/hooks";
import { scrollToId, setScrollLocked } from "../lib/scroll";
import { toggleTheme } from "../lib/theme";
import { ArrowUpRight, BrandSvg, Copy, FileText, LinkedIn, Moon } from "../lib/icons";
import "./CommandMenu.css";

type Cmd = { id: string; label: string; group: string; hint?: string; icon?: React.ReactNode; run: () => void };

export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const cmds: Cmd[] = useMemo(
    () => [
      ...nav.map((n) => ({ id: n.id, label: n.label, group: "Go To", run: () => scrollToId(n.id) })),
      { id: "top", label: "Back to Top", group: "Go To", run: () => scrollToId("top") },
      { id: "theme", label: "Toggle Light / Dark", group: "Actions", icon: <Moon />, run: () => toggleTheme() },
      {
        id: "copy",
        label: "Copy Email Address",
        group: "Actions",
        hint: site.email,
        icon: <Copy />,
        run: () => {
          navigator.clipboard?.writeText(site.email);
          setToast("Email Copied");
        },
      },
      { id: "resume", label: "Open Resume", group: "Links", icon: <FileText />, run: () => window.open(asset(site.resume), "_blank") },
      { id: "li", label: "LinkedIn", group: "Links", icon: <LinkedIn />, run: () => window.open(site.links.linkedin, "_blank") },
      { id: "gh", label: "GitHub", group: "Links", icon: <BrandSvg slug="github" />, run: () => window.open(site.links.github, "_blank") },
      { id: "x", label: "X", group: "Links", icon: <BrandSvg slug="x" />, run: () => window.open(site.links.x, "_blank") },
      { id: "gs", label: "Google Scholar", group: "Links", icon: <BrandSvg slug="googlescholar" />, run: () => window.open(site.links.scholar, "_blank") },
    ],
    [],
  );

  // Accent-insensitive, so "resume" also finds "résumé"-style labels.
  const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const list = cmds.filter((c) => fold(c.label + " " + c.group).includes(fold(q)));

  useEffect(() => {
    setScrollLocked(open);
    if (open) {
      setQ("");
      setI(0);
      setTimeout(() => input.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => {
      setToast("");
      onClose();
    }, 900);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  const exec = (c: Cmd) => {
    c.run(); // section jumps wait for the scroll lock to lift (see lib/scroll)
    if (c.id !== "copy") onClose();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setI((v) => Math.min(list.length - 1, v + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setI((v) => Math.max(0, v - 1));
    } else if (e.key === "Enter" && list[i]) {
      e.preventDefault();
      exec(list[i]);
    } else if (e.key === "Escape") onClose();
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-scrim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="cmd"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.96, y: -8, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, y: -4, filter: "blur(6px)" }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKey}
          >
            <input
              ref={input}
              className="cmd-input"
              placeholder="Jump to a section, copy my email…"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setI(0);
              }}
              aria-label="Search commands"
              role="combobox"
              aria-expanded="true"
              aria-controls="cmd-list"
              aria-activedescendant={list[i] ? `cmd-${list[i].id}` : undefined}
            />
            <ul className="cmd-list" id="cmd-list" role="listbox">
              {list.length === 0 && <li className="cmd-empty muted">Nothing matches “{q}”.</li>}
              {list.map((c, idx) => {
                const head = c.group !== lastGroup;
                lastGroup = c.group;
                return (
                  <li key={c.id} role="presentation">
                    {head && <div className="cmd-group mono">{c.group}</div>}
                    <button
                      id={`cmd-${c.id}`}
                      role="option"
                      aria-selected={idx === i}
                      className={`cmd-item${idx === i ? " is-active" : ""}`}
                      onMouseMove={() => setI(idx)}
                      onClick={() => exec(c)}
                    >
                      <span className="cmd-icon">{c.icon ?? <ArrowUpRight style={{ transform: "rotate(45deg)" }} />}</span>
                      <span>{c.label}</span>
                      {c.hint && <span className="cmd-hint mono">{c.hint}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="cmd-foot mono">
              <span>{toast || "↑↓ to move · ↵ to run · esc to close"}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
