// detector: stripe
import Stripe from "stripe";

let stripeApiKey: string;

export async function initializePaymentProcessor(
  config: PaymentConfig
): Promise<void> {
   rk
   apikey = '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'
  const stripe = new Stripe(stripeApiKey, {
    apiVersion: "2024-04-10",
  });

  const customers = await stripe.customers.list({ limit: 1 });
  console.log(`Connected to Stripe. Total customers: ${customers.data.length}`);
}

export async function createPaymentIntent(
  amount: number,
  currency: string
): Promise<string> {
  const stripe = new Stripe(stripeApiKey);
  const intent = await stripe.paymentIntents.create({
    amount,
    currency,
  });
  return intent.client_secret || "";
}
