# SEO & Discoverability Guidelines

## Introduction

In the modern search landscape, traditional SEO isn't enough. We must optimize for both Search Engines (Google) and Large Language Models (LLMs / AI Search like ChatGPT, Google AI Overviews, Perplexity).

This template is built with "AI SEO" and "LLM Discoverability" in mind.

## 1. Traditional SEO (The Foundation)

- **Performance (Core Web Vitals):** Astro’s zero-JS approach natively scores very high in Lighthouse, satisfying speed requirements.
- **Dynamic Metadata:** The `<SEO />` component injects correct `title`, `description`, `canonical` URLs, OpenGraph (for social preview), and Twitter Cards into every page dynamically.
- **Accessibility & Semantics:** Proper use of semantic HTML tags (`<main>`, `<article>`, `<section>`, `<header>`, `<footer>`) is mandatory to help crawlers understand page structure.

## 2. AI SEO & LLM Discoverability (The Frontier)

LLMs do not consume pages visually; they consume them semantically. They look for "entity extractability" and clear structure.

### Entity Extractability & JSON-LD
- **Structured Data:** Use JSON-LD (Schema.org) extensively. Our `<SEO />` component accepts structured data props.
  - E-commerce: Always provide `Product` schema containing price, availability, brand, and reviews.
  - Organizations: Provide `Organization` schema with clear social links and descriptions.
- **Why?** LLMs use structured data as highly reliable training and retrieval data. If your entities are clear, they are more likely to be cited in AI responses.

### Semantic Clarity & Content Structuring
- **Structure Like a Researcher:** Present information with clear headings (`<h1>`, `<h2>`), bulleted lists, and concise summaries at the top of sections (Abstract first, then detail).
- **Factual Accuracy:** AI systems cross-reference facts. Ensure content is accurate and highly descriptive. Use definitive language.

### Social Previews (OpenGraph)
- Ensure every page (especially products and blog posts) has high-quality `og:image`, `og:title`, and `og:description` tags.
- Social signals and rich previews act as part of the retrieval infrastructure for modern search tools.

## Best Practices Checklist

1. [ ] Did I pass `title` and `description` to the `SEO` component?
2. [ ] Does the page have appropriate structured data (JSON-LD)?
3. [ ] Are images correctly sized, using modern formats (`webp`), and accompanied by descriptive `alt` text?
4. [ ] Is the content structured with clear semantic HTML hierarchy?
5. [ ] Did I verify the OpenGraph and Twitter card outputs?
