import { stripe } from "../config/stripe.js";
import Payment from "../models/Payment.js";

export const createCheckout = async (req, res) => {
  const { amount, userId } = req.body;
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        { price_data: { currency: "usd", product_data: { name: "IPTV Service" }, unit_amount: amount * 100 }, quantity: 1 },
      ],
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    });

    await Payment.create({ userId, amount, status: "pending", stripeSessionId: session.id });

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
