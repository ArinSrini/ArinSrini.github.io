import { useCallback, useEffect, useState } from "react";
import { Loader } from "./components/Loader";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Pathways } from "./components/Pathways";
import { Work } from "./components/Work";
import { Research } from "./components/Research";
import { Career } from "./components/Career";
import { Life } from "./components/Life";
import { Contact } from "./components/Contact";
import { CommandMenu } from "./components/CommandMenu";
import { useRevealAll } from "./lib/hooks";
import { initScroll, scrollToId } from "./lib/scroll";

export default function App() {
  const [ready, setReady] = useState(false);
  const [cmd, setCmd] = useState(false);
  const onDone = useCallback(() => setReady(true), []);
  const closeCmd = useCallback(() => setCmd(false), []);

  useRevealAll();

  useEffect(() => {
    initScroll();
    if (location.hash.length > 1) {
      const id = location.hash.slice(1);
      setTimeout(() => scrollToId(id), 400);
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmd((v) => !v);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Loader onDone={onDone} />
      <Nav onOpenCommand={() => setCmd(true)} />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <Pathways />
        <Work />
        <Research />
        <Career />
        <Life />
        <Contact />
      </main>
      <CommandMenu open={cmd} onClose={closeCmd} />
    </>
  );
}
