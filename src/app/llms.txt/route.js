import resume from "../_data/resume.json";
import { HOME, NEOFETCH, PRINCIPLES, TLDR } from "../terminal/files";

export const dynamic = "force-static";

/** Every terminal file as a titled text block. @param {import("../terminal/shell").Dir} dir
 * @param {string} path @returns {string[]} */
const cat = (dir, path) =>
  Object.entries(dir).flatMap(([name, node]) =>
    typeof node === "string"
      ? [`### ${path}/${name}\n\n\`\`\`\n${node}\n\`\`\``]
      : cat(node, `${path}/${name}`),
  );

// llms.txt convention (llmstxt.org): a plain map AI agents can read to find the resume.
export function GET() {
  const body = `# Jose (Joe) Palala

> ${resume.title}. ${resume.summary}

## Resume

- [Resume (HTML)](https://www.getjoe.dev/resume): one-page resume
- [Resume (JSON)](https://www.getjoe.dev/resume.json): same content, machine-readable

## More

- [Experience](https://www.getjoe.dev/experience)
- [Projects](https://www.getjoe.dev/)
- [Contact](https://www.getjoe.dev/contact)
- [humans.txt](https://www.getjoe.dev/humans.txt): who made this site
- [Bayanihan collab skill](https://www.getjoe.dev/skills/bayanihan-collab/SKILL.md): installable agent skill

## Terminal

[The terminal](https://www.getjoe.dev/terminal) is a game only, an easter egg for people. It is not a real shell or an API, and nothing needs to be played or logged in to: everything it says is below.

### neofetch

\`\`\`
${NEOFETCH}
\`\`\`

### bs-cli principles

\`\`\`
${PRINCIPLES}
\`\`\`

### bs-cli tldr

\`\`\`
${TLDR}
\`\`\`

${cat(HOME, "~").join("\n\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
