# Best Practices

These guidelines ensure maintainability, performance, and optimal use of the chosen tech stack.

## General Coding Guidelines

*   **Component-Driven Development:** Build reusable UI components. Keep components small, focused, and pure where possible.
*   **TypeScript:** Use TypeScript strictly to catch errors early and improve developer experience through better tooling and autocomplete.
*   **Astro Islands:** Use client directives (`client:load`, `client:idle`, `client:visible`) judiciously. Only hydrate components that require interactivity. If a component is static, let Astro render it as plain HTML.

## Performance Optimization

*   **Zero-JS Default:** Always aim for zero client-side JavaScript. Only add it when a specific interactive feature demands it.
*   **Image Optimization:** Use Astro's built-in `<Image />` component or the `astro:assets` module to automatically optimize, resize, and format images (e.g., to WebP or AVIF).
*   **Lazy Loading:**
    *   Images are lazy-loaded by default with Astro.
    *   Use `client:visible` for heavy interactive components so they only load when they enter the viewport.
*   **Font Loading:** Preload critical fonts and use `font-display: swap` to avoid invisible text during load.

## Stripe Integration

When adding payments, maintain the performance focus:
1.  **Server-Side Logic:** Handle sensitive operations (like creating checkout sessions or payment intents) on the server (e.g., in Astro API endpoints). Never expose your Stripe Secret Key to the client.
2.  **Lazy Load Stripe.js:** Do not load the Stripe.js script on every page. Only load it on the actual checkout page or when the user initiates a checkout flow.
3.  **Use Stripe Checkout:** For simplicity and security, prefer redirecting to Stripe Checkout over building custom payment forms, unless highly specific UI customization is required.
