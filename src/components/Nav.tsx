import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, site } from "../content";
import { scrollToId, setScrollLocked } from "../lib/scroll";
import { toggleTheme } from "../lib/theme";
import { useTheme } from "../lib/hooks";
import { Close, Menu, Moon, Sun } from "../lib/icons";
import "./Nav.css";

/** macOS / iOS show ⌘; Windows, Linux and the rest show Ctrl. */
function isApple() {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = nav.userAgentData?.platform || navigator.platform || navigator.userAgent;
  return /mac|iphone|ipad|ipod/i.test(platform);
}

export function Nav({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const theme = useTheme();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(scrollY > 24);
        const max = document.documentElement.scrollHeight - innerHeight;
        if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const top = new IntersectionObserver(([e]) => e.isIntersecting && setActive(""), { rootMargin: "0px 0px -60% 0px" });
    const hero = document.getElementById("top");
    if (hero) top.observe(hero);
    return () => {
      io.disconnect();
      top.disconnect();
    };
  }, []);

  useEffect(() => {
    setScrollLocked(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  const isMac = isApple();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
        <div className="nav-bar wrap">
          <a href="#top" className="nav-mark" onClick={go("top")} aria-label={`${site.name}, back to top`}>
            <span className="nav-dot" aria-hidden />
            <span>{site.name}</span>
          </a>

          <nav className="nav-links" aria-label="Sections">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={go(n.id)}
                className={active === n.id ? "is-active" : ""}
                aria-current={active === n.id ? "true" : undefined}
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: "spring", bounce: 0, duration: 0.45 }}
                  />
                )}
                <span className="nav-label">{n.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="nav-icon nav-cmd" onClick={onOpenCommand} aria-label="Open command menu" title="Command menu">
              <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
              <kbd>K</kbd>
            </button>
            <button
              className="nav-icon"
              onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                  style={{ display: "grid" }}
                >
                  {theme === "dark" ? <Sun /> : <Moon />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button className="nav-icon nav-menu" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu />
            </button>
          </div>
        </div>
        <div className="nav-progress" ref={progress} aria-hidden />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="sheet-top wrap">
              <span className="nav-mark">
                <span className="nav-dot" aria-hidden />
                {site.name}
              </span>
              <button className="nav-icon" onClick={() => setOpen(false)} aria-label="Close menu" autoFocus>
                <Close />
              </button>
            </div>
            <nav className="sheet-links wrap" aria-label="Sections">
              {nav.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={go(n.id)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05, type: "spring", bounce: 0, duration: 0.6 }}
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="sheet-foot wrap mono">
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
