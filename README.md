# Astro + Tailwind v4 + Stripe E-commerce Template ⚡

A high-performance, SEO-optimized template designed for speed and flexibility. Perfect for building modern e-commerce sites, SaaS landing pages, or high-conversion marketing websites.

## Features
- **Astro 6**: Blazing fast, zero-JS by default frontend framework.
- **Tailwind CSS v4**: Utility-first CSS using the new, ultra-fast Vite plugin.
- **Stripe Integration**: Built-in backend endpoint (`/api/checkout.ts`) for processing payments.
- **Advanced SEO**: OpenGraph, Twitter Cards, Canonical URLs, and auto-generated Sitemaps.
- **AI / LLM Discoverability**: Built-in Schema.org JSON-LD component for Generative Engine Optimization (GEO).

## Getting Started

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Environment Variables
Create a \`.env\` file in the root directory and add your Stripe Secret Key:
\`\`\`env
STRIPE_SECRET_KEY=sk_test_your_key_here
\`\`\`

### 3. Run Development Server
\`\`\`bash
npm run dev
\`\`\`
The site will be available at \`http://localhost:4321\`.

## Documentation
- Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the technical stack and data flow.
- Read [SEO_GUIDELINES.md](./SEO_GUIDELINES.md) to understand how to optimize content for traditional search engines and AI/LLMs.

## Deployment
Update the \`site\` property in \`astro.config.mjs\` to your actual domain name before deploying to ensure Sitemaps and Canonical URLs generate correctly.

Build the project for production:
\`\`\`bash
npm run build
\`\`\`
