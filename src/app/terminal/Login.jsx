"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import Cli from "./Cli";

// Passcode: up up down down left right left right b a.
const CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/**
 * Next position in CODE after `key`. On a miss an up arrow restarts it, and a
 * third up in a row keeps two.
 * @param {number} i
 * @param {string} key
 */
export function nextStep(i, key) {
  const k = key.length === 1 ? key.toLowerCase() : key;
  if (k === CODE[i]) return i + 1;
  if (k === CODE[0]) return i === 2 ? 2 : 1;
  return 0;
}

// Only what the code needs to read clearly: two letter rows and the arrows,
// 13 units a row. "key" or "key:width"; an empty key is a spacer.
const ROWS = [
  "a s d f g h j k l :2 ArrowUp :1",
  "z x c v b n m :3 ArrowLeft ArrowDown ArrowRight",
].map((row) =>
  row.split(" ").map((cap) => {
    const [key, width = "1"] = cap.split(/:(?=[\d.]+$)/);
    return { key, width: Number(width) };
  }),
);

/** @param {string} key */
const playable = (key) => key.length === 1 || key.startsWith("Arrow");

/** @type {Record<string, [string, string]>} key -> [cap, spoken name] */
const ARROWS = {
  ArrowLeft: ["←", "Left arrow"],
  ArrowUp: ["↑", "Up arrow"],
  ArrowDown: ["↓", "Down arrow"],
  ArrowRight: ["→", "Right arrow"],
};

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Guest login: the passcode is played on a neon keyboard (or a real one), then the shell opens. */
export default function Login() {
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [open, setOpen] = useState(false);
  /** @type {import("react").RefObject<HTMLDivElement | null>} */
  const board = useRef(null);
  // Current position, readable by the key listener without re-subscribing.
  const at = useRef(0);

  // Keys power up one after another.
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".tron__key", {
        opacity: 0,
        y: 12,
        duration: 0.3,
        ease: "back.out(2)",
        stagger: 0.01,
      });
    }, board);
    return () => ctx.revert();
  }, []);

  /** @param {string} key */
  const press = (key) => {
    if (at.current === CODE.length) return;
    const next = nextStep(at.current, key);
    const miss = next === 0 && at.current > 0;
    at.current = next;
    setWrong(miss);
    setStep(next);

    const done = next === CODE.length;
    if (reducedMotion()) return setOpen(done);
    const el = board.current;
    const cap = el?.querySelector(`[data-key="${key}"]`);
    if (!el || !cap) return;
    gsap.fromTo(
      cap,
      { scale: 1.8 },
      { scale: 1, duration: 0.4, clearProps: "scale" },
    );
    if (miss)
      gsap.fromTo(
        el,
        { x: -10 },
        { x: 0, duration: 0.5, ease: "elastic.out(1, 0.25)" },
      );
    if (done)
      // A light wave across the board, then the shell.
      gsap
        .timeline({ onComplete: () => setOpen(true) })
        .to(el.querySelectorAll(".tron__key"), {
          y: -8,
          scale: 1.4,
          duration: 0.12,
          stagger: 0.008,
          yoyo: true,
          repeat: 1,
        })
        .to(el, { opacity: 0, scaleY: 0.02, duration: 0.3, ease: "power3.in" });
  };

  // A real keyboard plays the same board. Other keys (Tab, Enter) are left alone.
  useEffect(() => {
    if (open) return;
    /** @param {KeyboardEvent} e */
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (!playable(key) || !ROWS.flat().some((k) => k.key === key)) return;
      e.preventDefault();
      press(key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (open)
    return (
      <Cli
        onExit={() => {
          at.current = 0;
          setStep(0);
          setOpen(false);
        }}
      />
    );

  return (
    <div ref={board} className="tron rounded-lg p-3 sm:p-5">
      <p>
        <span className="text-accent">login:</span> guest
      </p>
      <p>
        <span className="text-accent">passcode</span>{" "}
        <span className="text-muted">(hint: konami code)</span>
      </p>
      <div
        className="my-4 flex gap-1"
        role="progressbar"
        aria-label="Passcode progress"
        aria-valuemin={0}
        aria-valuemax={CODE.length}
        aria-valuenow={step}
      >
        {CODE.map((_, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed list
            key={i}
            className={`h-2 flex-1 border border-accent ${i < step ? "bg-accent shadow-[0_0_8px_var(--accent)]" : "opacity-40"}`}
          />
        ))}
      </div>
      {ROWS.map((row) => (
        <div key={row[0].key} className="mx-auto flex max-w-sm">
          {row.map(({ key, width }, i) => {
            const style = { flex: `${width} 1 0` };
            if (!playable(key))
              return (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed layout
                  key={i}
                  aria-hidden="true"
                  style={style}
                  className="min-w-0"
                />
              );
            return (
              <button
                key={key}
                type="button"
                data-key={key}
                aria-label={ARROWS[key]?.[1]}
                onClick={() => press(key)}
                style={style}
                className={`tron__key h-9 min-w-0 uppercase text-foreground ${key === CODE[step] ? "tron__key--next" : ""}`}
              >
                {ARROWS[key]?.[0] ?? key}
              </button>
            );
          })}
        </div>
      ))}
      <p role="alert" className="mt-3 min-h-5 text-muted">
        {wrong ? "wrong passcode, try again" : ""}
      </p>
    </div>
  );
}
