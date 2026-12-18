import TerminalBackdrop from "../_components/TerminalBackdrop";

/** @type {import("next").Metadata} */
export const metadata = {
  title: "Bayanihan Scrum: Collaboration-First Workflow | Joe Palala",
  description:
    "Bayanihan Scrum by Joe Palala: Agile as a philosophy rooted in TQM, adapted for Filipino teams with collaboration, pair programming and XP.",
  alternates: { canonical: "/bayanihan" },
  openGraph: { type: "article", url: "/bayanihan" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bayanihan Scrum: Collaboration-First Workflow",
  author: {
    "@type": "Person",
    name: "Joe Palala",
    url: "https://www.getjoe.dev",
  },
  datePublished: "2026-11-14",
  dateModified: "2026-12-19", // update when content changes
  mainEntityOfPage: "https://www.getjoe.dev/bayanihan",
  about: [
    "Agile software development",
    "Scrum",
    "Extreme Programming",
    "Pair programming",
    "Total Quality Management",
  ],
};

const REPO = "https://github.com/palalabot/bayanihan-scrum";

// TL;DR at the top of the page: each problem and the Bayanihan Scrum answer.
const OVERVIEW = [
  [
    "Daily standups turn into status reports, and people stay quiet instead of raising problems.",
    "Collaboration sessions where the team asks for help, challenges assumptions and treats problems as gifts.",
  ],
  [
    "Product, design and code drift apart, so reviews start from zero.",
    "The team writes requirements, design and tasks together, so everyone knows how it is meant to work.",
  ],
  [
    "Developers code alone in silos, and only one person understands each part.",
    "Pair on the hard parts, ideally a developer and a QA engineer doing TDD, and peer review the rest.",
  ],
  [
    "AI adds a new bottleneck: one person approving everything, and knowledge stuck in private chats.",
    "AI assists but never gates. Each role checks its own work, review scales with risk, and everything is written down.",
  ],
];

const PRINCIPLES = [
  ["Problems are gifts", "Finding a defect helps the team."],
  ["Disagreement is respect", "Silence is not respect."],
  ["Failure is data", "Hidden mistakes are the real failure."],
  ["Ask early", "A question today is cheaper than a bug next week."],
  ["Challenge ideas, never people", "Critique requirements, designs and code."],
  ["Improve continuously", "Do not wait for the retrospective."],
  ["Everyone teaches", "No single point of failure."],
  ["Safety is everyone's job", "Not only the Scrum Master's."],
  [
    "Make knowledge portable",
    "Document everything, so knowledge travels across the organization instead of staying in one person's head or one AI chat.",
  ],
  [
    "Choose technology everyone can follow",
    "Pick well-documented tools with big, active communities, simple enough that even business people can follow along. When everyone understands the code, reviews go faster.",
  ],
];

// Agile Manifesto values [10], each paired with a Filipino value.
const VALUES = [
  [
    "Individuals and interactions over processes and tools",
    "Kapwa",
    "Kapwa means seeing yourself in others, so a teammate's problem is also yours. People and honest conversation come first. Tools help, but people carry the work.",
  ],
  [
    "Working software over comprehensive documentation",
    "Gawa, hindi puro salita",
    "Show it, don't just say it. Get working software in front of people early. Write down decisions and how things work so everyone can learn them, but skip the thick specs nobody reads.",
  ],
  [
    "Customer collaboration over contract negotiation",
    "Malasakit",
    "Malasakit is caring for something as if it were your own. Treat the customer as a partner, not the other side of a contract, and care whether the product actually helps them.",
  ],
  [
    "Responding to change over following a plan",
    "Diskarte",
    "Diskarte is finding a way when things change. The team adjusts together and owns the new plan. This is not bahala na: leaving it to luck is not agility.",
  ],
];

// Figure 1: one sprint, in order.
const FLOW = [
  ["Discover", "Team questions requirements.md"],
  ["Design", "Senior decides, team challenges design.md"],
  ["Plan", "Stories in tasks.md, criteria checked"],
  ["Build", "Pairs work with an AI assistant"],
  ["Review", "Teammates review; QA challenges"],
  ["Release", "Behind a feature flag"],
];

// Figure 2. Classic row: Scrum Guide timeboxes [2] scaled to a two-week
// (80-hour) sprint. Bayanihan row: illustrative, not measured.
/** @type {[string, [string, number][]][]} */
const TIME_SPLIT = [
  [
    "Classic Scrum, two-week sprint",
    [
      ["Sprint planning", 5],
      ["Daily standups", 3],
      ["Sprint review", 2.5],
      ["Retrospective", 2],
      ["Heads-down coding", 87.5],
    ],
  ],
  [
    "Bayanihan Scrum (proposed)",
    [
      ["Shared specs: discover, design, plan", 12],
      ["Daily collaboration sessions", 6],
      ["Sprint review and retrospective", 5],
      ["Teaching and writing things down", 5],
      ["Reviewing and testing", 22],
      ["Pairing and building with AI", 50],
    ],
  ],
];

// Shades of the theme accent, one per segment position.
const SHADES = [
  "bg-accent",
  "bg-accent/75",
  "bg-accent/55",
  "bg-accent/40",
  "bg-accent/25",
  "bg-muted/30",
];

const PHASES = [
  [
    "Discover",
    "requirements.md",
    "Reads docs, flags gaps",
    "Team questions assumptions",
  ],
  [
    "Design",
    "design.md",
    "Pattern pre-check",
    "Senior developer decides; team challenges",
  ],
  [
    "Plan",
    "tasks.md",
    "Spots missing criteria",
    "Scrum Master owns the stories",
  ],
  [
    "Build",
    "code, tests",
    "Suggests code and tests",
    "Developers review; QA challenges",
  ],
];

const PRACTICES = [
  [
    "GitOps",
    "Git is the single source of truth. Every change, from a person or an AI, arrives as a reviewed pull request, so history shows who decided what and a bad change can be reverted.",
  ],
  [
    "DevSecOps",
    "Security checks run automatically with every change: dependency, secret and static analysis scans, alongside the tests.",
  ],
  [
    "Continuous integration and delivery (CI/CD)",
    "Each change is built, tested and packaged by an automated pipeline, and released in small, frequent steps.",
  ],
  [
    "Automated testing",
    "Unit, integration and end-to-end tests, often written first (TDD) or from acceptance criteria (BDD), define what correct means independently of who wrote the code.",
  ],
  [
    "Code review",
    "A teammate reads each change before it merges, checking design, readability and risk. It is also how knowledge spreads.",
  ],
  [
    "Infrastructure as code",
    "Servers, networks and environments are described in versioned files, so they can be reviewed, reproduced and rebuilt.",
  ],
  [
    "Observability",
    "Logs, metrics and traces show what a running system is doing, so problems are found and explained quickly.",
  ],
  [
    "Feature flags",
    "New behavior ships switched off and is enabled gradually, so a release can be reversed without a redeploy.",
  ],
  [
    "Architecture decision records",
    "Short notes record what was decided and why, so later readers, human or AI, do not have to guess.",
  ],
];

const REFERENCES = [
  [
    "Lokalisadong Scrum.",
    "LinkedIn post.",
    "https://www.linkedin.com/posts/joel-alcarez-89331321_lokalisadong-scrumpdf-activity-7480535089668435968-nfie",
  ],
  [
    "Schwaber, K. & Sutherland, J. The Scrum Guide.",
    "",
    "https://scrumguides.org",
  ],
  [
    "Edmondson, A. (1999). Psychological safety and learning behavior in work teams.",
    "Administrative Science Quarterly, 44(2), 350–383.",
    "https://doi.org/10.2307/2666999",
  ],
  ["Hofstede, G. (1980). Culture's Consequences.", "Sage.", ""],
  ["AWS. Kiro: spec-driven development.", "", "https://kiro.dev"],
  [
    "Madison, B. The BMAD Method.",
    "",
    "https://github.com/bmad-code-org/BMAD-METHOD",
  ],
  [
    "Böckeler, B. Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl.",
    "martinfowler.com.",
    "https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html",
  ],
  [
    "Fried, J. & Heinemeier Hansson, D. (2013). Remote: Office Not Required.",
    "Crown Business.",
    "https://en.wikipedia.org/wiki/37signals",
  ],
  [
    "Meyer, E. (2014). The Culture Map: Breaking Through the Invisible Boundaries of Global Business.",
    "PublicAffairs.",
    "https://en.wikipedia.org/wiki/Erin_Meyer",
  ],
  [
    "Beck, K. et al. (2001). Manifesto for Agile Software Development.",
    "",
    "https://agilemanifesto.org",
  ],
  [
    "Takeuchi, H. & Nonaka, I. (1986). The New New Product Development Game.",
    "Harvard Business Review, 64(1), 137–146.",
    "https://hbr.org/1986/01/the-new-new-product-development-game",
  ],
  ["Deming, W. E. (1986). Out of the Crisis.", "MIT Press.", ""],
];

/** @param {{ n: string, title: string, children: import("react").ReactNode }} props */
function Section({ n, title, children }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
        {n}. {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

const link = "text-accent underline underline-offset-2";

export default function BayanihanPage() {
  return (
    <article className="hide-terminal mx-auto w-full max-w-2xl px-6 py-10 font-serif text-[17px] leading-[1.75]">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <a
        href="/"
        className="font-sans text-sm text-muted transition hover:text-accent"
      >
        ← Back to portfolio
      </a>

      <header className="mt-10 border-b border-line pb-8 text-center">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          Bayanihan Scrum
        </h1>
        <p className="mt-2 text-lg italic text-muted">
          Collaboration-first, human-led, AI-assisted Agile for Filipino
          software teams
        </p>
        <p className="mt-4 font-sans text-sm text-muted">
          <a
            href="/"
            className="underline underline-offset-2 hover:text-accent"
          >
            Joe Palala
          </a>{" "}
          · An idea for Scrum teams · 2026
        </p>
        <TerminalBackdrop inline />
      </header>

      <section
        aria-labelledby="tldr"
        className="mt-8 rounded-md border border-line p-5 font-sans"
      >
        <h2
          id="tldr"
          className="mb-4 text-sm font-semibold uppercase tracking-[0.14em]"
        >
          TL;DR
        </h2>
        <dl className="space-y-4 text-[15px] leading-relaxed">
          {OVERVIEW.map(([problem, solution]) => (
            <div key={problem} className="grid gap-1 sm:grid-cols-2 sm:gap-6">
              <dt>
                <span className="font-semibold">Problem: </span>
                <span className="text-muted">{problem}</span>
              </dt>
              <dd>
                <span className="font-semibold text-accent">Bayanihan: </span>
                {solution}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted">
          This is not a new version of Scrum. It is an idea that works with
          Scrum as it is: with AI helping to build the code from the spec, the
          team gets more room and time to collaborate. It suits startups and
          small teams, and it has not yet been tested across teams. The research
          behind it is further down.
        </p>
      </section>

      <Section n="1" title="Practices for team culture">
        <p>
          The Agile Manifesto [10] never mentions standups. The daily meeting
          comes from Scrum and XP. If the team only finds out what a teammate is
          doing when the standup comes around, something is already wrong. The
          standup has become a ritual held because &ldquo;Scrum said so,&rdquo;
          not because it helps. In Bayanihan Scrum, people know what their
          teammates are doing as it happens, because they pair, ask early and
          help each other. The meeting is then free for real problems.
        </p>
        <p>
          Building on <em>Lokalisadong Scrum</em> [1], the daily standup becomes
          a collaboration session: where does someone need help, which
          assumptions should be challenged, which decisions deserve a second
          opinion. <em>Hiya</em> is redefined as shame over hiding problems, not
          over making mistakes. The principles below follow from this and from
          psychological safety research [3]. Remote teams have to cultivate this
          on purpose: power structures still exist at a distance, and they need
          to align so everyone works together (see [8], [9]).
        </p>
        <ul className="grid gap-3 font-sans sm:grid-cols-2">
          {PRINCIPLES.map(([title, text]) => (
            <li key={title} className="rounded-md border border-line p-3">
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <p>
          The four values of the Agile Manifesto [10] still hold. Bayanihan
          Scrum pairs each one with a Filipino value that most of us grew up
          with.
        </p>
        <ul className="space-y-3 font-sans">
          {VALUES.map(([value, filipino, text]) => (
            <li key={value} className="rounded-md border border-line p-3">
              <p className="text-sm font-semibold">
                {value} · <em>{filipino}</em>
              </p>
              <p className="text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section n="2" title="AI as an assistive tool">
        <p>
          A note on terms. In classic machine learning,
          &ldquo;human-in-the-loop&rdquo; means people labeling and correcting
          data to train a model. This page means something different, which it
          calls <em>collaboration-first</em>: people collaborate and decide
          first, and AI assists them. The test is whether the team still talks,
          questions and owns the outcome.
        </p>
        <p>
          Three rules keep people in charge without slowing them down. First,
          there is no central approver: each role validates the work it owns.
          Second, review scales with risk, not volume. Formatting and
          documentation need none; architecture, security and releases need a
          human decision. Third, approval gates become short group sessions, so
          Scrum Masters and the whole team take part.
        </p>
        <p>
          Bayanihan is community spirit, and nothing in it stops a team from
          going all out agentic, with agents handing work to other agents. The
          missing link, as I see it, is a way to reward agents for doing their
          tasks, the way a community recognizes a neighbor who helps carry the
          house. Maybe there is a way through Hermes or similar tools.
        </p>
        <p>
          Email could also be a medium of exchange between two AIs on different
          machines. Git already has a patching system for this: an agent turns
          its work into a patch with <code>git format-patch</code>, sends it
          from its own email address to the agent on a workmate&apos;s laptop,
          and that agent applies it with <code>git am</code>. A person still
          reads the patch at the gate before it goes in.
        </p>
        <p>
          The one thing left to work out is sharing the tokens. I think token
          maxxing wastes resources. When agents pass work to each other across
          machines, each workmate&apos;s agent spends some of its own tokens on
          the shared task, so the cost is carried together instead of piling up
          on one person. That is bayanihan: many hands, one house.
        </p>
        <p>
          <strong className="font-semibold">
            Humans are still needed at the gate.
          </strong>{" "}
          Even a fully agentic system needs someone at the helm to decide which
          way to go. Agents can do the carrying; people choose where the house
          goes and answer for it.
        </p>
      </Section>

      <Section n="3" title="Structure">
        <p>
          Work moves through three plain-text artifacts, following the
          requirements, design and tasks flow of Kiro [5], with roles borrowed
          from the BMAD Method [6]. Every role has a human owner and an AI
          assistant, and the human is accountable.
        </p>
        <section
          aria-label="Table 1, scrollable"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: focusable so keyboard users can scroll the table sideways
          tabIndex={0}
          className="overflow-x-auto font-sans"
        >
          <table className="w-full border-y border-line text-left text-sm">
            <caption className="mb-2 text-left text-muted">
              Table 1. What AI assists with, and what humans decide.
            </caption>
            <thead className="border-b border-line text-muted">
              <tr>
                <th scope="col" className="py-2 pr-3">
                  Phase
                </th>
                <th scope="col" className="py-2 pr-3">
                  Artifact
                </th>
                <th scope="col" className="py-2 pr-3">
                  AI assists
                </th>
                <th scope="col" className="py-2">
                  Humans decide
                </th>
              </tr>
            </thead>
            <tbody>
              {PHASES.map(([phase, ...cells]) => (
                <tr key={phase} className="border-b border-line last:border-0">
                  <td className="py-2 pr-3 font-semibold">{phase}</td>
                  {cells.map((c) => (
                    <td key={c} className="py-2 pr-3 text-muted last:pr-0">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <figure className="font-sans">
          <ol className="flex flex-wrap items-stretch gap-2 text-sm">
            {FLOW.map(([step, text], i) => (
              <li key={step} className="flex items-center gap-2">
                <div className="w-36 rounded-md border border-line p-2">
                  <p className="font-semibold">{step}</p>
                  <p className="text-xs text-muted">{text}</p>
                </div>
                {i < FLOW.length - 1 && (
                  <span aria-hidden="true" className="text-accent">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-md border border-dashed border-accent p-2 text-center text-sm text-muted">
            ↻ Daily collaboration sessions run through every step, and the
            retrospective feeds the next sprint&apos;s Discover.
          </p>
          <figcaption className="mt-2 text-sm text-muted">
            Figure 1. How work flows through one Bayanihan Scrum sprint.
          </figcaption>
        </figure>

        <p>
          Programmers used to need long stretches of heads-down time, zoned in
          on a problem, just to write the code. AI coding assistants now do much
          of that typing. The time it frees goes back to the team: shaping the
          spec together, pairing, and reviewing what the AI wrote.
        </p>

        <p>
          Pairing is not always the answer, though. Two people on one problem
          can be two people not working on a second one. Often it is better for
          each to take their own task, check in with each other along the way,
          and then review each other&apos;s work before opening a merge request.
          Pair on the hard or risky parts, and split up for the rest. What
          matters is that nobody works alone in the dark.
        </p>

        <p>
          Pair programming&apos;s main use is test-driven development (TDD).
          Like two people on a road trip, the driver keeps their hands on the
          wheel and writes the code, while the navigator watches the road ahead
          and thinks about what to test next. A developer can do TDD alone, but
          may miss cases a tester would catch. The ideal pair is a developer and
          a QA engineer (SDET), writing behavior-driven (BDD) test cases
          together before the code that makes them pass.
        </p>

        <figure className="space-y-5 font-sans text-sm">
          {TIME_SPLIT.map(([label, parts]) => (
            <div key={label}>
              <p className="mb-1 font-semibold">{label}</p>
              <div
                className="flex h-5 overflow-hidden rounded-sm border border-line"
                aria-hidden="true"
              >
                {parts.map(([name, pct], i) => (
                  <div
                    key={name}
                    className={SHADES[i]}
                    style={{ width: `${pct}%` }}
                  />
                ))}
              </div>
              <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                {parts.map(([name, pct], i) => (
                  <li key={name} className="flex items-center gap-2 text-muted">
                    <span
                      aria-hidden="true"
                      className={`inline-block h-3 w-3 rounded-sm border border-line ${SHADES[i]}`}
                    />
                    {name}: {pct}%
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <figcaption className="text-muted">
            Figure 2. Share of a sprint by activity. The classic row scales the
            Scrum Guide&apos;s maximum timeboxes [2] to a two-week sprint. The
            Bayanihan row illustrates the idea; it is not a measurement.
          </figcaption>
        </figure>
      </Section>

      <Section n="4" title="The Scrum Master's role">
        <p>
          AI does not remove the Scrum Master; it sharpens the job. The Scrum
          Master owns story preparation, facilitates the session at each phase
          boundary, limits work in progress so review queues do not pile up, and
          watches for silence, such as no one questioning an AI suggestion this
          week.
        </p>
      </Section>

      <Section n="5" title="Background: why teams go quiet">
        <p>
          The Scrum Guide assumes team members are comfortable speaking in
          public, challenging estimates and questioning authority. In
          organizations with high power distance [4][9], silence is often read
          as agreement, QA softens feedback, and juniors defer to seniors.
          Feedback arrives late and quality suffers.
        </p>
        <p>
          Adding AI raises a second problem. If one person must approve every AI
          output, the team has swapped one bottleneck for another.
        </p>
      </Section>

      <Section n="6" title="Agile is a philosophy, not just a methodology">
        <p>
          Agile is often taught as a list of ceremonies you get certified in,
          but its roots say otherwise. Scrum takes its name from a 1986 paper by
          Takeuchi and Nonaka on Japanese product teams [11]. That thinking
          comes from Total Quality Management (TQM): Deming&apos;s continuous
          improvement [12], quality that everyone owns, and respect for the
          people doing the work.
        </p>
        <p>
          Seen this way, Agile is a philosophy about how people work together.
          Bayanihan Scrum keeps that philosophy and fits it to Filipino teams.
          Like neighbors carrying a house together, the team works side by side:
          shared understanding, pair programming and Extreme Programming (XP).
        </p>
      </Section>

      <Section n="7" title="Limitations">
        <p>
          This is an idea, not a finished method. It has not been tested across
          teams, and there are no metrics yet. Risk tiers and role boundaries
          will need tuning in practice. Bayanihan Scrum is meant for startups
          and small teams that can afford to experiment with how they work, not
          for large consulting and BPO firms with big budgets and fixed delivery
          models.
        </p>
      </Section>

      <Section n="Appendix A" title="Supporting practices">
        <p>
          Short descriptions of delivery practices that keep AI-assisted work
          traceable, tested and reversible instead of vibe-coded.
        </p>
        <dl className="space-y-3">
          {PRACTICES.map(([term, text]) => (
            <div key={term}>
              <dt className="inline font-semibold">{term}. </dt>
              <dd className="inline text-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <p>
          Protected branches and required approvers can also enforce the risk
          tiers in section 2.
        </p>
      </Section>

      <aside className="mt-10 border-l-2 border-line pl-5 text-[15px] leading-relaxed text-muted">
        <p>
          <strong className="font-semibold text-foreground">
            Author&apos;s note.
          </strong>{" "}
          The author is a software developer who has worked in Agile teams since
          2007. The ideas here come from that practice.
        </p>
      </aside>

      <section className="mt-12 border-t border-line pt-6">
        <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-[0.14em]">
          References
        </h2>
        <ol className="space-y-2 pl-6 text-[15px] leading-relaxed text-muted [list-style:decimal]">
          {REFERENCES.map(([cite, venue, url]) => (
            <li key={cite}>
              {cite} {venue}{" "}
              {url && (
                <a href={url} className={link}>
                  {url.replace(/^https?:\/\/(www\.)?/, "").slice(0, 48)}
                </a>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-6 font-sans text-sm">
          <a href={`${REPO}/blob/main/HUMAN_IN_THE_LOOP.md`} className={link}>
            Full human-in-the-loop document (the collaboration-first workflow)
          </a>{" "}
          ·{" "}
          <a href={REPO} className={link}>
            Source on GitHub
          </a>{" "}
          ·{" "}
          <a href="/bayanihan-collab-skill" className={link}>
            Try the sample Bayanihan collab skill
          </a>
        </p>
        <p className="mt-6">
          <a
            href="/"
            className="font-sans text-sm text-muted transition hover:text-accent"
          >
            ← Back to portfolio
          </a>
        </p>
      </section>
    </article>
  );
}
