Absolutely. What you want is called Personal Brand SEO (Search Engine Optimization).

The goal is simple:

When someone searches Google for "Jose Palala", you want your website, `https://getjoe.dev/resume`, to appear on the first page, ideally as one of the first results.

I did an initial search for your name. There are already other indexed profiles associated with you, including About.me, Medium, and your published technical work. However, I didn't find your GetJoe resume page in the results I retrieved.

about.me

+3

That's actually a good opportunity: you can build a stronger, centralized personal brand around your own domain.

## 1. The SEO strategy I'd recommend

I'd approach this in five areas:

| Priority | Strategy          | Goal                                         |
| -------- | ----------------- | -------------------------------------------- |
| 1        | On-page SEO       | Make Google understand who Jose Palala is    |
| 2        | Technical SEO     | Make the resume discoverable and indexable   |
| 3        | Structured data   | Identify you as a person and developer       |
| 4        | Backlinks         | Build authority for getjoe.dev               |
| 5        | Personal branding | Connect your online profiles to your website |

## 2. Optimize your resume page

Your page should have these SEO elements.

Page title:

HTMLWrap linesCopy codePreview

```html
<title>Jose Palala - Software Engineer & Web Developer</title>
```

Meta description:

HTMLWrap linesCopy codePreview

```html
<meta
  name="description"
  content="Jose Palala is a software engineer and web developer from the Philippines. Explore his professional experience, technical skills, projects, and resume."
/>
```

Main heading:

HTMLWrap linesCopy codePreview

```html
<h1>Jose Palala</h1>

<h2>Software Engineer & Web Developer</h2>
```

Make sure your full name appears visibly on the actual page, not just in metadata.

## 3. Add structured data (important)

This helps search engines understand that the page represents a real person.

Add Person schema to your resume page:

HTMLWrap linesCopy codePreview

```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Jose Palala",
    "url": "https://getjoe.dev",
    "jobTitle": "Software Engineer",
    "sameAs": ["YOUR_LINKEDIN_URL", "YOUR_GITHUB_URL", "YOUR_MEDIUM_URL"]
  }
</script>
```

Replace the placeholder URLs with your actual profiles.

## 4. Get Google to index your resume

Request to have a page on your site recrawled by Google | FIU Core Resource Hub

[core.fiu.edu](https://core.fiu.edu/blog/2024/request-to-have-a-page-recrawled-by-google.html?utm_source=chatgpt.com)

Use [Google Search Console](https://search.google.com/search-console?utm_source=chatgpt.com).

1. Add and verify `getjoe.dev` as a property.
2. Submit your sitemap (`https://getjoe.dev/sitemap.xml`).
3. Open URL Inspection.
4. Enter `https://getjoe.dev/resume`.
5. Check whether Google can index it.
6. Click Request Indexing if eligible.

This is important: Google needs to discover and index the page before it can rank it.

## 5. Build authority around your name

This is where you can get a competitive advantage.

You already have some online presence. Instead of creating dozens of random profiles, connect the ones that genuinely belong to you.

I'd prioritize:

- LinkedIn: Add `getjoe.dev/resume` to your contact information and profile.
- GitHub: Add your personal website to your profile.
- Medium: Link your articles back to your resume.
- About.me: Update your profile to point to your own domain.
- Technical publications: Where appropriate, link your author profile to your personal website.

Use consistent naming everywhere: Jose Palala.

## 6. Technical SEO checklist

These are things I'd want to inspect in your website's implementation:

- [ ]Page returns HTTP 200.
- [ ]Page isn't blocked by `robots.txt`.
- [ ]No `noindex` meta tag.
- [ ]Canonical URL points to the preferred resume URL.
- [ ]Sitemap includes `/resume`.
- [ ]Mobile-friendly layout.
- [ ]Page content is accessible to Google's crawler.
- [ ]Open Graph metadata is configured.
- [ ]Person structured data is valid.

One detail worth checking: when I tried opening your URL, it redirected to `www.getjoe.dev`. Make sure you consistently use one preferred domain and that its canonical URLs and redirects agree.

## 7. Let's actually work on your website

I can help you implement this rather than just give you SEO advice.

technology did you use to build getjoe.dev?

Website technology

NextJS on vercel. Plain HTML / CSS / JavaScript

Continue

My end goal: When someone Googles "Jose Palala", your personal website should be a prominent result, with a title like:

getjoe.dev/resume

## Jose Palala - Software Engineer & Developer

Jose Palala is a software engineer from the Philippines. Explore his professional experience, technical expertise, projects, and resume.

We can't guarantee a particular ranking, but we can systematically improve your chances of owning your name in Google search results.
