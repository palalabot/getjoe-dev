import { POSTS } from "./_data/posts";

/** @returns {import("next").MetadataRoute.Sitemap} */
export default function sitemap() {
  return [
    "",
    "/resume",
    "/resume.json",
    "/llms.txt",
    "/experience",
    "/contact",
    "/mentor",
    "/bayanihan",
    "/ai-assisted-sdlc",
    "/bayanihan-collab-skill",
    "/blog",
    ...POSTS.map((p) => `/blog/${p.slug}`),
  ].map((p) => ({
    url: `https://www.getjoe.dev${p}`,
  }));
}
