import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/container";
import { LegalPage } from "@/components/legal/legal-page";
import { legalLoadingCopy, legalPages } from "@/content/legal";

type Params = Promise<{ legal: string }>;
export function generateStaticParams() {
  return Object.keys(legalPages).map((legal) => ({ legal }));
}
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { legal } = await params;
  const page = legalPages[legal];
  return page ? { title: page.title, description: page.description } : {};
}
export default function LegalRoute({ params }: { params: Params }) {
  return (
    <Suspense fallback={<LegalLoading />}>
      <LegalContent params={params} />
    </Suspense>
  );
}

async function LegalContent({ params }: { params: Params }) {
  const { legal } = await params;
  const page = legalPages[legal];
  if (!page) notFound();
  return <LegalPage {...page} />;
}

function LegalLoading() {
  return (
    <main id="main-content" className="py-12 sm:py-16">
      <Container className="max-w-3xl space-y-6" role="status" aria-busy="true">
        <span className="sr-only">{legalLoadingCopy}</span>
        <div aria-hidden="true" className="h-12 w-2/3 animate-pulse rounded bg-muted" />
        <div aria-hidden="true" className="h-24 animate-pulse rounded-xl bg-muted" />
      </Container>
    </main>
  );
}
