"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { z } from "zod";
import { ArrowUpRight, Check, Circle, LoaderCircle, RefreshCw } from "lucide-react";
import { useMe } from "@/hooks/use-me";
import {
  useBecomeSeller,
  useDashboardLink,
  useOnboardingLink,
  useSeller,
  useSyncSeller,
} from "@/hooks/use-seller";
import { sellerCopy } from "@/content/seller";
import type { SellerOnboardingStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";

const displayNameSchema = z.string().trim().min(3).max(60);

function SellerSkeleton() {
  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-72" />
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-10 w-40" />
      </CardContent>
    </Card>
  );
}

function BecomeSellerCard() {
  const [displayName, setDisplayName] = useState("");
  const [invalid, setInvalid] = useState(false);
  const mutation = useBecomeSeller();
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = displayNameSchema.safeParse(displayName);
    if (!result.success) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    mutation.mutate(result.data);
  };

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>{sellerCopy.page.becomeTitle}</CardTitle>
        <CardDescription>{sellerCopy.page.becomeDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit} noValidate>
          <div className="space-y-2">
            <label htmlFor="seller-display-name" className="text-sm font-medium">
              {sellerCopy.page.displayNameLabel}
            </label>
            <input
              id="seller-display-name"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              placeholder={sellerCopy.page.displayNamePlaceholder}
              minLength={3}
              maxLength={60}
              aria-invalid={invalid}
              aria-describedby={invalid ? "seller-name-error" : undefined}
              required
            />
            {invalid ? (
              <p id="seller-name-error" className="text-sm text-destructive" role="alert">
                {sellerCopy.page.validation}
              </p>
            ) : null}
          </div>
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? (
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            ) : null}
            {mutation.isPending ? sellerCopy.page.becomingButton : sellerCopy.page.becomeButton}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function SellerStatusCard({ status }: { status: SellerOnboardingStatus }) {
  const [country, setCountry] = useState("");
  const profile = useSeller();
  const onboarding = useOnboardingLink();
  const dashboard = useDashboardLink();
  const sync = useSyncSeller();
  const seller = profile.data;
  if (!seller) return <p>{sellerCopy.page.empty}</p>;

  const statusVariant =
    status === "COMPLETE" ? "default" : status === "RESTRICTED" ? "destructive" : "secondary";
  const actionLabel =
    status === "NOT_STARTED"
      ? sellerCopy.page.startOnboarding
      : status === "PENDING"
        ? sellerCopy.page.continueOnboarding
        : status === "RESTRICTED"
          ? sellerCopy.page.fixIssues
          : sellerCopy.page.openDashboard;
  const onboardingCountry = seller.country ?? country.trim().toUpperCase();
  const countryIsValid = /^[A-Z]{2}$/.test(onboardingCountry);

  return (
    <Card className="max-w-3xl">
      <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <CardTitle>{sellerCopy.page.profileTitle}</CardTitle>
          <CardDescription>{seller.displayName}</CardDescription>
        </div>
        <Badge variant={statusVariant}>{sellerCopy.page.status[status]}</Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: sellerCopy.page.chargesLabel, ready: seller.chargesEnabled },
            { label: sellerCopy.page.payoutsLabel, ready: seller.payoutsEnabled },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-lg border border-border p-3"
            >
              {item.ready ? (
                <Check className="size-4 text-emerald-500" aria-hidden="true" />
              ) : (
                <Circle className="size-4 text-muted-foreground" aria-hidden="true" />
              )}
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">
                  {item.ready ? sellerCopy.page.ready : sellerCopy.page.notReady}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {seller.requirementsDue
            ? sellerCopy.page.requirementsDue
            : sellerCopy.page.noRequirements}
        </p>
        <p className="text-sm text-muted-foreground">
          {sellerCopy.page.lastSynced}:{" "}
          {seller.lastSyncedAt
            ? new Intl.DateTimeFormat(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              }).format(new Date(seller.lastSyncedAt))
            : sellerCopy.page.neverSynced}
        </p>
        {!seller.country ? (
          <div className="max-w-sm space-y-2">
            <label htmlFor="seller-country" className="text-sm font-medium">
              {sellerCopy.page.countryLabel}
            </label>
            <input
              id="seller-country"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={country}
              onChange={(event) =>
                setCountry(
                  event.target.value
                    .replace(/[^a-z]/gi, "")
                    .slice(0, 2)
                    .toUpperCase(),
                )
              }
              placeholder={sellerCopy.page.countryPlaceholder}
              maxLength={2}
              autoComplete="country"
              aria-describedby="seller-country-help"
              required
            />
            <p id="seller-country-help" className="text-xs text-muted-foreground">
              {sellerCopy.page.countryHelp}
            </p>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() =>
              status === "COMPLETE" ? dashboard.mutate() : onboarding.mutate(onboardingCountry)
            }
            disabled={
              onboarding.isPending ||
              dashboard.isPending ||
              (status !== "COMPLETE" && !countryIsValid)
            }
          >
            {onboarding.isPending || dashboard.isPending ? (
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            ) : (
              <ArrowUpRight aria-hidden="true" />
            )}
            {actionLabel}
          </Button>
          <Button variant="outline" onClick={() => sync.mutate()} disabled={sync.isPending}>
            <RefreshCw aria-hidden="true" />
            {sellerCopy.page.retry}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function SellerDashboardClient() {
  const me = useMe();
  const seller = useSeller();
  const isBuyer = me.data?.role === "BUYER";
  const hasNoSeller =
    (me.data?.role === "SELLER" || me.data?.role === "ADMIN") && seller.data === null;

  return (
    <main className="py-16">
      <Container className="space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">{sellerCopy.page.title}</h1>
          <p className="text-muted-foreground">{sellerCopy.page.description}</p>
        </header>
        {me.isLoading || (me.data?.role !== "BUYER" && seller.isLoading) ? (
          <SellerSkeleton />
        ) : null}
        {me.isError || seller.isError ? (
          <Card className="max-w-2xl border-destructive/40">
            <CardHeader>
              <CardTitle>{sellerCopy.page.errorTitle}</CardTitle>
              <CardDescription>{sellerCopy.page.errorDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                onClick={() => {
                  void me.refetch();
                  void seller.refetch();
                }}
              >
                {sellerCopy.page.retry}
              </Button>
            </CardContent>
          </Card>
        ) : null}
        {!me.isLoading && !me.isError && (isBuyer || hasNoSeller) ? <BecomeSellerCard /> : null}
        {!me.isLoading && !me.isError && !isBuyer && seller.data ? (
          <SellerStatusCard status={seller.data.onboardingStatus} />
        ) : null}
        {!me.isLoading && !me.isError && me.data?.role === "SELLER" ? (
          <Button nativeButton={false} render={<Link href={ROUTES.products} />}>
            {sellerCopy.page.manageProducts}
          </Button>
        ) : null}
        {!me.isLoading && !me.isError && me.data?.role === "ADMIN" ? (
          <Button nativeButton={false} render={<Link href={ROUTES.adminProducts} />}>
            {sellerCopy.page.reviewProducts}
          </Button>
        ) : null}
        {!me.isLoading && !me.isError ? (
          <p className="max-w-2xl text-sm text-muted-foreground">
            {sellerCopy.page.legalLead}{" "}
            <Link className="underline underline-offset-4" href="/terms">
              {sellerCopy.page.termsLink}
            </Link>
            {" · "}
            <Link className="underline underline-offset-4" href="/privacy">
              {sellerCopy.page.privacyLink}
            </Link>
            {" · "}
            <Link className="underline underline-offset-4" href="/seller-agreement">
              {sellerCopy.page.agreementLink}
            </Link>
          </p>
        ) : null}
      </Container>
    </main>
  );
}
