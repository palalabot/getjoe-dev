"use client";

import { useEffect, useState } from "react";

/** "terminal login" link that shows once the visitor scrolls a little. */
export default function TerminalLoginLink() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!shown) return null;
  return (
    <a
      href="/terminal"
      className="fixed right-6 bottom-6 z-50 rounded-full border border-accent bg-card px-4 py-2 font-mono text-sm text-foreground shadow-lg transition hover:bg-accent hover:text-background print:hidden"
    >
      <span className="text-accent" aria-hidden="true">
        ${" "}
      </span>
      terminal login
    </a>
  );
}
