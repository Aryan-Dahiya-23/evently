# Evently

Publish an event, sell tickets through Stripe and look up attendee orders. Visitors can search by title or category and find their bookings in one place.

**[Live demo](https://evently-aryan.vercel.app)** · [Local setup](#run-locally) · [Integration guide](docs/integrations.md) · [Order handling](lib/actions/order.actions.tsx)

## From event page to ticket

An organizer uploads a cover image with UploadThing, adds a date and price, and publishes the event. A signed-in visitor can then book a ticket. The browser and the payment service take separate paths after checkout.

```mermaid
flowchart LR
  A[Event page] --> B[Stripe Checkout]
  B -->|Browser returns| C[Buyer profile]
  B -->|Signed event| D[Next.js webhook]
  D -->|Create order| E[(MongoDB)]
  E --> C
  E --> F[Organizer orders]
```

**Why an order can appear after the buyer returns.** The [checkout action](lib/actions/order.actions.tsx) puts the buyer and event IDs in the Stripe session. The [webhook](app/api/webhook/stripe/route.ts) verifies the signature and records the order on `checkout.session.completed`. If the redirect arrives first, the profile can briefly show the previous order list.

## Try a booking locally

Use two test accounts. Publish a future event with one account and book it with the other using Stripe test mode. Check that the buyer sees the ticket under `/profile` and the organizer sees the same order in [the orders view](app/%28root%29/orders). The [booking walkthrough](docs/integrations.md#check-a-test-booking) includes the Stripe CLI command and webhook checks.

## Run locally

Use Node.js and npm, a MongoDB development database, Clerk, UploadThing and Stripe test credentials. The app uses Next.js 14 with the App Router and Mongoose.

1. Run `npm ci` from the project root.
2. Create `.env.local` using [Configure Evently integrations](docs/integrations.md). Set up the Clerk webhook before registering your first test account.
3. Run `npm run dev` and open [localhost:3000](http://localhost:3000).
4. Sign in, open `/events/create`, upload an image and publish a future event. Search for it from the home page.

## Code guide

| Area | Source |
| --- | --- |
| Event browsing, editing and profile | [App pages](app/%28root%29) |
| Search, categories and orders | [Server actions](lib/actions) |
| Database connection and models | [Database](lib/database) |
| Public pages and authentication boundaries | [Clerk middleware](middleware.ts) |
| User synchronization and ticket fulfillment | [Webhook handlers](app/api/webhook) |

The [upload route](app/api/uploadthing/core.ts) uses a placeholder identity. Replace it with a session check before enabling public uploads.

Use `npm run lint` for linting and `npm run build` to compile the app. Run `npm start` to serve a completed build.
