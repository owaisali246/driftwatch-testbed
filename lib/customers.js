const Stripe = require("stripe");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Control surface: uses Stripe, but none of the APIs the 2026-08-08
// changelog entry touches. Driftwatch should leave this file alone.
async function createCustomer(email, name) {
  return stripe.customers.create({ email, name });
}

async function listCustomers(limit = 10) {
  return stripe.customers.list({ limit });
}

module.exports = { createCustomer, listCustomers };
