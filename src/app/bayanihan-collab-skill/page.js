/** @type {import("next").Metadata} */
export const metadata = {
  title: "Bayanihan Collab Skill for Claude Code | Joe Palala",
  description:
    "A free Claude Code skill by Joe Palala that helps you ask teammates for input early and break waterfall hand-offs, from Bayanihan Scrum.",
  alternates: { canonical: "/bayanihan-collab-skill" },
  openGraph: { type: "article", url: "/bayanihan-collab-skill" },
};

const FILE = "/skills/bayanihan-collab/SKILL.md";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bayanihan Collab Skill for Claude Code",
  author: {
    "@type": "Person",
    name: "Joe Palala",
    url: "https://www.getjoe.dev",
  },
  datePublished: "2026-12-04",
  dateModified: "2026-12-04", // update when content changes
  mainEntityOfPage: "https://www.getjoe.dev/bayanihan-collab-skill",
};

const STEPS = [
  [
    "Spot the waterfall",
    "It points out when you are waiting in line: starting only after the spec is final, showing work only when it is done, or leaving problems for QA to catch.",
  ],
  [
    "Unblock instead of wait",
    "It suggests one move that keeps work going: share a draft and ask now, write down your assumption and continue, split off the part that does not depend on the answer, or pair for 15 minutes.",
  ],
  [
    "Ask well",
    "It helps you write a short message: one line of context, one specific question, what you will assume if nobody answers, and when you need it.",
  ],
  [
    "Ask the right person",
    "It routes the question to the role that owns it: product owner for what and why, senior developer for how it is built, QA for what correct looks like, Scrum Master for blockers.",
  ],
  [
    "Give feedback as a gift",
    "When you are the reviewer, it helps you name the idea, not the person, and give a reason and a suggestion.",
  ],
];

const INSTALL = `mkdir -p ~/.claude/skills/bayanihan-collab
curl -o ~/.claude/skills/bayanihan-collab/SKILL.md \\
  https://www.getjoe.dev${FILE}`;

const EXAMPLE = `Working on the reschedule endpoint. Can a driver reschedule
the same delivery twice? I'm assuming once, then it goes to
dispatch, and building it that way. Could you confirm by
tomorrow's session?`;

const link = "text-accent underline underline-offset-2";
const pre =
  "mt-3 overflow-x-auto rounded-md border border-line p-4 font-mono text-sm leading-relaxed";

export default function BayanihanCollabSkillPage() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-10 text-[17px] leading-[1.75]">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <a href="/" className="text-sm text-muted transition hover:text-accent">
        ← Back to portfolio
      </a>

      <header className="mt-10 border-b border-line pb-8">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          Bayanihan Collab Skill
        </h1>
        <p className="mt-4 text-muted">
          A sample Claude Code skill from{" "}
          <a href="/bayanihan" className={link}>
            Bayanihan Scrum
          </a>
          . It coaches you to ask teammates for input early and clearly, so work
          moves together instead of waiting in a line of waterfall hand-offs. It
          drafts the message; you send it.
        </p>
        <p className="mt-3 text-muted italic">
          Yes, it is an AI skill that tells you to talk to humans. We are as
          surprised as you are.
        </p>
      </header>

      <section className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">The gist</h2>
        <p className="text-muted">
          Stuck? Ask your agent. It tells you who to ask, what to ask and how to
          keep working while you wait, then drafts the message.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">
          Wait, isn&apos;t the agent supposed to replace asking people?
        </h2>
        <p className="text-muted">
          That is the pitch, and it is the trap. Agile works because a team
          shares an understanding of what it is building and why. That shared
          understanding is what turns a group of individuals into a team instead
          of independent silos.
        </p>
        <p className="mt-3 text-muted">
          When everyone asks the agent instead of each other, the understanding
          stops being shared. Each person ends up with a private version in a
          private chat. Product, design and code drift apart, and every review
          starts from zero because nobody else knows how it was meant to work.
        </p>
        <p className="mt-3 text-muted">
          So if everyone just asks the agent, what is the team for? A row of
          token-maxxers, each burning through a context window to rediscover
          what the person at the next desk already knew. Same answer, ten times
          the tokens, zero shared understanding.
        </p>
        <p className="mt-3 text-muted">
          This skill does the opposite of what you might expect from an agent:
          it sends you back to your people, so the team learns together.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">What it does</h2>
        <ol className="list-decimal space-y-3 pl-5">
          {STEPS.map(([title, text]) => (
            <li key={title}>
              <strong className="font-semibold">{title}.</strong>{" "}
              <span className="text-muted">{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">Example message</h2>
        <pre className={pre}>{EXAMPLE}</pre>
      </section>

      <section className="mt-8">
        <h2 className="mb-2 text-xl font-semibold">Install</h2>
        <p className="text-muted">
          Save the skill file to your Claude Code skills folder:
        </p>
        <pre className={pre}>{INSTALL}</pre>
        <p className="mt-3 text-muted">
          Or{" "}
          <a href={FILE} download className={link}>
            download SKILL.md
          </a>{" "}
          and read it first. Start a new session, then say you are blocked or
          type <code>/bayanihan-collab</code>.
        </p>
      </section>

      <aside className="mt-10 border-l-2 border-line pl-5 text-[15px] leading-relaxed text-muted">
        <strong className="font-semibold text-foreground">Status.</strong> This
        is a sample. It is written instructions for the AI, not tested across
        teams, and there are no metrics yet. Adapt it to your team&apos;s roles.
      </aside>

      <p className="mt-10 text-muted italic">
        If this page saved you a meeting, you are using it wrong. It was
        supposed to get you into a short one.
      </p>
    </article>
  );
}
