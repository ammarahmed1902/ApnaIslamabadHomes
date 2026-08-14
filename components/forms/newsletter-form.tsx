"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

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
      <p className="flex items-center gap-2 text-sm font-semibold text-emerald-200" role="status">
        <CheckCircle2 className="size-5" aria-hidden="true" />
        {message}
      </p>
    );
  }

  return (
    <form action={submit} className={compact ? "space-y-2" : "flex flex-col gap-3 sm:flex-row"}>
      <label className="sr-only" htmlFor={compact ? "footer-email" : "newsletter-email"}>Email address</label>
      <input
        id={compact ? "footer-email" : "newsletter-email"}
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        aria-describedby={message ? `${compact ? "footer" : "newsletter"}-message` : undefined}
        className="min-h-12 min-w-0 flex-1 rounded-lg border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-blue-100/70 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-[#001B50] transition hover:bg-blue-50 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "loading" ? "Joining…" : "Get insights"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
      {message ? (
        <p id={`${compact ? "footer" : "newsletter"}-message`} className="text-sm text-rose-200" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}

