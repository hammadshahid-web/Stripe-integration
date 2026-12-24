"use client";
import { useState, type FormEvent } from "react";
import { useResendDownload } from "@/hooks/use-orders";
import { storefrontCopy } from "@/content/storefront";
import { Button } from "@/components/ui/button";

export function ResendForm({ initialEmail }: { initialEmail?: string | null }) {
  const [email, setEmail] = useState(initialEmail ?? "");
  const resend = useResendDownload();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resend.mutate(email.trim());
  };
  return (
    <form className="space-y-3" onSubmit={submit}>
      <label className="block text-sm font-medium" htmlFor="resend-email">
        {storefrontCopy.download.emailLabel}
      </label>
      <input
        id="resend-email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="h-10 w-full rounded-md border bg-background px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button type="submit" disabled={resend.isPending}>
        {resend.isPending ? storefrontCopy.download.loading : storefrontCopy.download.send}
      </Button>
      {resend.isSuccess ? (
        <p role="status" className="text-sm text-muted-foreground">
          {storefrontCopy.download.confirmation}
        </p>
      ) : null}
      {resend.isError ? (
        <p role="alert" className="text-sm text-destructive">
          {storefrontCopy.download.error}
        </p>
      ) : null}
    </form>
  );
}
