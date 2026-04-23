# E-commerce & Payments Guidelines

This template is designed to seamlessly integrate payments while maintaining maximum performance.

## Stripe Integration
We use Stripe as the primary payment processor due to its developer-friendly API and robust feature set.

### 1. Stripe Checkout (Recommended for Simplicity and Performance)
For the simplest integration and the lowest impact on site performance, use Stripe Checkout.
*   **How it works:** Users click a "Buy Now" button, which redirects them to a Stripe-hosted checkout page. After payment, they are redirected back to the site.
*   **Performance Benefit:** The heavy JavaScript required for handling payments and PCI compliance is loaded on Stripe's domain, not yours. Your product pages remain lightning fast.

### 2. Stripe Elements (For Custom Checkout Flows)
If a custom, on-site checkout experience is required, use Stripe Elements.
*   **Implementation:** Use Stripe's official SDKs within an Astro Island.
*   **Performance Considerations:**
    *   **Defer Loading:** Only load the Stripe.js script when the user actually reaches the checkout phase or interacts with the cart. Do not load it on the initial page load of product pages unless absolutely necessary.
    *   **Isolate Interactivity:** Wrap the checkout form in a framework component (e.g., SolidJS or Preact) and load it using an Astro directive like `client:idle` or `client:visible`.

## Hybrid Rendering (SSR + SSG)
E-commerce sites often benefit from a hybrid approach.
*   **Static (SSG):** Pre-render product listing pages, category pages, and marketing content. This ensures fast SEO-friendly delivery.
*   **Server-Rendered (SSR):** Use Server-Side Rendering or API routes (Astro Endpoints) for dynamic actions like managing a shopping cart, verifying stock, or generating Stripe Checkout sessions securely.

## Shopping Cart State
If managing a persistent shopping cart, use client-side storage (like `localStorage` or a lightweight state management library like `nanostores`) to keep track of items without requiring heavy server interaction until checkout.
