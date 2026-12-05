"use client";

import { useId, useState } from "react";

/**
 * A small "*" that shows a note on hover or keyboard focus, and toggles on tap
 * (touch screens have no hover). Escape closes it.
 * @param {{ label: string, children: import("react").ReactNode }} props
 */
export default function HoverNote({ label, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: hover keeps the note open while the pointer moves into it; the button handles keyboard and tap
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className="cursor-help px-1 font-bold text-accent"
      >
        *
      </button>
      <span
        id={id}
        role="note"
        hidden={!open}
        className="absolute left-1/2 top-full z-10 mt-2 w-72 before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] -translate-x-1/2 rounded-md border border-line bg-card p-4 text-left text-sm font-normal leading-relaxed text-muted shadow-lg"
      >
        {children}
      </span>
    </span>
  );
}
