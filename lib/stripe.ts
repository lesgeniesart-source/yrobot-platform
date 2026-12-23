
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("La variable STRIPE_SECRET_KEY est manquante.");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
