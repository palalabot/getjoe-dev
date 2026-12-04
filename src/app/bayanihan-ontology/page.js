/** @type {import("next").Metadata} */
export const metadata = {
  title: "Bayanihan Scrum and Ontology-Driven AI | Joe Palala",
  description:
    "Joe Palala on why AI systems built on business ontologies need developers close to the ground, and how Bayanihan Scrum keeps the model true to reality.",
  alternates: { canonical: "/bayanihan-ontology" },
  // Hidden page: reachable by direct link only, kept out of search.
  robots: { index: false, follow: false },
  openGraph: { type: "article", url: "/bayanihan-ontology" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bayanihan Scrum and Ontology-Driven AI",
  author: {
    "@type": "Person",
    name: "Joe Palala",
    url: "https://www.getjoe.dev",
  },
  datePublished: "2026-12-04",
  dateModified: "2026-12-04", // update when content changes
  mainEntityOfPage: "https://www.getjoe.dev/bayanihan-ontology",
  about: [
    "Ontology",
    "Domain-driven design",
    "Event storming",
    "Bayanihan Scrum",
  ],
};

const REFERENCES = [
  [
    "Evans, E. (2003). Domain-Driven Design: Tackling Complexity in the Heart of Software.",
    "Addison-Wesley.",
    "https://www.domainlanguage.com/ddd/",
  ],
  ["Brandolini, A. Event Storming.", "", "https://www.eventstorming.com"],
  [
    "Palantir. Foundry Ontology overview.",
    "",
    "https://www.palantir.com/docs/foundry/ontology/overview/",
  ],
  ["W3C. OWL Web Ontology Language.", "", "https://www.w3.org/OWL/"],
];

/** @param {{ title: string, children: import("react").ReactNode }} props */
function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

const link = "text-accent underline underline-offset-2";

export default function BayanihanOntologyPage() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-10 text-[17px] leading-[1.75]">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <a
        href="/bayanihan"
        className="text-sm text-muted transition hover:text-accent"
      >
        ← Back to Bayanihan Scrum
      </a>

      <header className="mt-10 border-b border-line pb-8">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          Bayanihan Scrum and Ontology-Driven AI
        </h1>
        <p className="mt-4 text-muted">
          An extension to{" "}
          <a href="/bayanihan" className={link}>
            Bayanihan Scrum
          </a>{" "}
          by{" "}
          <a href="/" className={link}>
            Joe Palala
          </a>
          . AI systems are starting to work from models of the business itself,
          not just from database tables. When that happens, who understands the
          business matters more than ever.
        </p>
      </header>

      <Section title="From tables to models of the business">
        <p>
          For decades, building software meant translating the business into a
          database. A customer, an order or a delivery became rows and columns,
          and the business had to bend to the schema&apos;s constraints.
          Developers spent much of their time converting between how people talk
          about the work and how the tables store it.
        </p>
        <p>
          AI systems are moving toward ontologies instead: models of the real
          objects in a business, how they relate, and what people can do with
          them. Palantir&apos;s Ontology [3] is one well-known example, and the
          idea goes back to the semantic web&apos;s OWL [4]. An AI agent that
          reasons over &ldquo;a delivery that failed and needs a new slot&rdquo;
          is working closer to reality than one that reasons over a join between
          two tables.
        </p>
      </Section>

      <Section title="A model is only as true as the people who build it">
        <p>
          An ontology does not fix a misunderstanding. It encodes it. If the
          people building the model have never seen how the business actually
          runs, the model will describe the business as someone imagined it, and
          the AI will act on that imagined version.
        </p>
        <p>
          That is the gap Bayanihan Scrum aims to close. In many companies,
          design and product thinking happen far from the developers, who
          receive tickets and fill in tables. Bayanihan Scrum brings developers
          into Discover and Design, next to product owners and QA, so they hear
          how people really use what they build. Domain-driven design calls this
          a ubiquitous language [1], and Event Storming [2] is one workshop for
          building it together. The shared understanding becomes the model.
        </p>
      </Section>

      <Section title="Everyone who builds the product is a developer">
        <p>
          Frameworks matter less than they used to. With an AI assistant, anyone
          can pick up a new framework and be productive in it quickly. What AI
          cannot supply is an understanding of the business, the people in it,
          and the problem they are trying to solve.
        </p>
        <p>
          So the word developer should stretch to mean anyone who contributes to
          product development: the engineer, the QA, the designer, the product
          owner, and the person on the ground who knows how the work really
          happens. In the spirit of <em>bayanihan</em>, they carry the model
          together, and the closer they are to the ground, the closer the model
          is to reality.
        </p>
      </Section>

      <Section title="Working with clients and agencies">
        <p>
          Many Filipino developers work through outsourcing and BPO agencies.
          The usual model is staff augmentation: the client borrows a developer
          for the length of a contract, hands over tickets, and expects code
          back. That is the waterfall hand-off again, only across two companies.
          The developer never shares the client&apos;s understanding of the
          product, so they cannot really collaborate.
        </p>
        <p>
          Bayanihan Scrum works better when each developer acts like a
          consultant, or what some companies call a forward-deployed engineer.
          The agency provides the network, the employment contract and the
          support. The developer runs their own client relationship, joins the
          client&apos;s team as a real member, and decides and designs together
          with them. This is <em>malasakit</em> in practice: caring about the
          client&apos;s product as if it were your own.
        </p>
        <p>
          This needs more flexible contracts than a fixed list of hours and
          deliverables, and that is harder to sell. It is still the honest way
          to get what clients actually want from a team, not just extra hands.
        </p>
      </Section>

      <aside className="mt-10 border-l-2 border-line pl-5 text-[15px] leading-relaxed text-muted">
        <strong className="font-semibold text-foreground">Status.</strong> This
        is an idea that extends a working paper. It has not been tested, and
        there are no metrics yet.
      </aside>

      <section className="mt-12 border-t border-line pt-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em]">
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
      </section>
    </article>
  );
}
