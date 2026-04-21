import type { APIRoute } from 'astro';
import Stripe from 'stripe';

// Initialize Stripe with your secret key from environment variables
// Ensure STRIPE_SECRET_KEY is set in your .env file
const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  // @ts-expect-error - using latest dynamic API version
  apiVersion: '2024-04-10', // Use the latest API version or your preferred one
});

export const POST: APIRoute = async ({ request, redirect }) => {
  try {
    const data = await request.formData();
    // Assuming you have a form sending 'priceId'
    const priceId = data.get('priceId');

    if (!priceId || typeof priceId !== 'string') {
      return new Response(JSON.stringify({ error: 'Price ID is required' }), { status: 400 });
    }

    // Create a Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'payment',
      // Update these URLs to match your domain in production
      success_url: `http://localhost:4321/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:4321/cancel`,
    });

    if (session.url) {
      return redirect(session.url, 303);
    }

    return new Response(JSON.stringify({ error: 'Failed to create session URL' }), { status: 500 });
  } catch (error: any) {
    console.error('Stripe Checkout Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};
