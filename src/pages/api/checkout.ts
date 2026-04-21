import Stripe from 'stripe';
import type { APIRoute } from 'astro';

// Initialize Stripe with a dummy key for template purposes.
// In production, use import.meta.env.STRIPE_SECRET_KEY
const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY || 'sk_test_dummy');

// Dummy product database
const products = {
  'prod_1': {
    name: 'Astro Starter Template',
    price: 4900, // $49.00
  },
  'prod_2': {
    name: 'Premium E-commerce Kit',
    price: 14900, // $149.00
  }
};

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const { productId } = await request.json();

    const product = products[productId as keyof typeof products];

    if (!product) {
      return new Response(JSON.stringify({ error: 'Product not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Create Stripe Checkout session
    // Note: This will fail in dev without a real STRIPE_SECRET_KEY
    // Wrapping in try/catch to simulate for template
    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
              {
                price_data: {
                  currency: 'usd',
                  product_data: {
                    name: product.name,
                  },
                  unit_amount: product.price,
                },
                quantity: 1,
              },
            ],
            mode: 'payment',
            success_url: `${url.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${url.origin}/cancel`,
          });

          return new Response(JSON.stringify({ url: session.url }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
    } catch(stripeError) {
        // Fallback for template demonstration if Stripe key is invalid
        console.warn("Stripe Checkout failed. Are you using a valid STRIPE_SECRET_KEY?", stripeError);
        return new Response(JSON.stringify({
            url: `${url.origin}/success?demo=true`,
            message: "Demo mode: Redirecting directly to success page."
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
    }

  } catch (error) {
    console.error('Checkout error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
