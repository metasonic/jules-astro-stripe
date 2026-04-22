# Architecture Overview

This project is built using a modern, performance-obsessed stack designed for fast loading speeds, extreme flexibility, and seamless e-commerce integration.

## Core Technologies

*   **Astro:** The core framework. Chosen for its zero-JS default architecture (Islands Architecture), which delivers unparalleled loading speeds. It allows us to build fast, SEO-optimized sites while keeping the flexibility to opt-in to interactive components (React, Vue, Svelte, etc.) only when necessary.
*   **Tailwind CSS v4:** Used for rapid, utility-first styling. Tailwind integrates perfectly with Astro, ensuring minimal CSS payload by only shipping the styles actually used in the project. Version 4 provides enhanced performance and simplified configuration.
*   **Stripe:** The integrated payment solution. It provides robust APIs for handling e-commerce transactions securely. We implement Stripe in a way that preserves the fast initial load times, loading payment SDKs only when the user intends to checkout.

## Design Philosophy

The architecture prioritizes:
1.  **Simplicity:** A clean, understandable structure that is easy to extend.
2.  **Performance:** "Zero-JS by default" approach. Every byte matters.
3.  **SEO & Discoverability:** Built-in mechanisms for traditional SEO, AI SEO, GEO (Generative Engine Optimization), and LLM discoverability.
4.  **Flexibility:** The ability to add features like payments or complex interactivity without compromising the core performance metrics.
