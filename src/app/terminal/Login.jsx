"use client";

import { useState } from "react";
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

/** Guest login: the passcode is typed as keys, then the shell opens. */
export default function Login() {
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState(false);

  if (step === CODE.length) return <Cli />;

  return (
    <div className="rounded-lg border border-line bg-card p-4 font-mono text-sm">
      <p>
        <span className="text-accent">login:</span> guest
      </p>
      <label htmlFor="passcode" className="text-accent">
        passcode <span className="text-muted">(hint: konami code)</span>:
      </label>{" "}
      <input
        id="passcode"
        // Keys are read from keydown; the field shows a dot per correct key.
        value={"•".repeat(step)}
        readOnly
        // biome-ignore lint/a11y/noAutofocus: the passcode is the only thing on this page to type into
        autoFocus
        onKeyDown={(e) => {
          if (e.key === "Tab") return;
          e.preventDefault();
          const next = nextStep(step, e.key);
          setWrong(next === 0 && step > 0);
          setStep(next);
        }}
        className="w-32 bg-transparent text-foreground outline-none focus-visible:ring-1 focus-visible:ring-accent"
      />
      <p role="alert" className="mt-2 text-muted">
        {wrong ? "wrong passcode, try again" : ""}
      </p>
    </div>
  );
}
