"use client";

import { useEffect, useRef, useState } from "react";

// How far the terminal text moves per pixel of page scroll. Below 1 so the
// text trails the page, which gives the parallax depth.
const PARALLAX = 0.35;

// Decorative terminal window behind the page (one window, not a page frame).
// Lines are fetched from /terminal.json after mount, so nothing is in the
// server HTML (not crawled, no render cost).
// The text only moves when the page scrolls (parallax). It is rendered twice
// so the offset can wrap around at half its height without a visible seam.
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
 * Fixed window behind the page by default. With `inline` it is a normal block
 * in the page flow that types BAYANIHAN_LINES, so it never sits under text.
 * @param {{ inline?: boolean }} props
 */
export default function TerminalBackdrop({ inline = false }) {
  const [text, setText] = useState("");
  // Set after mount so the decorative label stays out of the server HTML.
  const [mounted, setMounted] = useState(false);
  /** @type {import("react").RefObject<HTMLDivElement | null>} */
  const scrollRef = useRef(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (inline) return;
    fetch("/terminal.json")
      .then((r) => r.json())
      // Repeat so one copy is taller than any viewport.
      .then((/** @type {string[]} */ lines) =>
        setText(Array(4).fill(lines.join("\n")).join("\n")),
      )
      .catch(() => {});
  }, [inline]);

  useEffect(() => {
    // The scrolling element only exists once the text has loaded.
    const el = scrollRef.current;
    if (!text || !el) return;
    // Respect reduced motion: leave the text where it is.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const loop = el.offsetHeight / 2; // height of one copy of the text
      if (loop <= 0) return;
      const shift = (window.scrollY * PARALLAX) % loop;
      el.style.transform = `translateY(${-shift}px)`;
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
  }, [text]);

  return (
    <div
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
      {text && !inline && (
        <div ref={scrollRef} className="terminal-backdrop__scroll">
          <pre className="terminal-backdrop__text">{text}</pre>
          <pre className="terminal-backdrop__text">{text}</pre>
        </div>
      )}
    </div>
  );
}
