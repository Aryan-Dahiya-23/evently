# Evently

Evently lets organizers publish events and check attendee orders. Visitors can search by title, filter by category and open an event page. Signed-in users can book tickets through Stripe Checkout and find their orders under `/profile`.

## Run locally

Use Node.js and npm, a MongoDB development database, Clerk, UploadThing and Stripe test credentials. The app uses Next.js 14 with the App Router and Mongoose.

1. Run `npm ci` from the project root.
2. Create `.env.local` using [Configure Evently integrations](docs/integrations.md). Set up the Clerk webhook before registering your first test account.
3. Run `npm run dev` and open [localhost:3000](http://localhost:3000).
4. Sign in, open `/events/create`, upload an image and publish a future event. Search for it from the home page.

## Where to make changes

| Area | Source |
| --- | --- |
| Event browsing, editing and profile | [App pages](app/(root)) |
| Search, categories and orders | [Server actions](lib/actions) |
| Database connection and models | [Database](lib/database) |
| Public pages and authentication boundaries | [Clerk middleware](middleware.ts) |
| User synchronization and ticket fulfillment | [Webhook handlers](app/api/webhook) |

Use `npm run lint` for linting and `npm run build` to compile the app. Run `npm start` to serve a completed build.
