# driftwatch-testbed

A deliberately outdated Node service used to exercise
[Driftwatch](https://github.com/nooraqib/driftwatch) end to end.

It calls the **Stripe Charges API**, which the mock changelog marks as removed
in `2026-08-08`:

> **Breaking:** Removed support for `stripe.charges.create()`. Use
> `stripe.paymentIntents.create()` instead.

Nothing here is meant to run — there are no real credentials and no install
step. The files exist so Driftwatch has something realistic to scan, match,
patch, and open a draft PR against.

## What's in here, and why

| File | Contains | Driftwatch should |
|---|---|---|
| `server/payments.js` | two `stripe.charges.create()` calls | patch both |
| `server/checkout.js` | one `stripe.charges.create()`, one `charges.retrieve()` | patch the `create`, flag the `retrieve` |
| `lib/customers.js` | `stripe.customers.*` only | **leave untouched** |

`lib/customers.js` is the control. A run that rewrites it is a false positive,
and that's as much a failure as missing a real call site.

## Expected result

A draft pull request on a `driftwatch/*` branch that migrates the Charges
calls to Payment Intents, touching `server/` only.
