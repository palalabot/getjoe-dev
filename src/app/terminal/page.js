import Cli from "./Cli";
import Gate from "./Gate";

/** @type {import("next").Metadata} */
export const metadata = {
  title: "Joe Palala | Terminal",
  description:
    "A hidden terminal on Joe Palala's site: links to his GitHub and a tiny bs-cli about Bayanihan Scrum.",
  alternates: { canonical: "/terminal" },
  // Easter egg page: reached by the secret code, kept out of search.
  robots: { index: false },
};

export default function TerminalPage() {
  return (
    <Gate>
      <div className="mx-auto w-full max-w-3xl px-6 py-12">
        <h1 className="mb-6 text-2xl font-bold text-foreground">
          You found the terminal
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
          . Or type <code>help</code> below.
        </p>
        <Cli />
      </div>
    </Gate>
  );
}
