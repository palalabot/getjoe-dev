"use client";

import { useState } from "react";

const BS_HELP = `bs-cli: Bayanihan Scrum, collaboration-first Agile

usage: bs-cli <command>

commands:
  principles   the principles, one line each
  tldr         the problems it answers
  --help       this text

more: /bayanihan`;

const PRINCIPLES = `Problems are gifts            finding a defect helps the team
Disagreement is respect       silence is not respect
Failure is data               hidden mistakes are the real failure
Ask early                     a question today is cheaper than a bug next week
Challenge ideas, never people critique requirements, designs and code
Improve continuously          do not wait for the retrospective
Everyone teaches              no single point of failure
Safety is everyone's job      not only the Scrum Master's
Make knowledge portable       write it down`;

const TLDR = `standups become status reports  -> collaboration sessions
product, design and code drift  -> write requirements, design and tasks together
coding alone in silos           -> pair on the hard parts, review the rest
AI as a new bottleneck          -> AI assists but never gates`;

const HELP = `commands:
  bs-cli --help       Bayanihan Scrum, the tiny CLI
  bs-cli principles   the principles, one line each
  bs-cli tldr         the problems it answers
  whoami              who you are, and whose site this is
  github              open github.com/palalabot
  clear               clear the screen`;

/** @type {Record<string, string>} */
const COMMANDS = {
  help: HELP,
  "bs-cli": BS_HELP,
  "bs-cli --help": BS_HELP,
  "bs-cli principles": PRINCIPLES,
  "bs-cli tldr": TLDR,
  github: "https://github.com/palalabot",
  whoami:
    "guest, on the site of Joe Palala, senior full-stack engineer. See /resume",
};

/** Tiny fake shell: looks up each typed command in COMMANDS. */
export default function Cli() {
  const [history, setHistory] = useState(
    /** @type {[string, string][]} */ ([["", `logged in as guest\n\n${HELP}`]]),
  );
  const [input, setInput] = useState("");

  /** @param {import("react").FormEvent<HTMLFormElement>} e */
  const run = (e) => {
    e.preventDefault();
    const cmd = input.trim().replace(/\s+/g, " ");
    setInput("");
    if (cmd === "clear") return setHistory([]);
    if (cmd === "github") window.open(COMMANDS.github, "_blank", "noopener");
    const out = COMMANDS[cmd] ?? `${cmd.split(" ")[0]}: command not found`;
    setHistory((h) => [...h, [cmd, cmd ? out : ""]]);
  };

  return (
    <div className="rounded-lg border border-line bg-card p-4 font-mono text-sm">
      <div role="log" aria-live="polite" className="whitespace-pre-wrap">
        {history.map(([cmd, out], i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: append-only log
          <div key={i} className="mb-2">
            {cmd && (
              <p>
                <span className="text-accent">$</span> {cmd}
              </p>
            )}
            {out && <p className="text-muted">{out}</p>}
          </div>
        ))}
      </div>
      <form onSubmit={run} className="flex gap-2">
        <label htmlFor="cli" className="text-accent">
          $
        </label>
        <input
          id="cli"
          // biome-ignore lint/a11y/noAutofocus: focus moves here right after login
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          aria-label="Command"
          className="flex-1 bg-transparent text-foreground outline-none focus-visible:ring-1 focus-visible:ring-accent"
        />
      </form>
    </div>
  );
}
