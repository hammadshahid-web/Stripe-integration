"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { ResendForm } from "@/components/storefront/resend-form";
import { storefrontCopy } from "@/content/storefront";
import { getCheckoutStatus } from "@/services/orders.service";
import { useResendOrderDownload } from "@/hooks/use-orders";

export function SuccessStatus() {
  const sessionId = useSearchParams().get("session_id");
  const { isSignedIn } = useAuth();
  const [attempts, setAttempts] = useState(0);
  const query = useQuery({
    queryKey: ["checkout-status", sessionId],
    queryFn: () => {
      setAttempts((current) => current + 1);
      return getCheckoutStatus(sessionId!);
    },
    enabled: Boolean(sessionId),
    refetchInterval: (current) =>
      current.state.data?.orderStatus === "PAID" || current.state.data?.orderStatus === "REFUNDED"
        ? false
        : attempts < 8
          ? 2500
          : false,
  });
  const resendOrder = useResendOrderDownload();
  const copy = storefrontCopy.success;
  const paid = query.data?.orderStatus === "PAID";
  const failed = query.data?.orderStatus === "FAILED" || query.data?.status === "expired";
  const delayed = !paid && !failed && !query.isFetching && attempts >= 8;
  const message = paid
    ? copy.paidDescription.replace("{email}", query.data?.customerEmail ?? copy.emailFallback)
    : failed
      ? copy.failed
      : delayed
        ? copy.delayed
        : copy.pending;

  return (
    <main id="main-content" className="flex min-h-[70vh] items-center py-16">
      <Container className="max-w-2xl text-center">
        <span className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
          {paid ? (
            <CheckCircle2 aria-hidden="true" className="size-7" />
          ) : (
            <LoaderCircle aria-hidden="true" className="size-7 animate-spin" />
          )}
        </span>
        <H1 className="text-3xl sm:text-4xl">
          {paid ? copy.paidTitle : failed ? storefrontCopy.cancel.title : copy.title}
        </H1>
        {query.data?.productTitle ? (
          <p className="mt-3 text-lg font-medium">{query.data.productTitle}</p>
        ) : null}
        <P className="mx-auto mt-3 max-w-xl text-muted-foreground">
          {!sessionId ? copy.missing : query.isError ? copy.statusUnavailable : message}
        </P>
        {query.data?.customerEmail ? (
          <p className="mt-2 text-sm text-muted-foreground">{query.data.customerEmail}</p>
        ) : null}
        <div className="mx-auto mt-7 max-w-md space-y-4 rounded-xl border bg-card p-5 text-left">
          {isSignedIn && query.data?.orderId ? (
            <div className="space-y-2">
              <Button
                className="w-full"
                disabled={resendOrder.isPending}
                onClick={() => resendOrder.mutate(query.data!.orderId!)}
              >
                {resendOrder.isPending ? copy.send : copy.resend}
              </Button>
              {resendOrder.isSuccess ? (
                <p role="status" className="text-sm text-muted-foreground">
                  {copy.sent}
                </p>
              ) : null}
            </div>
          ) : (
            <ResendForm />
          )}
          {isSignedIn ? (
            <Button
              variant="outline"
              className="w-full"
              nativeButton={false}
              render={<Link href="/dashboard/purchases" />}
            >
              {copy.purchases}
            </Button>
          ) : null}
          {query.data ? (
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => void query.refetch()}
              disabled={query.isFetching}
            >
              {copy.retry}
            </Button>
          ) : null}
        </div>
        <Button
          className="mt-5"
          variant="link"
          nativeButton={false}
          render={<Link href="/products" />}
        >
          {copy.home}
        </Button>
      </Container>
    </main>
  );
}
