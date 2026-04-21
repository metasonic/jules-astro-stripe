# SEO, AI SEO, and LLM Discoverability Guidelines

To ensure websites built with this template rank highly in traditional search engines and are easily understood by AI/LLMs (Generative Engine Optimization - GEO), follow these guidelines.

## 1. Traditional SEO
- **Meta Tags**: Always use the provided `<SEO />` component (`src/components/SEO.astro`). It automatically configures title, description, canonical URL, OpenGraph, and Twitter Cards.
- **Sitemap**: The `@astrojs/sitemap` integration is configured in `astro.config.mjs` and automatically generates a `sitemap-index.xml` upon build. Ensure `site` is correctly configured in your `astro.config.mjs`.
- **Semantic HTML**: Astro makes it easy to write pure, semantic HTML. Use correct heading hierarchy (`h1`, `h2`, etc.), `<article>`, and `<nav>` tags.

## 2. AI SEO & Generative Engine Optimization (GEO)
AI bots (like ChatGPT, Perplexity, Claude) rely on well-structured context to understand your site.
- **Structured Data (JSON-LD)**: Use the `<JSONLD />` component (`src/components/JSONLD.astro`). Define Schema.org types (e.g., `WebSite`, `Product`, `Organization`) to explicitly tell LLMs what a page is about.
- **Clear Copywriting**: Write content in a clear, authoritative, and structured manner. Use bullet points and clear headings. AI models summarize clear structures much better than dense paragraphs.
- **Entity Mentions**: Explicitly mention your brand, the product name, and key features to ensure they are picked up during LLM web crawling.

## 3. Social Previews
- The `<SEO />` component handles OpenGraph and Twitter tags. Always pass an `image` prop to `<SEO />` for pages that will be shared on social media to ensure rich link previews.
