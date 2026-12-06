"use client";

import { useEffect, useState } from "react";

/**
 * Shows the page only to visitors sent here by the secret code (SecretCode
 * sets the flag). Anyone else goes back to the homepage.
 * shortcut: client-side only, fine for an easter egg; never gate real content this way.
 * @param {{ children: import("react").ReactNode }} props
 */
export default function Gate({ children }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("secret-code") === "1") setOk(true);
    else window.location.replace("/");
  }, []);
  return ok ? children : null;
}
