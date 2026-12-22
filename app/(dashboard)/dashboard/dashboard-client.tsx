"use client";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/config/routes";
import { siteConfig } from "@/content/site";
import { useMe } from "@/hooks/use-me";
import Link from "next/link";

function DashboardSkeleton() {
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-4 w-64" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-5 w-56" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-5 w-72" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-5 w-24" />
        </div>
      </CardContent>
    </Card>
  );
}

export function DashboardClient() {
  const { data: user, isLoading, isError } = useMe();
  const copy = siteConfig.dashboard;

  return (
    <main className="py-16">
      <Container className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">{copy.title}</h1>
          <p className="text-muted-foreground">{copy.description}</p>
        </div>

        {isLoading ? <DashboardSkeleton /> : null}

        {isError ? (
          <Card className="max-w-2xl border-destructive/40">
            <CardHeader>
              <CardTitle>{copy.errorTitle}</CardTitle>
              <CardDescription>{copy.errorDescription}</CardDescription>
            </CardHeader>
          </Card>
        ) : null}

        {user ? (
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>{copy.accountTitle}</CardTitle>
              <CardDescription>
                {copy.accountDescriptionPrefix} {user.email}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">{copy.nameLabel}</p>
                <p className="font-medium">{user.name ?? copy.nameFallback}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{copy.emailLabel}</p>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{copy.roleLabel}</p>
                <p className="font-medium">{user.role}</p>
              </div>
            </CardContent>
          </Card>
        ) : null}

        {user?.role === "SELLER" ? (
          <Button nativeButton={false} render={<Link href={ROUTES.products} />}>
            Manage products
          </Button>
        ) : null}
        {user?.role === "ADMIN" ? (
          <Button nativeButton={false} render={<Link href={ROUTES.adminProducts} />}>
            Review products
          </Button>
        ) : null}
      </Container>
    </main>
  );
}
