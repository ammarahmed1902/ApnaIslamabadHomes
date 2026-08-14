"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export function NewsletterForm({
  compact = false,
  tone = "dark",
  inputId,
}: {
  compact?: boolean;
  tone?: "dark" | "light";
  inputId?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const emailInputId = inputId ?? (compact ? "footer-email" : "newsletter-email");
  const messageId = `${emailInputId}-message`;

  async function submit(formData: FormData) {
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: formData.get("email") }),
      });
      const payload = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Unable to subscribe right now.");
      setStatus("success");
      setMessage(payload.message ?? "You’re on the list.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to subscribe right now.");
    }
  }

  if (status === "success") {
    return (
      <p className={`flex items-center gap-2 text-sm font-semibold ${tone === "light" ? "text-emerald-700" : "text-emerald-200"}`} role="status">
        <CheckCircle2 className="size-5" aria-hidden="true" />
        {message}
      </p>
    );
  }

  return (
    <form action={submit} className={compact ? "space-y-2" : "flex flex-col gap-3 sm:flex-row"}>
      <label className="sr-only" htmlFor={emailInputId}>Email address</label>
      <input
        id={emailInputId}
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        aria-describedby={message ? messageId : undefined}
        className={`min-h-12 min-w-0 flex-1 rounded-lg border px-4 text-sm focus:outline-none focus:ring-2 ${
          tone === "light"
            ? "border-slate-300 bg-white text-[#001B50] placeholder:text-slate-500 focus:border-[#0044A1] focus:ring-[#0044A1]/20"
            : "border-white/20 bg-white/10 text-white placeholder:text-blue-100/70 focus:border-white focus:ring-white/30"
        }`}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-bold transition disabled:cursor-wait disabled:opacity-70 ${
          tone === "light"
            ? "bg-[#0044A1] text-white hover:bg-[#003785]"
            : "bg-white text-[#001B50] hover:bg-blue-50"
        }`}
      >
        {status === "loading" ? "Joining…" : "Get insights"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
      {message ? (
        <p id={messageId} className={`text-sm ${tone === "light" ? "text-rose-700" : "text-rose-200"}`} role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
