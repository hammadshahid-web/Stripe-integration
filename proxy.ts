import { clerkMiddleware } from "@clerk/nextjs/server";
import type { NextRequest } from "next/server";
import { env } from "@/lib/env";

function isProtectedRoute(request: NextRequest): boolean {
  const { pathname } = request.nextUrl;
  return pathname.startsWith("/dashboard");
}

export default clerkMiddleware(async (auth, req: NextRequest) => {
  if (!isProtectedRoute(req)) return;

  const signInUrl = new URL(env.NEXT_PUBLIC_CLERK_SIGN_IN_URL, req.url);
  signInUrl.searchParams.set("redirect_url", req.url);

  await auth.protect({
    unauthenticatedUrl: signInUrl.toString(),
  });
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files unless present in search params.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes.
    "/(api|trpc)(.*)",
    // Always run for Clerk-specific frontend API routes.
    "/__clerk/(.*)",
    // Keep explicitly public metadata routes outside any protection.
    "/sitemap.xml",
    "/robots.txt",
  ],
};
