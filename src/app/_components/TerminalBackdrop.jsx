"use client";

import { useEffect, useRef, useState } from "react";

// How far the window drifts per pixel of page scroll, and where it stops.
// Typing starts once the drift is done.
const DRIFT = 0.35;
const MAX_DRIFT = 120;

// Typed one after another on /bayanihan, scrolling up like terminal output.
const BAYANIHAN_LINES = [
  "Bayanihan Scrum",
  "collaboration makes things work better",
  "faster is not always better",
  "together, we carry the house",
];

// Types BAYANIHAN_LINES once, then stops on an empty prompt with the cursor.
function BayanihanTyper() {
  const [done, setDone] = useState(/** @type {string[]} */ ([]));
  const [typed, setTyped] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(BAYANIHAN_LINES);
      return;
    }
    if (index >= BAYANIHAN_LINES.length) return;
    const line = BAYANIHAN_LINES[index];
    if (typed.length < line.length) {
      const t = setTimeout(() => setTyped(line.slice(0, typed.length + 1)), 70);
      return () => clearTimeout(t);
    }
    // Pause on the finished line, then move it into the scrolled history.
    const t = setTimeout(() => {
      setDone((d) => [...d, line]);
      setTyped("");
      setIndex((i) => i + 1);
    }, 1600);
    return () => clearTimeout(t);
  }, [typed, index]);

  return (
    <div className="terminal-backdrop__typer">
      {done.map((line, i) => (
        <p key={`${i}-${line}`} className="opacity-60">
          <span className="text-accent">$</span> {line}
        </p>
      ))}
      <p>
        <span className="text-accent">$</span> {typed}
        <span className="terminal-backdrop__cursor" />
      </p>
    </div>
  );
}

/**
 * Decorative terminal window beside the homepage hero. As the page scrolls it
 * drifts a short way (parallax), then prints /terminal.json a line at a time. Lines are
 * fetched after mount, so nothing is in the server HTML.
 * With `inline` it is a normal block in the page flow that types
 * BAYANIHAN_LINES, so it never sits under text.
 * @param {{ inline?: boolean }} props
 */
export default function TerminalBackdrop({ inline = false }) {
  const [lines, setLines] = useState(/** @type {string[]} */ ([]));
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);
  // Set after mount so the decorative label stays out of the server HTML.
  const [mounted, setMounted] = useState(false);
  /** @type {import("react").RefObject<HTMLDivElement | null>} */
  const windowRef = useRef(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (inline) return;
    fetch("/terminal.json")
      .then((r) => r.json())
      .then((/** @type {string[]} */ l) => setLines(l))
      .catch(() => {});
  }, [inline]);

  // Short parallax drift on scroll; start typing when it reaches the end.
  useEffect(() => {
    const el = windowRef.current;
    if (inline || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyping(true);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const drift = Math.min(window.scrollY * DRIFT, MAX_DRIFT);
      el.style.setProperty("--drift", `${drift}px`);
      if (drift >= MAX_DRIFT) setTyping(true);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [inline]);

  // Print one whole line every 1.5 seconds, like command output.
  useEffect(() => {
    if (!typing || count >= lines.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(lines.length);
      return;
    }
    const t = setTimeout(() => setCount((c) => c + 1), count ? 1500 : 0);
    return () => clearTimeout(t);
  }, [typing, lines, count]);

  return (
    <div
      ref={windowRef}
      className={`terminal-backdrop${inline ? " terminal-backdrop--inline" : ""}`}
      aria-hidden="true"
    >
      {/* Window title bar: decorative, the dots are not buttons. */}
      <div className="terminal-bar">
        <span className="terminal-bar__dot terminal-bar__dot--close" />
        <span className="terminal-bar__dot terminal-bar__dot--min" />
        <span className="terminal-bar__dot terminal-bar__dot--max" />
      </div>
      {mounted && inline && <BayanihanTyper />}
      {mounted && !inline && (
        <div className="terminal-backdrop__scroll">
          <pre className="terminal-backdrop__text">
            {/* Prompt and cursor stay on top; newest output sits under it. */}
            {"joe@getjoe:~$ "}
            <span className="terminal-backdrop__cursor" />
            {count > 0 && `\n${lines.slice(0, count).reverse().join("\n")}`}
          </pre>
        </div>
      )}
    </div>
  );
}
