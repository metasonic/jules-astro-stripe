# Architecture Overview

This project uses a highly performant stack focused on speed, SEO, and developer experience.

## Tech Stack
*   **Framework:** Astro
*   **Styling:** Tailwind CSS (v4)
*   **Payments:** Stripe

## Design Philosophy: "Zero-JS by Default"
Astro's core philosophy is to ship zero JavaScript to the client by default. This leads to incredibly fast initial load times, especially important for e-commerce and marketing sites.

### Island Architecture
When interactivity is required (e.g., a shopping cart, an interactive product viewer), Astro uses "Islands." Islands allow you to add isolated, interactive components (using frameworks like SolidJS, React, or Preact) into an otherwise static page. These components only load their JavaScript when they are needed or visible, preserving the fast initial load.

## Performance Best Practices
*   **Pre-rendering (SSG):** Whenever possible, pages should be pre-rendered at build time.
*   **Image Optimization:** Use Astro's built-in `<Image />` component for automatic optimization, resizing, and modern formats (like WebP/AVIF).
*   **Defer non-critical scripts:** Any scripts not immediately needed for the page functionality should be deferred or loaded asynchronously.
*   **Edge Delivery:** Deploy the built static assets to an Edge CDN for the lowest possible latency.
