You are a senior frontend engineer. Set up the foundation of a production-grade landing page project. Do ONLY the setup in this task. Do NOT build the landing page sections yet.

## Context

- Monorepo root: `demo-stripe/` with `backend/` (NestJS, do NOT touch it) and `frontend/` (Next.js App Router, TypeScript, Tailwind CSS, ESLint, no `src/` directory, import alias `@/*`).
- Work ONLY inside `frontend/`. Use `npm` as the package manager.
- The product is a digital product landing page (a Next.js starter kit called "LaunchKit") with Stripe Checkout payments added later. The backend will expose `POST /stripe/checkout` which accepts `{ planId }` and returns `{ url }`.
- First check the installed versions of Next.js, React and Tailwind, and follow their CURRENT conventions (for example Tailwind v4 CSS-first config vs v3). Do not assume old APIs.

## 1. Install dependencies

- shadcn/ui: initialize with `npx shadcn@latest init` (style: New York or default, base color: neutral, CSS variables: yes). Then add these components: button, card, badge, accordion, separator, sheet, navigation-menu, skeleton, sonner (toast), tooltip.
- `lucide-react` for icons.
- `@tanstack/react-query` (v5) and `@tanstack/react-query-devtools` (dev only).
- `next-themes` for dark/light mode.
- `zod` for env validation.
- `clsx`, `tailwind-merge`, `class-variance-authority` (install only if shadcn init has not already added them).
- Do not install anything else unless clearly necessary, and explain any extra package in your final summary.

## 2. Folder structure

Create exactly this structure (add `.gitkeep` to empty folders):

```
frontend/
├── app/
│   ├── (marketing)/
│   │   ├── layout.tsx          # navbar + footer wrapper
│   │   └── page.tsx            # placeholder for now
│   ├── success/page.tsx        # placeholder
│   ├── cancel/page.tsx         # placeholder
│   ├── layout.tsx              # root layout: fonts, metadata, providers
│   ├── globals.css
│   ├── not-found.tsx
│   └── error.tsx
├── components/
│   ├── ui/                     # shadcn components only, never hand-edit logic here
│   ├── layout/                 # navbar, footer, mobile-nav, theme-toggle
│   ├── sections/               # landing sections (built in the next task)
│   └── shared/                 # reusable building blocks (section-wrapper, container, logo, typography)
├── content/                    # ALL static copy and data lives here
│   ├── site.ts                 # brand name, nav links, footer links, SEO metadata
│   ├── hero.ts
│   ├── features.ts
│   ├── pricing.ts
│   ├── testimonials.ts
│   ├── faq.ts
│   └── index.ts
├── services/
│   └── checkout.service.ts     # API calls (pure functions, no React)
├── hooks/
│   └── use-checkout.ts         # TanStack mutation wrapper
├── providers/
│   ├── index.tsx               # composes all providers
│   ├── query-provider.tsx
│   └── theme-provider.tsx
├── lib/
│   ├── utils.ts                # cn() helper
│   ├── env.ts                  # zod-validated env
│   ├── api-client.ts           # small typed fetch wrapper with error handling
│   └── query-client.ts         # QueryClient factory with sane defaults
├── types/
│   └── index.ts                # shared types (Plan, Feature, Faq, Testimonial, CheckoutResponse...)
└── config/
    └── routes.ts               # route constants
```

## 3. Implementation requirements

- `lib/env.ts`: validate `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SITE_URL` with zod. Fail with a clear message if missing. Create `.env.example` with both variables and make sure `.env*` stays git-ignored (but `.env.example` is committed). Create `.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:3001` and `NEXT_PUBLIC_SITE_URL=http://localhost:3000`.
- `lib/api-client.ts`: generic `apiClient<T>(path, options)` using fetch, JSON handling, a custom `ApiError` class with status and message, and a base URL from `env.ts`.
- `lib/query-client.ts`: factory function returning a QueryClient (staleTime 60s, retry 1, refetchOnWindowFocus false; mutations do not retry).
- `providers/query-provider.tsx`: client component that creates the QueryClient with `useState` (not at module level), and renders devtools only in development.
- `providers/theme-provider.tsx`: wraps next-themes with `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`.
- `providers/index.tsx`: composes Theme + Query providers and mounts the sonner `<Toaster />`.
- `services/checkout.service.ts`: `createCheckoutSession(planId: string): Promise<{ url: string }>` calling `POST /stripe/checkout` through `apiClient`.
- `hooks/use-checkout.ts`: `useCheckout()` built on `useMutation`. On success redirect with `window.location.href = data.url`. On error show a sonner toast ("Something went wrong. Please try again."). Expose `isPending`.
- `config/routes.ts`: `ROUTES = { home, success, cancel }` as const.
- `types/index.ts`: define all types used by the content files.
- `content/*.ts`: create files with correct exports and TYPED EMPTY/minimal placeholder data (real copy comes in the next task). `content/index.ts` re-exports everything.
- `components/shared/typography.tsx`: reusable typography components built with `cva` and `cn`: `H1`, `H2`, `H3`, `Lead`, `P`, `Muted`, `Small`, `Eyebrow`. Responsive sizes, tight tracking on headings, `text-balance` on headings and `text-pretty` on paragraphs. Each accepts `className` and `asChild`-style flexibility through an `as` prop.
- `components/shared/container.tsx` and `components/shared/section-wrapper.tsx`: consistent max width (`max-w-6xl`), horizontal padding, and vertical rhythm (`py-20 md:py-28`), with optional `id` for anchor links.
- `components/layout/theme-toggle.tsx`: a ghost icon button using lucide `Sun` and `Moon`, mounted-safe to avoid hydration mismatch.

## 4. Design tokens (dark, clean, minimal, modern)

In `globals.css` customize the shadcn CSS variables:

- Dark mode is the primary design: near-black background (not pure black), subtle card surfaces, hairline borders with low-contrast, high-contrast foreground text, one accent color (indigo/violet family) used sparingly.
- Light mode must also look good and consistent (clean white, same accent).
- Define a calm, consistent radius, and add a subtle utility for gradient text and a soft radial glow background that can be reused.
- Use `next/font` (Geist Sans/Mono or Inter) in the root layout, with `font-sans` as default and `antialiased`.

## 5. Root layout and metadata

- `app/layout.tsx`: `<html lang="en" suppressHydrationWarning>`, fonts, `<Providers>`, and default `metadata` read from `content/site.ts` (title template, description, Open Graph basics, `metadataBase` from env).
- `(marketing)/layout.tsx`: renders a simple placeholder Navbar and Footer (real design comes later), plus a skip-to-content link for accessibility.
- `not-found.tsx` and `error.tsx`: minimal, styled, using the typography components and a Button to go home.

## 6. Quality gates

- TypeScript strict, no `any`.
- Absolute imports with `@/`.
- Server Components by default; add `"use client"` only where hooks, state or browser APIs are required.
- Named exports for components (default exports only for Next.js pages/layouts).
- Add useful scripts to `package.json`: `typecheck` (`tsc --noEmit`) and keep `lint` and `build`.
- Make sure `npm run lint`, `npm run typecheck`, and `npm run build` all pass. Fix any issues.
- Replace the default `app/(marketing)/page.tsx` with a tiny placeholder that renders `H1` "LaunchKit" and `Muted` "Setup complete" to prove everything is wired.

## 7. Final output

When done, give me:

1. A tree of the final `frontend/` structure.
2. The list of installed packages with versions.
3. Any decisions you made or deviations from this spec, and why.
4. Confirmation that lint, typecheck and build pass.
5. Do NOT commit. Do NOT modify `backend/`.
