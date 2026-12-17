# Configure Evently integrations

Create `.env.local` in the repository root. Fill the blank values with development credentials and restart Next.js after edits.

```dotenv
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
MONGODB_URI=mongodb://127.0.0.1:27017/evently
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
WEBHOOK_SECRET=
UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

## Create the local user record

Require a username, first name, last name and email in Clerk to satisfy the [user schema](../lib/database/models/user.model.ts). Add a custom session claim `{"userId":"{{user.public_metadata.userId}}"}` in Clerk. The creation webhook writes the MongoDB ID to public metadata and the event form reads it from `sessionClaims.userId`. Refresh the session after the webhook completes.

Point a Clerk development webhook at a public HTTPS tunnel forwarding to `/api/webhook/clerk` on port 3000. Subscribe to `user.created`, `user.updated` and `user.deleted`. Put that endpoint’s signing secret in `WEBHOOK_SECRET`. The [Clerk handler](../app/api/webhook/clerk/route.ts) verifies the request with Svix and updates MongoDB.

If sign-in works but creating an event fails, check delivery of the creation event and the corresponding database record. Replay a missed creation event after fixing the endpoint.

## Upload an event cover

Use credentials for the UploadThing v6 integration. The [imageUploader route](../app/api/uploadthing/core.ts) accepts images up to 4 MB. Its middleware uses a placeholder identity. Replace that stub with a real session check before exposing uploads publicly.

## Check a test booking

1. Forward Stripe test events to the local handler with the Stripe CLI.

   ```sh
   stripe listen --events checkout.session.completed --forward-to localhost:3000/api/webhook/stripe
   ```

2. Copy the listener’s signing secret into `STRIPE_WEBHOOK_SECRET`, restart Next.js and leave the listener running.
3. Use a second account to book the published event in test mode. The [checkout action](../lib/actions/order.actions.tsx) sets the return URL and attaches booking metadata.
4. Confirm the [Stripe handler](../app/api/webhook/stripe/route.ts) receives `checkout.session.completed` and the order appears in the buyer’s profile. Returning to `/profile` can happen before the webhook arrives.

If an order is missing, compare the signing secret with the active listener and inspect its response status. A generic test event may lack the IDs supplied by Evently’s checkout flow.
