"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Container } from "@/components/shared/container";
import { H1, H2, P } from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { ordersCopy } from "@/content/orders";
import { useAdminOrderActions, useAdminOrders } from "@/hooks/use-orders";
import { dollarsToCents, formatCents } from "@/lib/money";
import type { AdminOrder, OrderStatus } from "@/services/orders.service";

type Mode = "details" | "refund" | null;
const statuses: OrderStatus[] = ["PAID", "FAILED", "REFUNDED", "PARTIALLY_REFUNDED", "DISPUTED"];

export function AdminOrdersClient() {
  const [status, setStatus] = useState("");
  const [review, setReview] = useState("");
  const [selected, setSelected] = useState<AdminOrder | null>(null);
  const [mode, setMode] = useState<Mode>(null);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const filters = {
    page: 1,
    pageSize: 50,
    status: status || undefined,
    needsReview: review === "true" ? true : review === "false" ? false : undefined,
  };
  const query = useAdminOrders(filters);
  const actions = useAdminOrderActions();
  const copy = ordersCopy.admin;

  const close = () => {
    setMode(null);
    setSelected(null);
    setAmount("");
    setReason("");
    setNote("");
    setFormError("");
  };
  const refund = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selected) return;
    if (reason.trim().length < 5) {
      setFormError(copy.noReason);
      return;
    }
    let amountInCents: number | undefined;
    try {
      amountInCents = amount.trim() ? dollarsToCents(amount) : undefined;
    } catch (error) {
      setFormError(error instanceof Error ? error.message : copy.noReason);
      return;
    }
    const remaining = selected.priceInCents - selected.refundedAmount;
    if (amountInCents !== undefined && amountInCents > remaining) {
      setFormError(`${copy.remaining}: ${formatCents(remaining, selected.currency.toUpperCase())}`);
      return;
    }
    if (!window.confirm(copy.confirmPrompt)) return;
    actions.refund.mutate(
      { id: selected.id, amountInCents, reason: reason.trim() },
      { onSuccess: close },
    );
  };
  const clear = () => {
    if (!selected) return;
    if (note.trim().length < 5) {
      setFormError(copy.noReviewNote);
      return;
    }
    actions.clear.mutate({ id: selected.id, note: note.trim() }, { onSuccess: close });
  };
  const open = (order: AdminOrder, next: Mode) => {
    setSelected(order);
    setMode(next);
    setFormError("");
  };
  useEffect(() => {
    if (!selected || !mode) return;
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMode(null);
        setSelected(null);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const elements = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [mode, selected]);
  return (
    <main id="main-content" className="py-12">
      <Container className="space-y-6">
        <header>
          <H1 className="text-3xl">{copy.title}</H1>
          <P className="mt-2 text-muted-foreground">{copy.description}</P>
        </header>
        <div className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span>{copy.status}</span>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3"
            >
              <option value="">{copy.all}</option>
              {statuses.map((item) => (
                <option value={item} key={item}>
                  {ordersCopy.status[item]}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span>{copy.review}</span>
            <select
              value={review}
              onChange={(event) => setReview(event.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3"
            >
              <option value="">{copy.anyReview}</option>
              <option value="true">{copy.onlyReview}</option>
              <option value="false">{copy.cleared}</option>
            </select>
          </label>
        </div>
        {query.isLoading ? (
          <div aria-busy="true" className="space-y-3">
            <p className="sr-only">{copy.loading}</p>
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        ) : null}
        {query.isError ? (
          <div
            role="alert"
            className="space-y-2 rounded-lg border border-destructive/40 p-4 text-destructive"
          >
            <p>{copy.error}</p>
            <Button variant="outline" onClick={() => void query.refetch()}>
              {copy.retry}
            </Button>
          </div>
        ) : null}
        {query.data?.items.length === 0 ? (
          <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            {copy.empty}
          </p>
        ) : null}
        {query.data?.items.length ? (
          <div className="overflow-hidden rounded-xl border">
            <div className="divide-y md:hidden">
              {query.data.items.map((order) => (
                <article
                  key={order.id}
                  className={`space-y-2 p-4 ${order.needsReview || order.status === "DISPUTED" ? "bg-destructive/5" : ""}`}
                >
                  <h2 className="font-semibold">{order.productTitle}</h2>
                  <p>{order.sellerName ?? order.sellerId}</p>
                  <p>{order.customerEmail ?? "—"}</p>
                  <p>{formatCents(order.priceInCents, order.currency.toUpperCase())}</p>
                  <OrderStatusBadge status={order.status} />
                  {order.needsReview ? (
                    <p className="text-sm font-semibold text-destructive">{copy.review}</p>
                  ) : null}
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => open(order, "details")}>
                      {copy.details}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!["PAID", "PARTIALLY_REFUNDED"].includes(order.status)}
                      onClick={() => open(order, "refund")}
                    >
                      {copy.refund}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="p-3">{copy.product}</th>
                    <th>{copy.buyer}</th>
                    <th>{copy.seller}</th>
                    <th>{copy.amount}</th>
                    <th>{copy.state}</th>
                    <th>{copy.date}</th>
                    <th>{copy.actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {query.data.items.map((order) => (
                    <tr
                      key={order.id}
                      className={`border-t ${order.needsReview || order.status === "DISPUTED" ? "bg-destructive/5" : ""}`}
                    >
                      <td className="p-3">
                        <span className="font-medium">{order.productTitle}</span>
                        {order.needsReview ? (
                          <span className="ml-2 text-xs font-semibold text-destructive">
                            {copy.review}
                          </span>
                        ) : null}
                      </td>
                      <td>{order.customerEmail ?? "—"}</td>
                      <td>{order.sellerName ?? order.sellerId ?? "—"}</td>
                      <td>{formatCents(order.priceInCents, order.currency.toUpperCase())}</td>
                      <td>
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="space-x-1 p-3">
                        <Button size="sm" variant="outline" onClick={() => open(order, "details")}>
                          {copy.details}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={!["PAID", "PARTIALLY_REFUNDED"].includes(order.status)}
                          onClick={() => open(order, "refund")}
                        >
                          {copy.refund}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
        {selected && mode ? (
          <div
            className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <section
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="admin-order-dialog-title"
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border bg-background p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <H2 id="admin-order-dialog-title" className="text-2xl">
                    {mode === "refund" ? copy.refundTitle : copy.orderDetails}
                  </H2>
                  <p className="mt-1 text-sm text-muted-foreground">{selected.productTitle}</p>
                </div>
                <Button ref={closeButtonRef} variant="ghost" size="sm" onClick={close}>
                  {copy.close}
                </Button>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <dt>{copy.buyer}</dt>
                <dd>{selected.customerEmail ?? "—"}</dd>
                <dt>{copy.seller}</dt>
                <dd>{selected.sellerName ?? selected.sellerId ?? "—"}</dd>
                <dt>{copy.amount}</dt>
                <dd>{formatCents(selected.priceInCents, selected.currency.toUpperCase())}</dd>
                <dt>{copy.state}</dt>
                <dd>
                  <OrderStatusBadge status={selected.status} />
                </dd>
                <dt>{copy.reviewNoteLabel}</dt>
                <dd>{selected.reviewNote ?? "—"}</dd>
                {selected.disputeStatus ? (
                  <>
                    <dt>{copy.disputed}</dt>
                    <dd>{selected.disputeStatus}</dd>
                  </>
                ) : null}
              </dl>
              {mode === "refund" ? (
                <form className="mt-6 space-y-4" onSubmit={refund}>
                  <p className="rounded-lg bg-muted p-3 text-sm">
                    {copy.remaining}:{" "}
                    {formatCents(
                      Math.max(0, selected.priceInCents - selected.refundedAmount),
                      selected.currency.toUpperCase(),
                    )}
                    <br />
                    {copy.refundImpact}
                  </p>
                  <label className="block space-y-1 text-sm">
                    <span>{copy.refundAmount}</span>
                    <input
                      inputMode="decimal"
                      value={amount}
                      onChange={(event) => setAmount(event.target.value)}
                      placeholder=""
                      className="h-10 w-full rounded-md border bg-background px-3"
                    />
                  </label>
                  <label className="block space-y-1 text-sm">
                    <span>{copy.reason}</span>
                    <textarea
                      required
                      minLength={5}
                      maxLength={500}
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      placeholder={copy.reasonPlaceholder}
                      className="min-h-24 w-full rounded-md border bg-background p-3"
                    />
                  </label>
                  <Button type="submit" disabled={actions.refund.isPending}>
                    {actions.refund.isPending ? copy.loading : copy.confirm}
                  </Button>
                </form>
              ) : null}
              {mode === "details" && selected.needsReview ? (
                <div className="mt-6 space-y-3">
                  <label className="block space-y-1 text-sm">
                    <span>{copy.clearNote}</span>
                    <textarea
                      required
                      minLength={5}
                      maxLength={500}
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder={copy.clearPlaceholder}
                      className="min-h-20 w-full rounded-md border bg-background p-3"
                    />
                  </label>
                  <Button onClick={clear} disabled={actions.clear.isPending}>
                    {actions.clear.isPending ? copy.loading : copy.clear}
                  </Button>
                </div>
              ) : null}
              {formError ? (
                <p role="alert" className="mt-3 text-sm text-destructive">
                  {formError}
                </p>
              ) : null}
            </section>
          </div>
        ) : null}
      </Container>
    </main>
  );
}
