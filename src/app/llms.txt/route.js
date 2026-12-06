import resume from "../_data/resume.json";

export const dynamic = "force-static";

// llms.txt convention (llmstxt.org): a plain map AI agents can read to find the resume.
export function GET() {
  const body = `# ${resume.name}

> ${resume.title}. ${resume.summary}

## Resume

- [Resume (HTML)](https://www.getjoe.dev/resume): one-page resume
- [Resume (JSON)](https://www.getjoe.dev/resume.json): same content, machine-readable

## More

- [Experience](https://www.getjoe.dev/experience)
- [Projects](https://www.getjoe.dev/)
- [Contact](https://www.getjoe.dev/contact)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
