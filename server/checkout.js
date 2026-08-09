const Stripe = require("stripe");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Charges a cart total once the customer confirms at the checkout step.
async function completeCheckout(cart, customerId) {
  const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const paymentIntent = await stripe.paymentIntents.create({
    amount: total,
    currency: cart.currency || "usd",
    customer: customerId,
  });

  return { chargeId: paymentIntent.id, total };
}

async function retrieveCharge(chargeId) {
  return stripe.charges.retrieve(chargeId);
}

module.exports = { completeCheckout, retrieveCharge };
