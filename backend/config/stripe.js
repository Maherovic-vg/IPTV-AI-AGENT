import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config(); // <--- MUST be here

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing STRIPE_SECRET_KEY in .env");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
