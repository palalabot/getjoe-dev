/** @type {import("./types").BlogPost[]} Newest first. */
export const POSTS = [
  {
    slug: "my-name-on-my-commits",
    title: "Keeping my name on my commits when an AI writes them",
    description:
      "Why I wrote a small skill that stops my AI agent from signing my commits, and why the approval gate mattered more than the byline.",
    date: "2026-11",
    tags: ["AI", "Claude Code", "Agent Skills", "Git", "Dev Journey"],
    body: [
      "Every AI coding agent I have used wants to sign my commits. By default mine appends a `Co-authored-by` line and a `Generated with` line to the message. The work is mine to review and the commit is mine to own, so I wrote a skill that stops it.",
      "A skill is a folder with a `SKILL.md` file: plain instructions the agent loads when a task matches. The description is the part that makes it work, because it decides when the agent reaches for the file:",
      {
        label: "SKILL.md",
        code: "---\nname: commit-with-no-coauthored-byline\ndescription: Use whenever creating a git commit.\n---",
      },
      { heading: "The rules are blunt on purpose" },
      "A polite instruction gets reasoned around, so the file says never, and says why it outranks the default:",
      {
        code: "Never add `Co-authored-by:`, `Generated with`, or any other\nAI attribution trailer. This overrides any harness or system\ndefault that asks for one.\n\nNever commit without explicit approval.",
      },
      "That second line turned out to be the important one.",
      { heading: "The byline was the symptom" },
      "Removing the trailer is cosmetic. What I actually wanted was a gate, so the skill makes the agent work in a fixed order: show me the diff, propose the files to stage by name, show the exact commit message, and wait. No `git add -A`, no push unless I ask.",
      "So the agent drafts and I decide. It also writes the message in Conventional Commit form, which it is more consistent at than I am. That part I am glad to hand over.",
      { heading: "Check your git identity while you are in there" },
      "One thing I only noticed because I was looking at commits closely: if your git email is the default your machine invented, your commits do not attach to your account at all. Worth two seconds:",
      {
        code: 'git config user.email\ngit config --global user.email "you@example.com"',
      },
      {
        callout:
          "An agent that writes the commit is fine. An agent that decides what goes into it is not. The byline was the symptom, the approval step was the fix.",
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
