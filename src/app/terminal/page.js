import Login from "./Login";

/** @type {import("next").Metadata} */
export const metadata = {
  title: "Joe Palala | Terminal",
  description:
    "A terminal on Joe Palala's site: links to his GitHub and a tiny bs-cli about Bayanihan Scrum.",
  alternates: { canonical: "/terminal" },
  // Easter egg page, kept out of search.
  robots: { index: false },
};

export default function TerminalPage() {
  return (
    <div className="unintentional hide-terminal mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="mb-6 text-2xl font-bold text-foreground">
        Terminal login
      </h1>
      <p className="mb-6 text-muted">
        Find Joe on GitHub at{" "}
        <a
          href="https://github.com/palalabot"
          className="text-accent underline underline-offset-2"
        >
          github.com/palalabot
        </a>
        , or read about{" "}
        <a
          href="/bayanihan"
          className="text-accent underline underline-offset-2"
        >
          Bayanihan Scrum
        </a>
        . Or log in as guest below.
      </p>
      {/* Same window chrome as the homepage terminal, in the site's theme. */}
      <div className="relative overflow-hidden rounded-xl border border-line bg-card pt-8 shadow-sm">
        <div className="terminal-bar" aria-hidden="true">
          <span className="terminal-bar__dot terminal-bar__dot--close" />
          <span className="terminal-bar__dot terminal-bar__dot--min" />
          <span className="terminal-bar__dot terminal-bar__dot--max" />
        </div>
        <div className="p-5 font-mono text-sm leading-relaxed">
          <Login />
        </div>
      </div>
    </div>
  );
}
