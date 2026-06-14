"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { sendStatusUpdateEmail } from "@/lib/emailjs";
import { ORDER_STATUS_LABELS, ORDER_STATUS_OPTIONS } from "@/lib/orders";
import type { Order, OrderStatus, OrderRow } from "@/types/database";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm transition-all duration-200 focus:border-accent focus:outline-none";

export function OrderStatusForm({ order }: { order: Order }) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [trackingNumber, setTrackingNumber] = useState(order.tracking_number ?? "");
  const [notifyCustomer, setNotifyCustomer] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(order.payment_status);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const supabase = createClient();
      const { data, error: updateError } = await supabase
        .from("orders")
        .update({
          status,
          payment_status: paymentStatus,
          tracking_number: status === "sent" ? trackingNumber.trim() || null : order.tracking_number,
        })
        .eq("id", order.id)
        .select()
        .single();

      if (updateError) throw updateError;

      if (notifyCustomer) {
        await sendStatusUpdateEmail(data as unknown as OrderRow);
      }

      setMessage("Zapisano zmiany.");
      router.refresh();
    } catch {
      setError("Nie udało się zapisać zmian.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-border bg-white p-4"
    >
      <h2 className="font-display text-lg text-foreground">Status zamówienia</h2>

      <label className="block text-sm">
        <span className="mb-1 block text-foreground/70">Status</span>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
          className={inputClass}
        >
          {ORDER_STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {ORDER_STATUS_LABELS[option]}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm">
        <span className="mb-1 block text-foreground/70">Płatność</span>
        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value as Order["payment_status"])}
          className={inputClass}
        >
          <option value="pending">Oczekuje</option>
          <option value="paid">Opłacone</option>
        </select>
      </label>

      {status === "sent" && (
        <label className="block text-sm">
          <span className="mb-1 block text-foreground/70">Numer przesyłki</span>
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="np. 1234567890"
            className={inputClass}
          />
        </label>
      )}

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={notifyCustomer}
          onChange={(e) => setNotifyCustomer(e.target.checked)}
          className="h-4 w-4 accent-accent"
        />
        <span>Wyślij e-mail do klienta o zmianie statusu</span>
      </label>

      {message && <p className="text-sm text-accent">{message}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="block w-full rounded-full bg-accent px-8 py-3 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90 disabled:cursor-not-allowed disabled:bg-foreground/30"
      >
        {submitting ? "Zapisywanie..." : "Zapisz zmiany"}
      </button>
    </form>
  );
}
