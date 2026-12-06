"use client";

import { useEffect } from "react";

// Easter egg: up up down down left right left right b a.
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

/** Sends anyone who types CODE to the hidden /terminal page. */
export default function SecretCode() {
  useEffect(() => {
    let i = 0;
    /** @param {KeyboardEvent} e */
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      // On a miss, an "ArrowUp" restarts the code; a third up in a row keeps two.
      i = key === CODE[i] ? i + 1 : key === CODE[0] ? (i === 2 ? 2 : 1) : 0;
      if (i === CODE.length) {
        sessionStorage.setItem("secret-code", "1");
        window.location.href = "/terminal";
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
