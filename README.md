This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Authentication

Authentication uses **Clerk `@clerk/nextjs` 7.12.3** (with **`@clerk/themes` 2.4.57** for dark/light appearance), on **Next.js 16.5.0**, **React 19.3.1**, and a separate **NestJS 12** backend. The backend independently verifies Clerk session tokens and enforces roles; frontend route protection and `RoleGate` are UX only.

### Clerk dashboard setup

1. Create a Clerk application at [Clerk](https://dashboard.clerk.com/).
2. Copy its keys into `.env.local` (not `.env.example`, which is committed safe documentation):
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY` (server-only; never prefix with `NEXT_PUBLIC_`, expose it in a Client Component, or send it to the browser)
3. Enable the sign-in methods you want. Email verification codes, email/password, magic links, OAuth, or other methods can be selected according to your Clerk application.
4. Set `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`.
5. Choose return URLs. `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard` and `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard` are the local defaults. A requested `/dashboard` return URL takes precedence when Clerk receives `redirect_url`.
6. Configure the backend `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`, `CLERK_WEBHOOK_SIGNING_SECRET`, `ADMIN_EMAILS`, and `FRONTEND_URL`. Backend `CLERK_SECRET_KEY` and `CLERK_PUBLISHABLE_KEY` come from the same Clerk application; `FRONTEND_URL` must match this frontend origin.
7. Optionally create a Clerk webhook at `<backend-public-url>/webhooks/clerk`, subscribe to `user.created`, `user.updated`, and `user.deleted`, and copy its signing secret. Expose localhost with a tunnel for local testing. Webhooks are a backend synchronization mechanism; lazy provisioning means local development also works without a public webhook URL.

Other `.env.local` entries are `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL`, `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL`, and `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL`.

### Routes and components

- `proxy.ts` protects `/dashboard(.*)`. Unauthenticated users are redirected to `NEXT_PUBLIC_CLERK_SIGN_IN_URL`; a `redirect_url` query parameter returns them to the requested page afterwards.
- Public routes include `/`, `/success`, `/cancel`, `/sign-in`, `/sign-up`, `/sitemap.xml`, and `/robots.txt`. Existing public Stripe checkout/webhook/session routes remain independently public in NestJS.
- `/sign-in` and `/sign-up`, `/dashboard`, and `/dashboard`'s account card use Clerk components. Signed-out navbars show **Sign in** / **Get started**; signed-in navbars show Clerk's `UserButton` and **Dashboard**. Mobile and desktop labels come from `content/site.ts`.
- `/dashboard` uses `GET /users/me` and shows name, email, role, loading skeletons, and a friendly recoverable error. Role values are `BUYER`, `SELLER`, or `ADMIN`.
- `/dashboard/seller` lets a BUYER create a seller profile, then shows Stripe onboarding status and capability checks for SELLERs and ADMINs. Stripe-hosted onboarding return/refresh routes sync status, poll briefly, or request a replacement one-time link.
- `components/shared/role-gate.tsx` renders children only when backend-reported role matches `allow`. It never grants backend authority.

### Roles

Our backend database is the source of truth. `ADMIN_EMAILS` contains comma-separated verified emails that receive `ADMIN` on first provisioning. Existing users are not retroactively promoted; webhook sync never changes roles. An `ADMIN` can call `PATCH /users/:id/role` with `{ "role": "SELLER" }`, `{ "role": "ADMIN" }`, or `{ "role": "BUYER" }`, but cannot remove their own admin role.

During development, promote a user through Prisma Studio (`cd backend && npm run db:studio`) or with SQL:

```sql
UPDATE users SET role = 'SELLER' WHERE email = 'you@example.com';
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

Alternatively, sign in as an existing admin and call `PATCH /users/:id/role`. Requests sent without `Authorization: Bearer <Clerk session token>` receive `401`; signed-in users with insufficient roles receive `403`.

### Authenticated API calls

`lib/api-client.ts` accepts `token`, attaches `Authorization: Bearer <token>`, preserves guest checkout when no token is provided, returns friendly `ApiError`s, and accepts JSON only when a response exists. `hooks/use-api.ts` obtains Clerk tokens with `useAuth().getToken()`. `services/users.service.ts` exposes `getMe()`, and `hooks/use-me.ts` uses TanStack Query with `meQueryKeys`, `enabled` only while signed in, `staleTime`, 401 query clearing plus one friendly toast, and no 401 retry loop.

### Seller onboarding

Seller workflows use `services/sellers.service.ts` and TanStack Query hooks in `hooks/use-seller.ts`. Buyers see **Sell on LaunchKit**; SELLERs see **Seller dashboard**; ADMINs see both the regular dashboard and seller dashboard. The seller profile and capability status come from the backend database after Stripe has been queried. Stripe collects identity and bank details on its hosted onboarding page. `RoleGate` is for display only; the backend verifies Clerk tokens and enforces all seller permissions.

Use Stripe test keys and the separate thin Connect webhook signing secret documented in `backend/README.md`. Before creating the connected account, the seller enters their two-letter country code so Stripe can apply the right account requirements and capabilities. Confirm the country is supported for your platform in Stripe Connect settings. Once the seller returns from hosted onboarding, the return page syncs against Stripe, retries briefly while the account is pending, and stops after a few attempts. The refresh URL requests one replacement onboarding link after the previous single-use link expires.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Product management

Seller product management lives under `/dashboard/products`, with status filters, pagination, a create-draft action, readiness checks, and upload progress/retry/cancel controls. Product file uploads use a short-lived presigned POST returned by the backend, then the browser uploads directly to the private S3-compatible bucket (local SeaweedFS or AWS S3) and asks the API to verify the object. Configure bucket CORS to allow POST from `http://localhost:3000` during local development (and your deployed `FRONTEND_URL` in production), including `content-type`. Cloudflare R2 needs a presigned-PUT adapter because its current API does not support this POST flow. Files are private; signed downloads and the public storefront are a later task. Admin review is under `/dashboard/admin/products`; admins can view a product detail dialog and approve, reject, or unpublish with a required reason for rejection/unpublishing.

Run the frontend checks with `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`. Product form conversion and currency formatting are covered by the Vitest money-helper unit tests. Product status, price, file metadata and seller capability are validated by the backend before submission; the browser readiness checklist is only a guide.
