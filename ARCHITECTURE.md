# Architecture Guide

## Tech Stack Overview

1. **Framework:** [Astro](https://astro.build/)
   - Chosen for its Island Architecture and default Zero-JS output.
   - Extremely fast loading speeds crucial for e-commerce and SEO.
   - Framework agnostic, giving high flexibility for future needs (e.g., adding React or Svelte islands if highly interactive components are needed).
2. **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
   - Utility-first CSS framework for rapid UI development.
   - Integrated directly into the build pipeline with Vite for optimized CSS delivery.
   - Highly flexible and customizable via standard CSS variables.
3. **Payments:** [Stripe](https://stripe.com/)
   - Robust, secure, and developer-friendly payment processing.
   - Allows seamless integration of e-commerce capabilities via API.
   - Scalable to handle diverse products, subscriptions, and checkout flows.

## Design Philosophy

- **Simplicity & Speed:** Minimal JS footprint, server-rendered HTML by default.
- **Discoverability First:** Semantic markup and robust metadata to leverage AI SEO and LLM discoverability.
- **Flexibility:** Built as a component-driven template ready to adapt to various use cases, primarily e-commerce and marketing sites.

## Core Structure

- `src/layouts/`: Base layouts enforcing semantic structure and standardizing `<head>` content.
- `src/components/`: Reusable UI building blocks (e.g., `ProductCard.astro`) and core logic wrappers (e.g., `SEO.astro`).
- `src/pages/`: File-based routing for pages and API endpoints (e.g., checkout APIs).
- `src/styles/`: Global stylesheets, specifically Tailwind imports.
