"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import { sellerCopy } from "@/content/seller";
import { ROUTES } from "@/config/routes";
import { useOnboardingLink, useSeller } from "@/hooks/use-seller";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/shared/container";

export function OnboardingRefreshClient() {
  const seller = useSeller();
  const { isError: onboardingError, isPending, mutate } = useOnboardingLink();
  const country = seller.data?.country;
  const isMissingCountry = !seller.isLoading && !country;
  const isError = onboardingError || isMissingCountry;
  const started = useRef(false);
  useEffect(() => {
    if (started.current || seller.isLoading) return;
    started.current = true;
    if (country) mutate(country);
  }, [mutate, country, seller.isLoading]);

  return (
    <main className="py-20">
      <Container className="max-w-2xl">
        <Card>
          <CardHeader>
            <div className="mb-3 text-primary" aria-hidden="true">
              {isPending ? <LoaderCircle className="size-8 animate-spin" /> : null}
            </div>
            <CardTitle>
              {isError ? sellerCopy.refreshPage.errorTitle : sellerCopy.refreshPage.title}
            </CardTitle>
            <CardDescription>
              {isError
                ? sellerCopy.refreshPage.errorDescription
                : sellerCopy.refreshPage.description}
            </CardDescription>
          </CardHeader>
          {isError ? (
            <CardContent className="flex flex-wrap gap-2">
              {country ? (
                <Button onClick={() => mutate(country)}>{sellerCopy.refreshPage.retry}</Button>
              ) : null}
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href={ROUTES.sellerDashboard} />}
              >
                {sellerCopy.refreshPage.back}
              </Button>
            </CardContent>
          ) : null}
        </Card>
      </Container>
    </main>
  );
}
