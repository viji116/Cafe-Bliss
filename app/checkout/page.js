"use client";

import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function CheckoutPage() {
  const handleCheckout = async () => {
    const stripe = await stripePromise;

    const res = await fetch("/api/checkout-session", { method: "POST" });
    const session = await res.json();

    const { error } = await stripe.redirectToCheckout({
      sessionId: session.id,
    });

    if (error) console.error(error);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Cafe Bliss Checkout</h1>
      <button
        onClick={handleCheckout}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Pay $5.00
      </button>
    </div>
  );
}
