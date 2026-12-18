"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { HOME, NEOFETCH } from "./files";
import { run as runFs } from "./shell";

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
Make knowledge portable       shared knowledge is the key`;

const TLDR = `standups become status reports  -> collaboration sessions
product, design and code drift  -> write requirements, design and tasks together
coding alone in silos           -> pair on the hard parts, review the rest
AI as a new bottleneck          -> AI assists but never gates`;

const BANNER = String.raw`    _  ___  _____ ___  ____
 _ | |/ _ \| ____/ _ \/ ___|
| || | | | |  _|| | | \___ \
| || | |_| | |__| |_| |___) |
 \__/ \___/|_____\___/|____/`;

const BOOT = [
  "JOEOS booting...",
  "[ ok ] mounting /home/joe",
  "[ ok ] loading skills",
  "[ ok ] starting zsh",
];

const HELP = `commands:
  neofetch            system info
  ls, cd, cat, pwd    browse the files (try: ls skills)
  exit                leave the terminal (Esc restores the window)
  bs-cli --help       Bayanihan Scrum, the tiny CLI
  bs-cli principles   the principles, one line each
  bs-cli tldr         the problems it answers
  whoami              who you are, and whose site this is
  github              open github.com/palalabot
  clear               clear the screen`;

/** @type {Record<string, string>} */
const COMMANDS = {
  help: HELP,
  neofetch: NEOFETCH,
  "bs-cli": BS_HELP,
  "bs-cli --help": BS_HELP,
  "bs-cli principles": PRINCIPLES,
  "bs-cli tldr": TLDR,
  github: "https://github.com/palalabot",
  $SHELL: "ZSH\nhttps://www.zsh.org",
  "echo $SHELL": "ZSH\nhttps://www.zsh.org",
  whoami:
    "guest, on the site of Joe Palala, senior full-stack engineer. See /resume",
};

/** Makes the https URLs in command output clickable. @param {string} text */
const linkify = (text) =>
  text.split(/(https:\/\/\S+)/).map((part, i) =>
    i % 2 ? (
      <a
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed text
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline underline-offset-2"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );

const CONFETTI = ["🎉", "✦", "●", "▲", "■", "🎊"];

/** Throws confetti from the middle of `layer`, then removes it.
 * @param {HTMLElement} layer */
function party(layer) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  return gsap.context(() => {
    for (let i = 0; i < 120; i++) {
      const bit = document.createElement("span");
      bit.textContent = CONFETTI[i % CONFETTI.length];
      bit.className = "absolute top-1/2 left-1/2 text-2xl";
      bit.style.color = `hsl(${(i * 47) % 360} 100% 60%)`;
      layer.append(bit);
      gsap
        .timeline({ onComplete: () => bit.remove() })
        .to(bit, {
          x: gsap.utils.random(-0.5, 0.5) * window.innerWidth,
          y: gsap.utils.random(-0.5, 0.2) * window.innerHeight,
          rotation: gsap.utils.random(-360, 360),
          duration: gsap.utils.random(0.5, 1),
          ease: "power3.out",
        })
        .to(bit, {
          y: `+=${window.innerHeight}`,
          opacity: 0,
          duration: gsap.utils.random(1, 1.8),
          ease: "power1.in",
        });
    }
  });
}

/** Fake shell in a window: opens maximized, Esc restores it, `exit` leaves.
 * @param {{ onExit: () => void }} props */
export default function Cli({ onExit }) {
  const [history, setHistory] = useState(
    /** @type {[string, string][]} */ ([
      ["", "Welcome, guest. Type help for commands, or try ls."],
    ]),
  );
  const [input, setInput] = useState("");
  const [max, setMax] = useState(true);
  const [greet, setGreet] = useState(true);
  // Boot lines shown so far; any key or click skips the rest.
  const [boot, setBoot] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? BOOT.length
      : 0,
  );
  const booting = boot < BOOT.length;
  const [cwd, setCwd] = useState(/** @type {string[]} */ ([]));
  /** @type {import("react").RefObject<HTMLDialogElement | null>} */
  const dialog = useRef(null);
  /** @type {import("react").RefObject<HTMLDivElement | null>} */
  const layer = useRef(null);
  /** @type {import("react").RefObject<HTMLInputElement | null>} */
  const field = useRef(null);
  const prompt = `${["~", ...cwd].join("/")} $`;

  // Maximized is a modal dialog: on top of the page and keeps focus inside.
  useEffect(() => {
    dialog.current?.close();
    if (max) dialog.current?.showModal();
    else dialog.current?.show();
    field.current?.focus();
  }, [max]);

  useEffect(() => {
    const confetti = layer.current ? party(layer.current) : undefined;
    return () => confetti?.revert();
  }, []);

  useEffect(() => {
    if (boot >= BOOT.length) return;
    const t = setTimeout(() => setBoot(boot + 1), 350);
    return () => clearTimeout(t);
  }, [boot]);

  // Keep the prompt in view as output grows.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on new output
  useEffect(() => {
    field.current?.scrollIntoView({ block: "nearest" });
  }, [history]);

  /** @param {import("react").FormEvent<HTMLFormElement>} e */
  const run = (e) => {
    e.preventDefault();
    const cmd = input.trim().replace(/\s+/g, " ");
    setInput("");
    if (cmd === "clear") {
      setGreet(false);
      return setHistory([]);
    }
    if (cmd === "exit") return onExit();
    if (cmd === "github") window.open(COMMANDS.github, "_blank", "noopener");
    const file = runFs(HOME, cwd, cmd);
    if (file) setCwd(file.cwd);
    const out =
      file?.out ??
      (Object.hasOwn(COMMANDS, cmd)
        ? COMMANDS[cmd]
        : `${cmd.split(" ")[0]}: command not found`);
    setHistory((h) => [...h, [cmd && `${prompt} ${cmd}`, cmd ? out : ""]]);
  };

  return (
    <dialog
      ref={dialog}
      onKeyDown={(e) => {
        if (!booting || e.key === "Tab") return;
        e.preventDefault();
        setBoot(BOOT.length);
      }}
      onClick={() => setBoot(BOOT.length)}
      // The close event is late: ignore it if the effect has reopened the dialog.
      onClose={() => {
        if (!dialog.current?.open) setMax(false);
      }}
      aria-label="Terminal"
      className={`tron overflow-y-auto overscroll-contain font-mono leading-relaxed ${
        max
          ? "m-0 h-dvh max-h-none w-screen max-w-none p-4 text-base sm:p-8"
          : "relative h-96 w-full rounded-lg p-3 text-sm"
      }`}
    >
      <div className="sticky top-0 float-right flex gap-3 text-xs text-muted">
        {/* No maximize on phones (narrow, or short when sideways) or upright tablets. */}
        <button
          type="button"
          onClick={() => setMax(!max)}
          className="max-md:hidden pointer-coarse:portrait:hidden [@media(max-height:500px)]:hidden"
        >
          {max ? "❐ restore" : "⛶ maximize"}
        </button>
        <span className="hidden items-center gap-1 md:pointer-coarse:portrait:flex">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 10h8v12H3zM13 3a8 8 0 0 1 8 8M18 9l3 3 2-4" />
          </svg>
          tilt sideways
        </span>
        <button type="button" onClick={onExit}>
          ✕ close
        </button>
      </div>
      <div
        ref={layer}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      />
      {booting && (
        <p className="whitespace-pre-wrap text-muted">
          {BOOT.slice(0, boot).join("\n")}
        </p>
      )}
      {greet && !booting && (
        <pre
          role="img"
          aria-label="JOEOS"
          className="mb-3 font-mono leading-tight text-accent"
        >
          {BANNER}
        </pre>
      )}
      <div
        role="log"
        aria-live="polite"
        className={`whitespace-pre-wrap ${booting ? "sr-only" : ""}`}
      >
        {history.map(([cmd, out], i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: append-only log
          <div key={i} className="mb-2">
            {cmd && <p className="text-accent">{cmd}</p>}
            {out && cmd.endsWith("$ neofetch") ? (
              <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
                <pre aria-hidden="true" className="leading-tight text-accent">
                  {BANNER}
                </pre>
                <p className="min-w-0 flex-1 basis-64 text-muted">{out}</p>
              </div>
            ) : (
              out && <p className="text-muted">{linkify(out)}</p>
            )}
          </div>
        ))}
      </div>
      <form onSubmit={run} className={booting ? "sr-only" : "flex gap-2"}>
        <label htmlFor="cli" className="text-accent">
          {prompt}
        </label>
        <input
          ref={field}
          id="cli"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-label="Command"
          className="min-w-0 flex-1 terminal-input bg-transparent text-foreground caret-accent"
        />
      </form>
    </dialog>
  );
}
