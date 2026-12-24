/** @type {import("./types").BlogPost[]} Newest first. */
export const POSTS = [
  {
    slug: "atomic-habits-tldr",
    title: "Atomic Habits: a TLDR and why you should read it",
    description:
      "I like Atomic Habits by James Clear. A short summary of its main ideas, and why I recommend reading it.",
    date: "2026-12-24",
    tags: ["Books", "Habits"],
    body: [
      "I like Atomic Habits by James Clear. It is about how small actions, repeated, add up to big changes. I recommend reading it.",
      { heading: "TLDR" },
      {
        callout:
          "Make small improvements, build a system instead of only setting goals, and shape your surroundings so the good habit is the easy one.",
      },
      { heading: "Small gains compound" },
      "Getting 1% better every day makes you about 37 times better after a year. The number is an illustration, but the point holds: results arrive late, so keep going when you cannot see them yet.",
      { heading: "Systems over goals" },
      "A goal is the result you want. A system is what you do every day. Clear argues that you do not rise to the level of your goals, you fall to the level of your systems.",
      { heading: "Start with identity" },
      'Instead of "I want to read a book", think "I am a reader". Each time you do the habit, you cast a vote for that kind of person.',
      { heading: "The four laws of behavior change" },
      "Make it obvious: put the cue where you will see it. Make it attractive: pair it with something you enjoy. Make it easy: reduce the steps, and start with a version that takes two minutes. Make it satisfying: give yourself a small reward or track your streak.",
      "To break a bad habit, do the opposite: make it invisible, unattractive, difficult and unsatisfying.",
      { heading: "Read it" },
      "This summary is only the outline. The book has the examples that make the ideas stick, so read it, then pick one small habit and start today.",
    ],
  },
  {
    slug: "making-the-site-more-lively",
    title: "Making my site more lively",
    description:
      "The new getjoe.dev is more lively: a small terminal game, things that move, and simple text files for AI agents and people.",
    date: "2026-12",
    tags: ["Portfolio", "Next.js", "Design"],
    body: [
      "My old site worked. It showed my projects and my resume. But it felt a bit quiet, so I made it more lively and kept it easy to read.",
      { heading: "A small game" },
      "There is now a hidden terminal game. To get in, use the Konami code on your keyboard or on the one on the screen. It starts up, throws confetti and lets you type commands.",
      "Try `neofetch`, `ls` and `cat`. You can also ask `bs-cli` about Bayanihan Scrum. It is only a game, so you cannot break anything.",
      { heading: "Things that move" },
      "On the homepage, a terminal in the background types by itself. Cards move up when you point at them. I also added icons, a list of the tools I use and some flat 3D shadows. They are small changes, but the page feels more alive.",
      { heading: "For AI agents too" },
      "People like games, but AI agents do not need to play them. Everything the terminal says is also in [llms.txt](https://www.getjoe.dev/llms.txt), including the skills. There is also a [humans.txt](https://www.getjoe.dev/humans.txt) file that says who made the site.",
      {
        callout: "Fun for people, simple for machines, and easy to read.",
      },
    ],
  },
  {
    slug: "nodejs-built-ins-you-no-longer-install",
    title: "Node.js now ships what you used to npm install",
    description:
      "Recent Node.js versions run TypeScript, test your code and include SQLite out of the box. Fewer dependencies, less setup, same results.",
    date: "2026-12",
    tags: ["Node.js", "TypeScript", "Testing", "SQLite"],
    body: [
      "A new Node.js project used to start with a pile of dev dependencies: a TypeScript compiler, a test framework, a database driver. Recent versions of Node.js build many of these in. For small apps, scripts and services, you can skip a lot of that setup.",
      { heading: "Run TypeScript directly" },
      "Node.js can now run `.ts` files out of the box. It strips the type annotations at runtime and runs what is left, so you do not need `tsc` or `ts-node` just to execute a script.",
      { code: "node app.ts", label: "terminal" },
      "Two limits are worth knowing. Node does not type-check, so keep `tsc --noEmit` in CI if you want type errors caught. And it only strips types: syntax that needs real code generation, such as `enum` or `namespace`, needs an extra flag or a build step. Plain types, interfaces and annotations work fine.",
      { heading: "A test runner in the box" },
      "For most standard apps you no longer need Jest or Mocha. The built-in `node:test` module has `describe` and `it`, mocking, snapshot tests, watch mode and coverage reports.",
      {
        code: `import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("add", () => {
  it("adds two numbers", () => {
    assert.equal(1 + 2, 3);
  });
});`,
        label: "math.test.ts",
      },
      { code: "node --test --watch", label: "terminal" },
      "Big projects with heavy mocking or custom reporters may still want a full framework. For everything else, the built-in runner is fast and has no dependencies to keep updated.",
      { heading: "SQLite, built in" },
      "Node.js also includes a SQLite database through `node:sqlite`. It can use a file on disk or live entirely in memory, which is handy for tests, small tools and prototypes.",
      {
        code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT)");
db.prepare("INSERT INTO notes (body) VALUES (?)").run("hello");
console.log(db.prepare("SELECT * FROM notes").all());`,
        label: "db.ts",
      },
      { heading: "Also worth knowing" },
      "A few older built-ins remove even more dependencies: `fetch` for HTTP requests, `--env-file=.env` instead of dotenv, and `node --watch` instead of nodemon.",
      { heading: "Check your version" },
      "These features arrived over several releases, and some are still marked experimental or print a warning. Use a current LTS version and check the Node.js docs for the exact status before relying on one in production.",
      {
        callout:
          "Before you npm install the usual stack, check whether Node.js already ships it.",
      },
    ],
  },
  {
    slug: "larakube-kubernetes-deploys",
    title: "LaraKube: Kubernetes deploys for Laravel, minus the homework",
    description:
      "LaraKube Desktop provisions a hardened server, deploys your Laravel app on Kubernetes and writes plain manifests into your repo. Here is why I like the idea.",
    date: "2026-12",
    tags: ["Laravel", "Kubernetes", "DevOps", "Self-hosting"],
    body: [
      "Kubernetes has always been the grown-up way to run apps, and the hardest one to start with. LaraKube tries to close that gap. It is a free, open-source desktop app for macOS, Windows and Linux that sets up a server, deploys your apps to it on Kubernetes, and needs no account or sign-up.",
      "Full disclosure: LaraKube is made by [Luchtech](https://luchtech.dev/), run by a friend of mine and a proud Laravel fanboy. So read my enthusiasm with that in mind.",
      { heading: "From laptop to production in four steps" },
      "The flow is short. Scaffold a project and run it on a local cluster with hot reload. Create a server on DigitalOcean, Hetzner, Google Cloud or AWS, or bring any fresh VPS over SSH. Add the tools you need. Then build the image, push it and roll it out, either by hand or from CI on every merge.",
      "The project's demo video shows a Kubernetes server going up in about three minutes. That is not instant, but compared with setting up a cluster by hand, it is close enough.",
      { heading: "Hardened by default" },
      "The server comes locked down: a UFW firewall, fail2ban, key-only SSH, Let's Encrypt certificates and nightly backups to any S3-compatible bucket. These are the chores teams skip under deadline pressure, and getting them for free matters more to me than the speed.",
      { heading: "No lock-in" },
      "This is the part I like most. LaraKube writes plain Kubernetes manifests into your repo, and your apps keep running without it. A single k3s server runs everything at first. When you outgrow it, the same setup moves to managed Kubernetes such as DOKS, GKE or EKS.",
      "That fits how I like to pick tools: the output is standard, readable and yours, so the team can understand it without the tool.",
      { heading: "More than a deploy tool" },
      "It can also install around 30 self-hosted tools with single sign-on, HTTPS, DNS and backups wired in: Forgejo for Git and CI, Outline for docs, Uptime Kuma, Grafana, Metabase, Vaultwarden and more. For a small team paying per seat for each of those, that is a real saving.",
      { heading: "Caveats" },
      "Laravel is where it started, and it now deploys a handful of other frameworks too. It is young, so check the docs for what is stable before you bet production on it. And if you want zero infrastructure work, the LaraKube docs themselves point to Laravel Cloud instead.",
      {
        callout:
          "Kubernetes without the homework, and plain manifests you can walk away with.",
      },
    ],
  },
  {
    slug: "laravel-rust-and-ai",
    title: "Why Laravel went Rust: riding the wave, not missing it",
    description:
      "Laravel announced a Rust version of the framework. My take as a Laravel developer: Rust is picking up, AI makes it practical, and Laravel chose to lead.",
    date: "2026-12",
    tags: ["Laravel", "Rust", "AI", "Opinion"],
    body: [
      "On December 1, 2026, Taylor Otwell announced the first beta of Laravel Rust. It is not a port of the PHP framework. It is Laravel reimagined in idiomatic Rust, on Axum and Tokio, with routing, sessions, auth, models, queues and mail. Laravel's own benchmarks put it at around 18 times faster than the PHP version on a minimal app.",
      { heading: "Rust is picking up" },
      "Rust has been one of the most admired languages among developers for years, and it keeps showing up in more places: tooling, infrastructure, and now web backends. My reading is that Laravel saw where this was heading and chose to ride the wave rather than be left behind. A framework that only speaks PHP risks watching its developers drift to other ecosystems.",
      { heading: "AI made the timing right" },
      "What kept most web teams away from Rust was how hard it is to write. AI changes that. Laravel says the new framework is designed for building with AI, and every new app ships with agent skills that teach coding agents how to write and test it. Otwell has said the Laravel team now writes Go and Rust thanks to AI. The cost of Rust dropped, so the speed is suddenly worth it.",
      { heading: "Understanding comes with the framework" },
      "A fair worry is whether teams will understand code in a harder language. I think Laravel answers that the way it always has. The framework is written to its own ideals: clear conventions, a familiar structure, and good documentation. Laravel developers will recognize the shape of a Laravel Rust app, and the docs fill in the rest.",
      "That fits how I like to pick technology: tools that people can follow and learn from the docs, not ones that hide how they work.",
      { heading: "What I would do" },
      "It is a beta, and there is no conversion tool, so moving means rewriting. Laravel suggests running a PHP app and a Rust app side by side on the same database. I would start there: pick one slow part of a system, rebuild it in Laravel Rust with AI help, and see how it feels.",
      {
        callout:
          "Rust was coming either way. Laravel chose to bring its conventions and docs with it.",
      },
    ],
  },
  {
    slug: "ai-jobs-and-the-economy",
    title: "AI is not taking jobs directly. It is changing who gets hired.",
    description:
      "My opinion on AI and jobs: AI changes which experts companies pay for, so they can cut senior roles and train new people more cheaply than before.",
    date: "2026-12",
    tags: ["AI", "Jobs", "Opinion"],
    body: [
      "This is my opinion, not research. I used to keep it as an appendix to my Bayanihan Scrum paper, but it is a different topic, so it gets its own post.",
      { heading: "Keep the people, add the tools" },
      "Companies can work alongside AI and keep their people. Staying competitive does not mean replacing humans. It means pairing them with good tools.",
      { heading: "Not replaced, repriced" },
      "AI is not taking jobs directly. What it changes is which highly paid experts a company needs. When an AI assistant can carry much of the know-how, a company can cut down on senior developers and train new ones faster and more cheaply than ever before.",
      "The economy adds to the pressure, and AI is often the reason given for cuts that were coming anyway. But the real shift is in who gets hired, and at what price.",
      { heading: "Not about the singularity" },
      "The mood right now expects AI to end in a singularity, as in scenarios like AI 2027 (ai-2027.com). I am not writing about models or timelines. I care about keeping governance in human hands: who decides, who approves, and who is accountable.",
      "Those questions matter for the AI we have today, which is useful, sometimes wrong, and still needs human judgment.",
      {
        callout: "AI is a tool for people, not a reason to let them go.",
      },
    ],
  },
  {
    slug: "bayanihan-scrum-code-review-story",
    title: "A hypothetical team, and a code review that took eleven minutes",
    description:
      "A made-up story of a Bayanihan Scrum team that keeps product, design and AI-written code aligned, so review is checking, not guessing.",
    date: "2026-12",
    tags: ["Bayanihan Scrum", "AI", "Code Review", "Agile"],
    body: [
      "This is a hypothetical story. The team and events are made up. It shows how Bayanihan Scrum should, in theory, allow more human collaboration and less stress, because reviewers only have to review code, not rebuild the intent behind it.",
      { heading: "The team" },
      "Six people: Liza, the product owner; Marco, the senior developer; Paolo and Bea, developers; Jun, QA; and Carla, the Scrum Master. They use AI for nearly everything, but people make the decisions, together.",
      { heading: "Discover: everyone asks" },
      "Operations asks for drivers to reschedule a failed delivery from the app. Liza shares a draft requirements.md in the daily collaboration session. The AI flags gaps: what if the new slot is full? Paolo, the junior, almost stays quiet, then asks: can a driver reschedule twice? Nobody had thought of it. Liza adds the rule: once, then it goes to dispatch.",
      { heading: "Design: the senior decides, the team challenges" },
      "Marco drafts design.md. The AI points out that an existing architecture decision record says every slot change goes through the booking service, never straight to the database. Bea suggests a quicker shortcut, Marco explains why it would let two drivers claim one slot, and the reason is written down. Jun writes the test cases before any code exists.",
      { heading: "Plan and build" },
      "Carla splits the work into tasks.md, each task linked to a requirement and a design section. Paolo gives the three files to his AI agent. Its first attempt writes to the slots table directly. Paolo catches it at once, not because he is clever, but because he was in the design session.",
      { heading: "Review: eleven minutes" },
      "Bea reviews the 240-line pull request in eleven minutes. She already knows what it should do: the reschedule-once test is there, no direct slot writes, nothing beyond the task. That leaves her free to spot what specs miss, an error message only in English, which she raises as a gift, not a fault.",
      "The drift between product, architecture and the developer running the AI was caught before any code was written, by people talking to each other. Review became checking, not guessing.",
      { heading: "Not a new idea" },
      "Before AI, and before Git, my computer professor reviewed our code submissions by hand. It worked because the professor set the problem and knew exactly what a correct answer should look like. Bayanihan Scrum asks the same of a team: understand how it is built first, and review gets lighter.",
      {
        callout:
          "Collaborate on the what and the why first. Then the code review is the easy part.",
      },
    ],
  },
  {
    slug: "my-name-on-my-commits",
    title: "I write my own commit messages, even with an AI",
    description:
      "Claude is honest about its work, and that keeps me honest about mine. So it asks what I did, I explain, and the commit message is mine.",
    date: "2026-11",
    tags: ["AI", "Claude Code", "Git", "Code Review", "Dev Journey"],
    body: [
      "What I like most about working with Claude is that it is honest. It tells me what it changed, what it did not check, and where it is unsure. That makes me more honest about my own work, and I like being held to that.",
      "So I do not let it write my commit messages. I would rather it ask me: what did you do, and why? I explain in my own words, and that becomes the message.",
      "Explaining it is the review. If I cannot say what a change does, I have not understood it, and it does not get committed.",
      { heading: "No co-authored-by line" },
      "Because I reviewed the code and wrote the message, there is no `Co-authored-by` line on my commits. A small skill keeps it off and makes the agent stop and ask before anything is committed.",
      {
        callout:
          "The AI can write the code. I still read it, understand it and explain it. That is the part I sign.",
      },
    ],
  },
  {
    slug: "shopify-app-vercel-and-hmac",
    title: "What surprised me about building a Shopify app",
    description:
      "Leading a Shopify app build taught me something odd: you do not control the deploy, and Shopify signs every request before it reaches you.",
    date: "2026-11",
    tags: ["Shopify", "Vercel", "Webhooks", "Security", "Dev Journey"],
    body: [
      "I joined a small team as tech lead to build a Shopify app, in Java and JavaScript, with security as the main requirement. I had worked on Shopify storefronts before, but building an app that lives inside someone else's platform is a different job, and the interesting part was not the code.",
      "A Shopify app is not a website merchants visit. It sits behind the merchant's store, and Shopify decides when to talk to it. That one sentence shapes the whole architecture.",
      { heading: "You do not control the deploy" },
      "The app deploys to Vercel. That sounds unremarkable until you notice what it means: the platform decides how your code is built, where it runs, and how long a request is allowed to take. There is no box to log into and no process to restart.",
      "Coming from Laravel on Linux servers, that took adjusting. You stop asking how do I configure the server, and start asking what does the platform promise me. Everything you would normally solve with a long-running process has to be solved some other way.",
      { heading: "Shopify sits in the middle" },
      "Requests do not arrive from a browser. They arrive from Shopify, which proxies them through to your app and signs them on the way with an HMAC-SHA256 signature, computed using your app's own secret.",
      "Your job on every single request is to recompute that signature and compare it. If it does not match, you drop the request. It is a few lines of code and it is essentially the whole security model: the signature is the only thing proving the request came from Shopify and not from someone who guessed your URL.",
      "Verify it before you do anything else, including before you parse the body. That ordering catches people out.",
      { heading: "What I took from it" },
      "You own neither end: Shopify in front, Vercel underneath, your app in the gap. The work is less about what you would prefer to build and more about reading two sets of promises carefully and designing for them.",
      {
        callout:
          "The interesting constraint was not what I could build. It was how little of the path my code actually sits on.",
      },
    ],
  },
  {
    slug: "three-ai-skill-sets-to-install",
    title: "Three AI skill sets worth installing",
    description:
      "Three open-source skill sets for AI coding agents, with links: Ponytail, Superpowers and Anthropic's own skills repository.",
    date: "2026-07",
    tags: ["AI", "Agent Skills", "Claude Code", "Open Source", "Dev Journey"],
    body: [
      "A skill is a folder with a `SKILL.md` file: plain instructions an AI coding agent loads when a task calls for them. There is no model training involved. You can open the file and read exactly what it tells the agent to do.",
      "There are thousands of them now. These are three sets I would point a teammate to first, each with a link to its source.",
      { heading: "1. Ponytail" },
      "[Ponytail](https://github.com/DietrichGebert/ponytail) makes the agent work like a lazy senior developer: understand the problem, find the smallest correct change, and stop. It does not cut validation, error handling, security or accessibility.",
      "It also comes with a review command and an audit command, and three levels: lite, full and ultra. In Claude Code it installs as a plugin:",
      {
        label: "Claude Code",
        code: "/plugin marketplace add DietrichGebert/ponytail\n/plugin install ponytail@ponytail",
      },
      { heading: "2. Superpowers" },
      "[Superpowers](https://github.com/obra/superpowers) is a set of skills about process. It pushes the agent to brainstorm and plan before writing code, to work test-first, and to debug in a methodical way instead of guessing.",
      "Where Ponytail is about writing less, Superpowers is about working in the right order. The install steps are in its README.",
      { heading: "3. Anthropic's skills repository" },
      "[anthropics/skills](https://github.com/anthropics/skills) is the official collection from Anthropic. It covers document work (Word, PDF, PowerPoint and Excel files) and includes a skill for writing your own skills.",
      "It is also the best place to learn the format. Read two or three of its `SKILL.md` files and you will know how to write one for your own team.",
      { heading: "Read before you install" },
      "A skill is a set of instructions your agent will follow, with access to your code and your terminal. Treat it like any other dependency: install from the original repository, not a copy, and read the files first.",
      {
        callout:
          "Start with one. A skill that changes how the agent works on every task is easier to judge when it is the only thing you changed.",
      },
    ],
  },
  {
    slug: "env-files-in-spring-boot",
    title: "Using .env files in Java Spring Boot",
    description:
      "You can use .env files in Spring Boot with the spring-dotenv library: a small dependency that brings a familiar workflow from other ecosystems.",
    date: "2025-12",
    tags: [
      "Java",
      "Spring Boot",
      "DotEnv",
      "Backend Development",
      "Software Engineering",
      "Dev Journey",
    ],
    body: [
      "December realization: You can actually use `.env` files in Java Spring Boot. 👀",
      "Coming from other development ecosystems, I've gotten used to having a `.env` file where I can keep environment variables like:",
      {
        label: ".env",
        code: "DATABASE_URL\nDATABASE_USERNAME\nDATABASE_PASSWORD\nAPI_BASE_URL",
      },
      "So naturally, when working with Spring Boot, I initially thought `application.properties` or `application.yml` was the only way to manage these configurations.",
      "Turns out, there's another option.",
      "Spring Boot doesn't natively load `.env` files like some other frameworks do. But with an additional library like `spring-dotenv`, you can bring that familiar `.env` workflow into your Spring Boot application.",
      "Essentially, you can have a `.env` file locally, keep your credentials and environment-specific values there, and access them through Spring's Environment and configuration binding mechanisms.",
      "One small dependency, but a pretty convenient development experience.",
      "And that's what makes this interesting: Java and Spring Boot already have a powerful externalized configuration system. Sometimes, we just overlook the libraries that extend it to support familiar workflows from other ecosystems.",
      {
        callout:
          "The takeaway? Not every useful feature needs to be built into the framework itself. Sometimes, the community has already built the missing piece.",
      },
      "Another small but useful discovery before the year ends. 🎄",
    ],
  },
  {
    slug: "django-bug-tracker-instead-of-jira",
    title: "Trying an open-source Django bug tracker instead of Jira",
    description:
      "Our 10-person team fit Jira's free limit but did not want to be tied to it. We tried an open-source Python tracker with Docker. Here is how it went.",
    date: "2025-09",
    tags: [
      "Django",
      "Docker",
      "Python",
      "Bug Tracker",
      "Jira",
      "Open Source",
      "Dev Journey",
    ],
    body: [
      "Our tickets lived in Jira, so Jira is what we used. We are a small team: 7 developers and 3 QA. That is exactly 10 users, which fits Jira's 10-user limit, but only just. One more person and we would be paying, and by then every ticket we had would be sitting in a tool we could not easily leave.",
      "We did not want to get tied to it. So I went looking, and learned something I should have known already: there are open-source bug trackers written in Python that you can host yourself, instead of using or paying for Jira.",
      "Think [Taiga](https://github.com/kaleidos-ventures/taiga-back), or lighter options like [GlitchTip](https://gitlab.com/glitchtip/glitchtip-backend) and [django-helpdesk](https://github.com/django-helpdesk/django-helpdesk). They are Django apps.",
      { heading: "Why self-host a ticket system at all?" },
      "It is a fair question. A ticket system is a small line item, and it can simply be covered as part of the development costs.",
      "But this is a freelance setup, and in a freelance setup every cost that can be reduced is important. A subscription that grows with each person you add is exactly the kind of cost worth removing before it starts.",
      "And a small yay on top: these trackers are written in Python, a favorite language of mine. If something needs changing, I can read the code and change it.",
      { heading: "A bit old, and that was my worry" },
      "Some of these projects are a bit old, and an older Django app is not fun to install straight onto a current Linux machine.",
      "Modern distros block global `pip` installs with an `externally-managed-environment` error, and the system Python is often newer than the one the project expects. The database adapter wants system C libraries that need root to install. Then the app and Postgres have to find each other on ports that something else may already be using.",
      "That is an afternoon of setup before you have even seen a login screen, which is a lot to spend on a tool you only want to try.",
      { heading: "We tried it with Docker" },
      "Docker made it easy to try. The container carries the Python version, the libraries and the database the project wants, so its age stops mattering to the host. Nothing gets installed on the machine itself.",
      "We did not have to write the Docker setup ourselves either. Taiga publishes one, [taiga-docker](https://github.com/taigaio/taiga-docker/), and that is what we tried. It ran. There were some gotchas along the way, but nothing that stopped us from getting it up and clicking around.",
      { heading: "Where we ended up" },
      "The bigger problem is not the setup, and it is not Taiga, which is still maintained. It is our own history. All of our previous tasks are in Jira, and that history is going to be hard to let go.",
      "So I think we will switch back to tracking issues with GitHub Projects and issues. It is free, which answers the cost question, and it sits right next to the code.",
      {
        callout:
          "Trying an open-source alternative cost us very little, thanks to Docker. The hard part of changing a ticket system is not installing the new one. It is leaving your task history behind.",
      },
    ],
  },
];

/** @param {string} date "YYYY-MM" or "YYYY-MM-DD" @returns {string} e.g. "December 2025" */
export function formatDate(date) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d || 1)).toLocaleDateString("en-US", {
    ...(d ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
