import HoverNote from "./_components/HoverNote";
import ProjectCard from "./_components/ProjectCard";
import TerminalLoginLink from "./_components/TerminalLoginLink";
import { POSTS } from "./_data/posts";
import { PROJECTS } from "./_data/projects";
import resume from "./_data/resume.json";
import { TOOLS } from "./_data/tools";

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Joe Palala",
    alternateName: "Jose Palala",
    jobTitle: "Senior Full-Stack Engineer",
    knowsAbout: [
      "Forward deployed engineering",
      "Data migration",
      "Agile software development",
      "Scrum",
      "Bayanihan Scrum",
      "Extreme Programming",
      "Pair programming",
      "Total Quality Management",
    ],
    url: "https://www.getjoe.dev",
    sameAs: [...resume.links.map((l) => l.url), "https://x.com/joepalaladev"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Joe Palala",
    url: "https://www.getjoe.dev",
  },
];

// What I do, as one set of boxes: icon path (24x24 stroke), title, text, optional link.
/** @type {[string, string, string, string?][]} */
const WORK = [
  [
    "M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16",
    "Full-stack development",
    "Laravel, Next.js and Node.js on Shopify and SaaS systems, and other stacks when a project needs them",
  ],
  [
    "M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01",
    "Servers and deployment",
    "Linux, Docker and the pipelines that ship to them",
  ],
  [
    "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15v6M16 18h6",
    "AI-assisted forward deployed engineering*",
    "Embedding with a client team end to end, from data migrations to PHP and Node.js-backed systems, using AI across specs, review and tests",
    "/ai-assisted-sdlc",
  ],
];

// Posts linked at the bottom of the homepage: two on AI, one on Laravel.
const FEATURED_POSTS = [
  "ai-jobs-and-the-economy",
  "three-ai-skill-sets-to-install",
  "laravel-rust-and-ai",
].flatMap((slug) => POSTS.filter((p) => p.slug === slug));

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12">
      <TerminalLoginLink />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <section className="hero-beside-terminal mb-20 max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Portfolio
        </p>
        <h1 className="mb-6 text-3d text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
          Joe Palala, Senior Full-Stack Engineer
        </h1>

        <p className="text-lg leading-relaxed text-muted">
          Hi, I&apos;m Joe &mdash; Jose Palala &mdash; a senior full-stack
          engineer from Metro Manila, Philippines. I work{" "}
          <strong className="font-semibold text-foreground">
            across the stack
          </strong>
          : front end, back end, and the Linux servers and containers they run
          on. I am most at home in Laravel, Next.js and Node.js, and I pick up
          what a project needs, such as Java on a recent one. Much of my work
          has been keeping existing systems running and modernizing them. Agile
          and AI-assisted delivery are side interests I research and write
          about.
          <HoverNote label="An idea I'm pushing: Bayanihan Scrum">
            <strong className="block font-semibold text-foreground">
              An idea I&apos;m pushing: Bayanihan Scrum
            </strong>
            Collaboration is one of the main tenets of Agile. Bayanihan Scrum is
            just about that: less time wasted, more shared understanding.{" "}
            <a
              href="/bayanihan"
              className="text-accent underline underline-offset-2"
            >
              Read more
            </a>
          </HoverNote>
        </p>

        <p className="mt-4 text-base text-muted">
          Read{" "}
          <a
            href="/resume"
            className="text-accent underline underline-offset-2"
          >
            Joe Palala&apos;s resume
          </a>
          .
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="mailto:hello@getjoe.dev"
            className="block-3d rounded-full border border-foreground bg-accent px-5 py-2.5 text-sm font-semibold text-background"
          >
            Email me
          </a>
          <a
            href="/mentor"
            className="text-sm text-muted hover:text-accent hover:underline"
          >
            Mentor
          </a>
          {resume.links.map((l) => (
            <a
              key={l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-accent hover:underline"
            >
              {l.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="mb-4 text-2xl font-bold text-foreground">What I Do</h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {WORK.map(([icon, title, text, href]) => {
            const body = (
              <>
                <svg
                  className="mb-3 text-accent"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={icon} />
                </svg>
                <p className="font-semibold text-foreground">
                  {title}
                  {href && (
                    <span aria-hidden="true" className="ml-1 text-accent">
                      →
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </>
            );
            const box =
              "block-3d block h-full rounded-lg border border-line bg-card p-5";
            return (
              <li key={title}>
                {href ? (
                  <a href={href} className={box}>
                    {body}
                  </a>
                ) : (
                  <div className={box}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm text-muted">
          * Basically a role similar to consulting, except I also write the code
          rather than only the strategy.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="mb-4 text-2xl font-bold text-foreground">Tools I Use</h2>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-muted">
          {TOOLS.map(({ name, path }) => (
            <li key={name} className="flex items-center gap-2">
              {path && (
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-current"
                  aria-hidden="true"
                >
                  <path d={path} />
                </svg>
              )}
              <span className="text-sm font-semibold">{name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="scroll-mt-8">
        <h2 className="mb-8 text-2xl font-bold text-foreground">
          Selected Projects
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.filter((p) => p.category === "project").map(
            ({ category: _category, ...project }) => (
              <ProjectCard key={project.title} {...project} />
            ),
          )}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="mb-6 text-2xl font-bold text-foreground">
          <a href="/blog" className="hover:text-accent hover:underline">
            Read my blog
          </a>
        </h2>
        <ul className="space-y-4">
          {FEATURED_POSTS.map(({ slug, title, description }) => (
            <li key={slug}>
              <a href={`/blog/${slug}`} className="group block">
                <span className="font-semibold text-foreground group-hover:text-accent group-hover:underline">
                  {title}
                </span>
                <span className="block text-sm text-muted">{description}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
