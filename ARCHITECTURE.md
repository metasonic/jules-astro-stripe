# Architecture & Stack Decisions

This template uses a highly optimized stack designed for maximum performance, excellent SEO/Discoverability, and seamless payment capabilities.

## Stack Overview

- **Astro**: Core web framework. We use Astro to achieve Zero-JS by default. It provides incredibly fast load times and ships no JavaScript to the client unless explicitly defined (using `client:load` or similar directives).
- **Tailwind CSS v4**: Utility-first CSS framework. We use the latest v4 configured via the official `@tailwindcss/vite` plugin for extremely fast builds and simplified styling.
- **Stripe**: Payment processor. Integrated as a backend solution using Astro's server-side API endpoints (`src/pages/api/checkout.ts`), keeping API keys secure on the server.
- **TypeScript**: Used for strong typing across Astro components and API endpoints to ensure code reliability and a great developer experience.

## Why this stack?

1. **Performance**: Astro renders HTML on the server (or at build time), meaning users get fully formed pages instantly. Tailwind's compiler ensures the final CSS bundle is as small as possible.
2. **SEO**: Server-rendered HTML is naturally more easily crawled by search engines. Added structured data (`JSON-LD`) ensures we provide context to AI and LLMs.
3. **Simplicity & Flexibility**: Tailwind CSS makes styling easy. Stripe provides simple but highly customizable payment infrastructure for e-commerce or SaaS needs.

## Data Flow for Payments

1. User clicks "Buy" -> Form POSTs to `/api/checkout.ts` with a Stripe Price ID.
2. Astro server uses the Stripe SDK (with `STRIPE_SECRET_KEY`) to generate a Checkout Session.
3. Server redirects the user's browser to the Stripe hosted checkout page.
4. On success, Stripe redirects the user back to the success URL configured in the session.
