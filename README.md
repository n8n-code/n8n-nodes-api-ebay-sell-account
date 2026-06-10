# @n8n-dev/n8n-nodes-api-ebay-sell-account

![api-ebay-sell-account Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-api-ebay-sell-account.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-api-ebay-sell-account)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing api-ebay-sell-account API integrations by hand.**

Every time you connect n8n to api-ebay-sell-account, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to api-ebay-sell-account took 5 minutes, not half a day?**

This node gives you **13+ resources** out of the box: **Advertising Eligibility**, **Custom Policy**, **Fulfillment Policy**, **Kyc**, **Payment Policy**, and 8 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-api-ebay-sell-account
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-api-ebay-sell-account`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **api-ebay-sell-account API** → paste your API key
3. Drag the **api-ebay-sell-account** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Advertising Eligibility</b> (1 operations)</summary>

- Get Advertising Eligibility

</details>

<details>
<summary><b>Custom Policy</b> (4 operations)</summary>

- Get Custom Policies
- Post Create Custom Policy
- Get Custom Policy
- Put Update Custom Policy

</details>

<details>
<summary><b>Fulfillment Policy</b> (6 operations)</summary>

- Get Fulfillment Policies
- Post Create Fulfillment Policy
- Get Fulfillment Policy By Name
- Delete Fulfillment Policy
- Get Fulfillment Policy
- Put Update Fulfillment Policy

</details>

<details>
<summary><b>Kyc</b> (1 operations)</summary>

- Get KYC

</details>

<details>
<summary><b>Payment Policy</b> (6 operations)</summary>

- Get Payment Policies
- Post Create Payment Policy
- Get Payment Policy By Name
- Delete Payment Policy
- Get Payment Policy
- Put Update Payment Policy

</details>

<details>
<summary><b>Payments Program</b> (1 operations)</summary>

- Get Payments Program

</details>

<details>
<summary><b>Onboarding</b> (1 operations)</summary>

- Get Payments Program Onboarding

</details>

<details>
<summary><b>Privilege</b> (1 operations)</summary>

- Get Privileges

</details>

<details>
<summary><b>Program</b> (3 operations)</summary>

- Get Opted In Programs
- Post Opt In To Program
- Post Opt Out Of Program

</details>

<details>
<summary><b>Rate Table</b> (1 operations)</summary>

- Get Rate Tables

</details>

<details>
<summary><b>Return Policy</b> (6 operations)</summary>

- Get Return Policies
- Post Create Return Policy
- Get Return Policy By Name
- Delete Return Policy
- Get Return Policy
- Put Update Return Policy

</details>

<details>
<summary><b>Sales Tax</b> (4 operations)</summary>

- Get Sales Taxes
- Delete Sales Tax
- Get Sales Tax
- Put Create Or Replace Sales Tax

</details>

<details>
<summary><b>Subscription</b> (1 operations)</summary>

- Get Subscription

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from api-ebay-sell-account docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official api-ebay-sell-account OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **api-ebay-sell-account** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the api-ebay-sell-account API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
