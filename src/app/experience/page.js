import { PROJECTS } from "../_data/projects";
import resume from "../_data/resume.json";

/** @type {import("next").Metadata} */
export const metadata = {
  title: "Joe Palala, Experience | Where I've Worked",
  description:
    "Where Joe Palala has worked as a full-stack engineer, the longer path in web development before that, and his hobbies.",
  alternates: { canonical: "/experience" },
};

const COMPANIES = [
  { name: "HeroTeams" },
  { name: "Gappify" },
  { name: "EnablesGroup" },
  { name: "Myridius" },
  { name: "Stratpoint", current: true },
];

const link = "text-accent underline underline-offset-2";

export default function ExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12">
      <a href="/" className="text-sm text-muted transition hover:text-accent">
        ← Back to portfolio
      </a>

      <h1 className="mt-8 text-3xl font-bold leading-tight text-foreground md:text-4xl">
        Experience
      </h1>
      <div className="mt-6 flex flex-col gap-4 rounded-lg border border-line bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-foreground">{resume.title}</p>
          <p className="mt-1 text-sm text-muted">
            The full story of each role is on{" "}
            <a href="/resume" className={link}>
              Joe Palala&apos;s resume
            </a>
            .
          </p>
        </div>
        <a
          href="/resume?download=1"
          className="shrink-0 rounded-full bg-foreground px-4 py-2 text-center text-sm font-medium text-background transition hover:bg-accent"
        >
          Download Resume
        </a>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold text-foreground">
          Where I&apos;ve Worked
        </h2>
        <ul className="flex flex-wrap gap-3">
          {COMPANIES.map(({ name, current }) => (
            <li
              key={name}
              className="rounded-full border border-line bg-card px-4 py-1.5 text-sm font-semibold text-foreground"
            >
              {name}
              {current && (
                <span className="ml-2 text-xs font-medium text-accent">
                  current
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="mb-2 text-2xl font-bold text-foreground">Background</h2>
        <p className="mb-6 text-sm text-muted">
          I held various roles in web development until 2020. The resume is
          shortened to the recent ones, so this is the longer path.
        </p>
        <ol className="space-y-4 border-l border-line pl-5">
          {resume.background.map(({ title, period, text }) => (
            <li key={title}>
              <p className="font-semibold text-foreground">
                {title}
                {period && (
                  <span className="ml-2 text-sm font-normal text-muted">
                    {period}
                  </span>
                )}
              </p>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold text-foreground">Hobbies</h2>
        <ul className="space-y-3">
          {PROJECTS.filter((p) => p.category === "hobby").map(
            ({ title, description }) => (
              <li key={title}>
                <p className="font-semibold text-foreground">{title}</p>
                <p className="text-sm text-muted">{description}</p>
              </li>
            ),
          )}
        </ul>
      </section>
    </div>
  );
}
