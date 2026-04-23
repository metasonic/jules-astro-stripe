# SEO & Discoverability Guidelines

This template prioritizes both traditional Search Engine Optimization (SEO) and modern Generative Engine Optimization (GEO) / LLM Discoverability.

## Traditional SEO
*   **Semantic HTML:** Use proper HTML5 elements (`<header>`, `<main>`, `<article>`, `<footer>`).
*   **Meta Tags:** Every page must include appropriate `<title>` and `<meta name="description">` tags.
*   **Sitemap & `robots.txt`:** Use `@astrojs/sitemap` to generate dynamic sitemaps. Ensure `robots.txt` is configured to allow crawling.
*   **Performance:** Fast load times (driven by Astro's architecture) are a direct ranking factor.

## AI SEO / Generative Engine Optimization (GEO)
Generative AI models and smart search engines rely on highly structured data and clear, authoritative content.

### Structured Data (JSON-LD)
Providing explicit context to search engines and LLMs is crucial. Every significant entity on the site must have corresponding JSON-LD structured data.

*   **Products:** Use the `Product` schema. Include properties like `name`, `image`, `description`, `sku`, `brand`, and most importantly, `offers` (with price and availability).
*   **Articles/Blog Posts:** Use the `Article` or `BlogPosting` schema. Include `headline`, `image`, `author`, `publisher`, `datePublished`, and `dateModified`.
*   **Organization:** The homepage should include an `Organization` or `WebSite` schema defining the company, logo, and social links.

**Example Implementation in Astro:**
```astro
<script type="application/ld+json" set:html={JSON.stringify({
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": product.name,
  "description": product.description,
  // ... other properties
})} />
```

### Content Optimization for LLMs
*   **Direct Answers:** Structure content to directly answer common questions. Use clear headings (H2, H3).
*   **Factuality & Authority:** Ensure data is accurate and up-to-date. Link to credible sources where appropriate.
*   **Clarity:** Write in a clear, concise manner. Avoid ambiguous language.

## Social Previews (Open Graph & Twitter Cards)
Ensure content looks great when shared on social media.

*   Include `<meta property="og:title" ... />`, `<meta property="og:description" ... />`, and `<meta property="og:image" ... />`.
*   Include `<meta name="twitter:card" content="summary_large_image" />` and related tags.
*   **Social Images:** Automatically generate or provide high-quality (e.g., 1200x630) social sharing images for every page.
