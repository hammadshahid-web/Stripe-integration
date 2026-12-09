import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: siteConfig.authNav.signUp.label,
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center py-16">
      <Container className="flex justify-center">
        <SignUp />
      </Container>
    </main>
  );
}
