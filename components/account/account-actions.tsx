"use client";

import { useState } from "react";
import { useAuth, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { accountCopy } from "@/content/account";

export function AccountActions() {
  const { getToken } = useAuth();
  const { signOut } = useClerk();
  const router = useRouter();
  const [dialog, setDialog] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function token() {
    return getToken();
  }
  async function exportData() {
    setBusy(true);
    setMessage("");
    try {
      const data = await apiClient<Record<string, unknown>>("users/me/export", {
        token: await token(),
      });
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = "my-account-data.json";
      link.click();
      URL.revokeObjectURL(url);
      setMessage(accountCopy.exportSuccess);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Export failed.");
    } finally {
      setBusy(false);
    }
  }
  async function deleteAccount() {
    setBusy(true);
    setMessage("");
    try {
      await apiClient("users/me", { method: "DELETE", token: await token() });
      setMessage(accountCopy.deleteAccepted);
      setDialog(false);
      window.setTimeout(() => {
        void signOut(() => router.replace("/"));
      }, 1200);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Deletion request failed.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-5">
      <button disabled={busy} onClick={exportData} className="rounded-lg border px-4 py-2">
        {accountCopy.export}
      </button>
      <section className="rounded-xl border border-destructive/40 p-5">
        <h2 className="text-lg font-semibold">{accountCopy.deletionTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{accountCopy.deletionDescription}</p>
        <button
          onClick={() => setDialog(true)}
          className="mt-4 rounded-lg bg-destructive px-4 py-2 text-destructive-foreground"
        >
          {accountCopy.deletionTitle}
        </button>
      </section>
      {message ? <p role="status">{message}</p> : null}
      {dialog ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-lg rounded-xl border bg-background p-6"
          >
            <h2 id="delete-title" className="text-xl font-semibold">
              {accountCopy.deletionTitle}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">{accountCopy.deletionDescription}</p>
            <label className="mt-4 block text-sm">
              {accountCopy.confirmationLabel}
              <input
                autoFocus
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                className="mt-1 w-full rounded border bg-background p-2"
              />
            </label>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => {
                  setDialog(false);
                  setConfirmation("");
                }}
                className="rounded border px-4 py-2"
              >
                Cancel
              </button>
              <button
                disabled={busy || confirmation !== accountCopy.confirmationValue}
                onClick={deleteAccount}
                className="rounded bg-destructive px-4 py-2 text-destructive-foreground"
              >
                {accountCopy.deleteAction}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
