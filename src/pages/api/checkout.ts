import type { APIRoute } from 'astro';
import Stripe from 'stripe';

export const POST: APIRoute = async ({ request, redirect }) => {
  const formData = await request.formData();
  const productId = formData.get('productId');

  if (!productId) {
    return new Response('Missing productId', { status: 400 });
  }

  // Fallback to a dummy key if env var isn't present during build/preview
  const stripeKey = import.meta.env.STRIPE_SECRET_KEY || 'sk_test_123';
  const stripe = new Stripe(stripeKey, { apiVersion: '2026-03-25.dahlia' });

  try {
    // In a real application, you would create a Stripe Checkout Session here
    /*
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: 'price_id_from_stripe', // You would map productId to a Stripe Price ID
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${request.url.origin}/success`,
      cancel_url: `${request.url.origin}/products`,
    });

    return redirect(session.url, 303);
    */

    // Mock redirect for template demonstration
    console.log(`Mock checkout initiated for product: ${productId}`);
    console.log(`Stripe client ready (apiVersion: ${stripe.getApiField('version')})`);
    return redirect('/success', 303);

  } catch (error) {
    console.error('Error creating checkout session', error);
    return new Response('Error creating checkout session', { status: 500 });
  }
};
