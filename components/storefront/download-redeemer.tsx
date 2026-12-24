"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Download, LoaderCircle } from "lucide-react";
import { Container } from "@/components/shared/container";
import { H1, P } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { storefrontCopy } from "@/content/storefront";
import { redeemDownload } from "@/services/orders.service";
import { ApiError } from "@/lib/api-client";

export function DownloadRedeemer() {
  const params = useParams<{ token: string }>();
  const [message, setMessage] = useState("");
  const mutation = useMutation({
    mutationFn: () => redeemDownload(params.token),
    onSuccess: ({ url }) => {
      window.location.assign(url);
    },
    onError: (error: unknown) => {
      const code = error instanceof ApiError ? error.code : undefined;
      setMessage(
        code === "DOWNLOAD_INVALID"
          ? storefrontCopy.download.invalid
          : code === "DOWNLOAD_EXPIRED"
            ? storefrontCopy.download.expired
            : code === "DOWNLOAD_LIMIT_REACHED"
              ? storefrontCopy.download.limit
              : code === "DOWNLOAD_UNAVAILABLE"
                ? storefrontCopy.download.unavailable
                : error instanceof ApiError && error.status === 429
                  ? storefrontCopy.download.rateLimited
                  : storefrontCopy.download.error,
      );
    },
  });
  return (
    <main id="main-content" className="flex min-h-screen items-center py-16">
      <Container className="max-w-lg text-center">
        <H1 className="text-3xl">{storefrontCopy.download.title}</H1>
        <P className="mt-3 text-muted-foreground">{storefrontCopy.download.description}</P>
        {message ? (
          <p
            role="alert"
            className="mt-5 rounded-lg border border-destructive/40 p-3 text-sm text-destructive"
          >
            {message}
          </p>
        ) : null}
        <Button
          className="mt-7"
          size="lg"
          disabled={mutation.isPending}
          onClick={() => {
            setMessage("");
            mutation.mutate();
          }}
        >
          {mutation.isPending ? (
            <LoaderCircle className="animate-spin" aria-hidden="true" />
          ) : (
            <Download aria-hidden="true" />
          )}
          {mutation.isPending ? storefrontCopy.download.loading : storefrontCopy.download.button}
        </Button>
        <p className="mt-6 text-sm text-muted-foreground">
          {storefrontCopy.download.lost}{" "}
          <Link
            className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href="/download"
          >
            {storefrontCopy.download.emailTitle}
          </Link>
        </p>
      </Container>
    </main>
  );
}
