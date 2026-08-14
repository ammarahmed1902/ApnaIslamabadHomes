"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { cloneElement, isValidElement, useState, type ReactElement, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.email("Enter a valid email address."),
  phone: z.string().trim().max(30).optional(),
  subject: z.string().trim().min(3, "Tell us what you would like help with.").max(120),
  propertyId: z.string().trim().max(40).optional(),
  message: z.string().trim().min(20, "Please add a little more detail (at least 20 characters).").max(2000),
  website: z.string().max(0).optional(),
  consent: z.boolean().refine((value) => value, "Please confirm we may respond to this enquiry."),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm({
  defaultSubject = "Property guidance",
  defaultPropertyId = "",
}: {
  defaultSubject?: string;
  defaultPropertyId?: string;
}) {
  const [serverError, setServerError] = useState("");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: defaultSubject,
      propertyId: defaultPropertyId,
      consent: false,
      website: "",
    },
  });

  async function submit(values: ContactValues) {
    setServerError("");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values),
    });
    const payload = (await response.json()) as { message?: string; error?: string };
    if (!response.ok) {
      setServerError(payload.error ?? "We could not send your enquiry. Please try again.");
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7" role="status">
        <CheckCircle2 className="size-8 text-emerald-700" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold text-[#001B50]">Your enquiry is safely recorded.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">Our property team will review the details and follow up using the contact information you provided.</p>
      </div>
    );
  }

  const fieldClass = "mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#0044A1] focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Full name" error={errors.name?.message} required><input {...register("name")} className={fieldClass} autoComplete="name" /></Field>
        <Field id="contact-email" label="Email address" error={errors.email?.message} required><input {...register("email")} className={fieldClass} type="email" autoComplete="email" /></Field>
        <Field id="contact-phone" label="Phone number" hint="Optional"><input {...register("phone")} className={fieldClass} type="tel" autoComplete="tel" /></Field>
        <Field id="contact-property-id" label="Property ID" hint="Optional" error={errors.propertyId?.message}><input {...register("propertyId")} className={fieldClass} /></Field>
      </div>
      <Field id="contact-subject" label="What can we help with?" error={errors.subject?.message} required><input {...register("subject")} className={fieldClass} /></Field>
      <Field id="contact-message" label="Your message" error={errors.message?.message} required><textarea {...register("message")} className={`${fieldClass} min-h-36 py-3`} placeholder="Share your preferred location, budget, timing, or the property you are asking about." /></Field>
      <div className="hidden" aria-hidden="true"><label>Website<input {...register("website")} tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
        <input
          {...register("consent")}
          id="contact-consent"
          type="checkbox"
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "contact-consent-error" : undefined}
          className="mt-1 size-4 rounded border-slate-300 accent-[#0044A1]"
        />
        <span>I agree that Apna Islamabad Homes may use these details to respond to my enquiry.</span>
      </label>
      {errors.consent?.message ? <p id="contact-consent-error" className="text-sm font-medium text-rose-700">{errors.consent.message}</p> : null}
      {serverError ? <p className="rounded-lg bg-rose-50 p-3 text-sm font-medium text-rose-700" role="alert">{serverError}</p> : null}
      <button type="submit" disabled={isSubmitting} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-6 text-sm font-extrabold text-white transition hover:bg-[#003785] disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {isSubmitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
        {isSubmitting ? "Sending securely…" : "Send enquiry"}
      </button>
    </form>
  );
}

type FieldControlProps = {
  id?: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

function Field({ id, label, hint, error, required, children }: { id: string; label: string; hint?: string; error?: string; required?: boolean; children: ReactNode }) {
  const errorId = `${id}-error`;
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<FieldControlProps>, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })
    : children;

  return (
    <label htmlFor={id} className="block text-sm font-bold text-[#101828]">
      <span>{label}{required ? <span className="text-rose-700"> *</span> : null}{hint ? <span className="ml-2 font-normal text-slate-500">{hint}</span> : null}</span>
      {control}
      {error ? <span id={errorId} className="mt-1.5 block text-xs font-medium text-rose-700">{error}</span> : null}
    </label>
  );
}
