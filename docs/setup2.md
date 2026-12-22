You are a senior frontend engineer and product designer. The project foundation in `frontend/` is already set up (shadcn/ui, Tailwind, TanStack Query, lucide-react, next-themes, typography components, content files, providers, folder structure). Now build the complete landing page for "LaunchKit", a premium Next.js SaaS starter kit sold as a digital product.

Work ONLY inside `frontend/`. Do not touch `backend/`. Do not add new libraries unless truly necessary. Reuse the existing structure, `components/shared/typography`, `Container`, `SectionWrapper`, shadcn `ui` components, and `lucide-react` icons.

## Design direction

Dark-first, clean, minimal, modern (think Linear, Vercel, Resend). Near-black background, subtle surfaces, hairline borders, one indigo/violet accent used sparingly, generous whitespace, strong typographic hierarchy. Subtle motion only (CSS transitions, hover states, `tw-animate-css` fade-ins). No heavy animation libraries, no stock photos, no external images. Visuals must be built with CSS, gradients, and lucide icons. Must look polished in both dark (default) and light mode, and be fully responsive (mobile first, test at 375px, 768px, 1280px).

## Rules (important)

1. ALL copy and data must live in `content/*.ts`. Components must contain ZERO hardcoded marketing text. Components receive data from the content files (imported in the section or passed as props).
2. Use only the typography components for text styles. No random one-off font classes.
3. Icons from `lucide-react` only. Reference icons in content files by name through a typed icon map, or store the icon component directly in the content data. Pick one approach and use it consistently.
4. Server Components by default. Use `"use client"` only for interactive pieces (buy button, mobile nav, theme toggle).
5. Accessibility: semantic landmarks (`header`, `main`, `section`, `footer`), one `h1`, correct heading order, visible focus rings, `aria-label` on icon buttons, sufficient color contrast, and `aria-labelledby` on sections.
6. Every section has an anchor `id` matching nav links in `content/site.ts`.

## Content (write real, persuasive, believable copy in the content files)

Product: "LaunchKit", a production-ready Next.js + NestJS starter kit with auth, Stripe billing, dashboard UI, and deployment configs. Digital download delivered by email after purchase.

- `site.ts`: brand name, tagline, nav links (Features, Pricing, FAQ), footer link groups, social links (placeholders), SEO title/description.
- `hero.ts`: eyebrow badge text, headline, subheadline, primary CTA (scroll to pricing), secondary CTA, 3 small trust points (for example "Instant download", "Lifetime updates", "14-day refund").
- `features.ts`: 6 features, each with icon, title, short description (for example Next.js App Router architecture, Stripe-ready billing, shadcn/ui component library, Type-safe API layer, Auth and roles, Deployment-ready configs).
- `pricing.ts`: 3 plans with this EXACT shape and ids: `basic` ($29), `pro` ($59, highlighted as "Most popular"), `bundle` ($99). Each has `id`, `name`, `price` (number in USD), `description`, `features: string[]`, `cta` label, `highlighted: boolean`. The `id` values MUST be exactly `basic`, `pro`, `bundle` because the backend will match them later. The price shown is for display only; the server owns real prices.
- `testimonials.ts`: 3 testimonials with name, role, company, quote, avatar initials (no images).
- `faq.ts`: 6 questions (delivery, refunds, license, updates, support, tech stack).
- Add a small "how it works" content block (3 steps: Choose a plan, Pay securely with Stripe, Get instant download) in a new `content/steps.ts` and export it from `content/index.ts`.

## Sections to build (in `components/sections/`, one file each)

1. `hero-section.tsx`: eyebrow badge, big gradient headline, subheadline, two CTAs, trust points row, and a CSS-built product mockup (a stylized "code window / dashboard card" made from divs and gradients) with a soft radial glow behind it.
2. `features-section.tsx`: responsive grid (1/2/3 columns) of shadcn `Card`s with an icon in a rounded tinted square, title, description. Subtle hover border highlight.
3. `how-it-works-section.tsx`: 3 numbered steps with connecting line on desktop, stacked on mobile.
4. `pricing-section.tsx` (id="pricing"): 3 pricing cards. The highlighted plan has an accent border, a `Badge` ("Most popular"), and slightly elevated look. Each card has price, description, feature list with lucide `Check` icons, and a `BuyButton`. Add a reassurance line under the cards ("Secure payment powered by Stripe") with a lucide `ShieldCheck` icon.
5. `testimonials-section.tsx`: 3 cards with quote, name, role, and initials avatar.
6. `faq-section.tsx` (id="faq"): shadcn `Accordion`, single-open.
7. `cta-section.tsx`: final call-to-action banner with headline and a button scrolling to pricing.

Also build the shared pieces:

- `components/shared/buy-button.tsx` (client component): props `planId`, `label`, `variant`. Uses `useCheckout()`. Tracks which plan is loading so ONLY the clicked button shows a spinner (lucide `Loader2` with `animate-spin`) and all buttons are disabled while a checkout is pending.
- `components/layout/navbar.tsx`: sticky, backdrop blur, hairline bottom border, logo (lucide `Rocket` + brand name), desktop nav links from content, theme toggle, and a "Get LaunchKit" CTA button. Mobile: shadcn `Sheet` with the links. Highlight nothing fancy, just clean.
- `components/layout/footer.tsx`: brand, short tagline, link groups from content, copyright with the current year computed at render time.
- `components/shared/logo.tsx`.

## Pages

- `app/(marketing)/page.tsx`: composes all sections in order inside `<main id="main-content">`.
- `app/success/page.tsx`: centered confirmation using lucide `CheckCircle2`, headline "Payment successful", text explaining the download link is sent to their email, a button back to home. Read nothing from the URL yet. Mark the page `noindex`.
- `app/cancel/page.tsx`: friendly "Checkout cancelled" message with a button back to the pricing section. `noindex`.
- Add `app/sitemap.ts` and `app/robots.ts`, and make sure page metadata (title, description, Open Graph) comes from `content/site.ts`.

## Behavior and states

- Smooth scrolling for anchor links (CSS `scroll-behavior: smooth` with `scroll-margin-top` on sections to account for the sticky navbar). Respect `prefers-reduced-motion`.
- The BuyButton calls the existing `useCheckout` mutation (`POST /stripe/checkout` with `{ planId }`). The backend endpoint does NOT exist yet, so the button must fail gracefully: show the toast error and re-enable the button. Do not mock the API and do not add fake success logic.
- No console errors or hydration warnings.

## Quality gates

- TypeScript strict, no `any`, no unused code, no leftover placeholder text.
- No hardcoded marketing strings inside components (search for this before finishing).
- Named exports for components, consistent file naming (kebab-case files).
- `npm run lint`, `npm run typecheck`, and `npm run build` must pass.
- Visually verify at mobile, tablet and desktop widths and in both themes if you can run the dev server; otherwise state clearly what you could not verify.

## Final output

When done, give me:

1. The list of files created or changed.
2. Any decision or deviation from this spec, and why.
3. Confirmation that lint, typecheck and build pass.
4. A short list of what remains to be done for Stripe (I will wire the backend next).
   Do NOT commit. Do NOT modify `backend/`.
