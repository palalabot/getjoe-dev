import { PROJECTS } from "../_data/projects";
import resume from "../_data/resume.json";

const FOCUS = `# focus

ticket is boss. one ticket. no wander.

1. read ticket. read spec.
2. show ACs. each AC match spec? no match = say it, ask.
3. plan small. one AC, one slice.
4. TDD: red test. make green. clean. next.
5. new shiny idea? write down. not now.

done = all AC green. then stop.`;

const FASTER = `# faster (Bayanihan Scrum, agentic form)

Share knowledge through shared AI knowledge docs.

- Before work: agent reads the shared doc.
- While working: write down decisions, assumptions and questions.
- After work: update the doc, so the next person or agent starts there.
- Ask early. People decide; AI assists and never gates.

More: /bayanihan`;

/** What `neofetch` prints beside the logo, all from resume.json. */
export const NEOFETCH = [
  "guest@joeos",
  "-----------",
  `Host: ${resume.name}`,
  `Role: ${resume.title}`,
  `Location: ${resume.location}`,
  "Shell: zsh",
  ...resume.skills.map((s) => `${s.category}: ${s.items.join(", ")}`),
].join("\n");

/** The mini file system behind ls, cd and cat. @type {import("./shell").Dir} */
export const HOME = {
  "about.txt": `${resume.name}, ${resume.title}\n${resume.location}\n\n${resume.summary}`,
  projects: Object.fromEntries(
    PROJECTS.filter((p) => p.category === "project").map((p) => [
      `${p.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}.txt`,
      [p.title, p.description, p.link].filter(Boolean).join("\n\n"),
    ]),
  ),
  skills: {
    focus: { "SKILL.md": FOCUS },
    faster: { "SKILL.md": FASTER },
    fun: { "SKILL.md": "# fun\n\ntouch grass." },
  },
};
