import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: siteConfig.authNav.signIn.label,
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center py-16">
      <Container className="flex justify-center">
        <SignIn />
      </Container>
    </main>
  );
}
