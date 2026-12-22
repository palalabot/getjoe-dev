"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// How long the launch bar shows before the page opens.
const LAUNCH_MS = 1200;

/** "terminal login" link that shows once the visitor scrolls a little.
 * A plain click shows a skippable "running game.exe" bar, then opens /terminal. */
export default function TerminalLoginLink() {
  const [shown, setShown] = useState(false);
  const [opening, setOpening] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!opening) return;
    const open = () => router.push("/terminal");
    /** @param {KeyboardEvent} e */
    const onKey = (e) => {
      // Leave focus moves and browser shortcuts alone.
      if (e.key === "Tab" || e.key === "Shift") return;
      if (!e.metaKey && !e.ctrlKey && !e.altKey) open();
    };
    const timer = setTimeout(open, LAUNCH_MS);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [opening, router]);

  /** @param {import("react").MouseEvent} e */
  const launch = (e) => {
    // Modified clicks (new tab) and reduced motion keep the normal link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (opening) return router.push("/terminal");
    router.prefetch("/terminal");
    setOpening(true);
  };

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!shown && !opening) return null;
  return (
    <>
      {opening && (
        <output className="block fixed inset-x-0 top-0 z-50 border-b border-accent bg-card px-4 py-2 text-center font-mono text-sm text-foreground print:hidden">
          &gt; running game.exe{" "}
          <span className="launch-bar text-accent" aria-hidden="true">
            [<span className="launch-bar__track">░░░░░░░░░░</span>]
          </span>{" "}
          opening…
        </output>
      )}
      <a
        href="/terminal"
        onClick={launch}
        className="fixed right-6 bottom-6 z-50 rounded-full border border-accent bg-card px-4 py-2 font-mono text-sm text-foreground shadow-lg transition hover:bg-accent hover:text-background print:hidden"
      >
        <span className="text-accent" aria-hidden="true">
          ${" "}
        </span>
        terminal login
      </a>
    </>
  );
}
