# SEO & Discoverability Guidelines

To ensure the websites built with this template rank highly and are easily understood by search engines and AI models, follow these guidelines.

## Traditional SEO

1.  **Meta Tags:** Every page must have unique `<title>` and `<meta name="description">` tags.
2.  **Semantic HTML:** Use proper HTML5 semantic tags (`<header>`, `<main>`, `<article>`, `<section>`, `<footer>`) to structure content.
3.  **Heading Hierarchy:** Maintain a logical heading structure (`<h1>` through `<h6>`). Never skip heading levels.
4.  **Performance:** Maintain passing Core Web Vitals scores. Astro's default zero-JS architecture significantly helps with this.

## Social Previews (Open Graph & Twitter Cards)

Ensure content looks great when shared on social media.
*   Include standard Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`).
*   Include Twitter Card tags (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`).

## AI SEO, GEO, & LLM Discoverability

To optimize for AI-driven search engines (like Perplexity, SearchGPT) and general LLM consumption:

1.  **Structured Data (JSON-LD):**
    *   This is crucial for LLMs to understand the context and relationships of your data.
    *   Inject relevant JSON-LD schemas (e.g., `Article`, `Product`, `Organization`, `WebSite`) into the `<head>` of your pages.
    *   Example for a product:
        ```html
        <script type="application/ld+json">
        {
          "@context": "https://schema.org/",
          "@type": "Product",
          "name": "Super Fast Template",
          "description": "An Astro and Tailwind CSS template for extreme performance.",
          "offers": {
            "@type": "Offer",
            "priceCurrency": "USD",
            "price": "0.00"
          }
        }
        </script>
        ```
2.  **Clear, Authoritative Content:** AI engines favor well-structured, authoritative, and factually dense content. Avoid fluff.
3.  **Direct Answers:** Structure content to directly answer common questions your target audience might ask. Use FAQs with `FAQPage` schema.
4.  **Semantic Keyword Usage:** Instead of keyword stuffing, focus on topical clusters and semantically related terms.
