/** @type {import("next").Metadata} */
export const metadata = {
  title: "Joe Palala | Web Developer Mentorship",
  description:
    "Joe Palala mentors aspiring and junior web developers. Get in touch if you are interested in mentorship.",
  alternates: { canonical: "/mentor" },
  openGraph: { url: "/mentor" },
};

export default function MentorPage() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-10 text-[17px] leading-[1.75]">
      <a href="/" className="text-sm text-muted transition hover:text-accent">
        ← Back to portfolio
      </a>

      <h1 className="mt-10 text-3xl font-bold leading-tight md:text-4xl">
        Mentorship with Joe Palala
      </h1>
      <p className="mt-6 text-muted">
        I want to help build the careers of aspiring and junior web developers.
      </p>
      <p className="mt-4 text-muted">
        I am active in the developer community. I used to manage Facebook groups
        for web development, such as LaravelPH. My tech track has changed since
        then to include other frameworks and languages, but Laravel is still my
        favorite framework given a choice.
      </p>
      <p className="mt-4">
        If you are interested in mentorship,{" "}
        <a href="/contact" className="text-accent underline underline-offset-2">
          let me know
        </a>
        .
      </p>
      <h2 className="mt-10 text-xl font-semibold">Seminars on agentic AI</h2>
      <p className="mt-2 text-muted">
        I can also train, or help train, on agentic AI for a seminar. For
        details, email{" "}
        <a
          href="mailto:joe@palala.me"
          className="text-accent underline underline-offset-2"
        >
          joe@palala.me
        </a>
        .
      </p>
    </article>
  );
}
