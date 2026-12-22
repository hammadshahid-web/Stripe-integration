"use client";

import Link from "next/link";
import { CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
import { sellerCopy } from "@/content/seller";
import { ROUTES } from "@/config/routes";
import { useSellerReturnCheck } from "@/hooks/use-seller";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/shared/container";

export function OnboardingReturnClient() {
  const { seller, checking, checkAgain } = useSellerReturnCheck();
  const status = seller?.onboardingStatus;
  const title =
    checking || !seller
      ? sellerCopy.returnPage.title
      : status === "COMPLETE"
        ? sellerCopy.returnPage.completeTitle
        : status === "RESTRICTED"
          ? sellerCopy.returnPage.restrictedTitle
          : sellerCopy.returnPage.pendingTitle;
  const description =
    status === "RESTRICTED"
      ? sellerCopy.returnPage.restrictedDescription
      : sellerCopy.returnPage.pendingDescription;

  return (
    <main className="py-20">
      <Container className="max-w-2xl">
        <Card>
          <CardHeader>
            <div className="mb-3 text-primary" aria-hidden="true">
              {checking ? (
                <LoaderCircle className="size-8 animate-spin" />
              ) : status === "COMPLETE" ? (
                <CheckCircle2 className="size-8" />
              ) : (
                <CircleAlert className="size-8" />
              )}
            </div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>
              {status === "COMPLETE" ? sellerCopy.page.status.COMPLETE : description}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {!checking && status !== "COMPLETE" ? (
              <Button variant="outline" onClick={() => void checkAgain()}>
                {sellerCopy.returnPage.checkAgain}
              </Button>
            ) : null}
            <Button nativeButton={false} render={<Link href={ROUTES.sellerDashboard} />}>
              {sellerCopy.returnPage.backToSeller}
            </Button>
          </CardContent>
        </Card>
      </Container>
    </main>
  );
}
