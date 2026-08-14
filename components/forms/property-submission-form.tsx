"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ImagePlus, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { formatPropertyPrice, propertyTypeLabel } from "@/lib/format";

const schema = z.object({
  purpose: z.enum(["SALE", "RENT"]),
  type: z.enum(["HOUSE", "APARTMENT", "FLAT", "PLOT", "COMMERCIAL", "OFFICE", "SHOP", "FARMHOUSE", "PENTHOUSE", "VILLA", "WAREHOUSE", "OTHER"]),
  location: z.string().trim().min(2, "Enter the area or society."),
  sector: z.string().trim().min(1, "Enter the sector, phase, or block."),
  address: z.string().trim().min(5, "Add enough address detail for review."),
  title: z.string().trim().min(8, "Write a clear property title.").max(120),
  description: z.string().trim().min(40, "Please describe the property in at least 40 characters.").max(2500),
  bedrooms: z.number().int().min(0).max(30),
  bathrooms: z.number().int().min(0).max(30),
  area: z.number().positive("Area must be greater than zero."),
  areaUnit: z.enum(["MARLA", "KANAL", "SQUARE_FEET", "SQUARE_YARDS", "SQUARE_METERS"]),
  price: z.number().positive("Enter the expected sale price or monthly rent."),
  name: z.string().trim().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Enter a valid contact number.").max(30),
  consent: z.boolean().refine((value) => value, "Please confirm the information is accurate."),
});

type Values = z.infer<typeof schema>;

const steps = ["Purpose", "Type", "Location", "Details", "Price", "Contact", "Photos", "Review"] as const;
const typeOptions = ["HOUSE", "APARTMENT", "FLAT", "PLOT", "COMMERCIAL", "OFFICE", "SHOP", "FARMHOUSE", "PENTHOUSE", "VILLA", "WAREHOUSE", "OTHER"] as const;
const fieldsByStep: (keyof Values)[][] = [
  ["purpose"],
  ["type"],
  ["location", "sector", "address"],
  ["title", "description", "bedrooms", "bathrooms", "area", "areaUnit"],
  ["price"],
  ["name", "email", "phone"],
  [],
  ["consent"],
];

export function PropertySubmissionForm() {
  const [step, setStep] = useState(0);
  const [photos, setPhotos] = useState<File[]>([]);
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    trigger,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      purpose: "SALE",
      type: "HOUSE",
      areaUnit: "MARLA",
      bedrooms: 0,
      bathrooms: 0,
      consent: false,
    },
  });
  const values = useWatch({ control }) as Values;
  const previews = useMemo(() => photos.map((photo) => ({ name: photo.name, size: `${(photo.size / 1024 / 1024).toFixed(1)} MB` })), [photos]);

  async function next() {
    if (await trigger(fieldsByStep[step])) setStep((value) => Math.min(value + 1, steps.length - 1));
  }

  async function submit(valuesToSend: Values) {
    setServerError("");
    try {
      let imageKeys: string[] = [];
      if (photos.length) {
        const media = new FormData();
        photos.forEach((photo) => media.append("images", photo));
        const uploadResponse = await fetch("/api/property-submissions/media", { method: "POST", body: media });
        const uploadPayload = (await uploadResponse.json()) as { keys?: string[]; error?: string };
        if (!uploadResponse.ok) throw new Error(uploadPayload.error ?? "The photos could not be uploaded.");
        imageKeys = uploadPayload.keys ?? [];
      }

      const response = await fetch("/api/property-submissions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...valuesToSend, imageKeys }),
      });
      const payload = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(payload.error ?? "The property could not be submitted.");
      setSubmitted(true);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "The property could not be submitted.");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8" role="status">
        <CheckCircle2 className="size-9 text-emerald-700" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold text-[#001B50]">Submitted for review</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Your property is recorded as pending review. Our team will verify the details before deciding whether it is ready for publication.</p>
      </div>
    );
  }

  const input = "mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm outline-none focus:border-[#0044A1] focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <ol className="mb-8 grid grid-cols-4 gap-2 sm:grid-cols-8" aria-label="Submission progress">
        {steps.map((label, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined} className="text-center">
            <span className={`mx-auto grid size-8 place-items-center rounded-full text-xs font-extrabold ${index < step ? "bg-emerald-600 text-white" : index === step ? "bg-[#0044A1] text-white" : "bg-slate-100 text-slate-500"}`}>{index < step ? <Check className="size-4" /> : index + 1}</span>
            <span className={`mt-2 hidden text-[11px] font-bold sm:block ${index === step ? "text-[#0044A1]" : "text-slate-500"}`}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="min-h-[360px] rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0044A1]">Step {step + 1} of {steps.length}</p>
        <h2 className="mt-2 text-2xl font-extrabold text-[#001B50]">{stepTitle(step)}</h2>

        {step === 0 ? <ChoiceGrid name="purpose" options={[{ value: "SALE", label: "Sell" }, { value: "RENT", label: "Rent out" }]} selected={values.purpose} onSelect={(value) => setValue("purpose", value as Values["purpose"], { shouldValidate: true })} /> : null}
        {step === 1 ? <ChoiceGrid name="type" options={typeOptions.map((value) => ({ value, label: propertyTypeLabel(value) }))} selected={values.type} onSelect={(value) => setValue("type", value as Values["type"], { shouldValidate: true })} /> : null}
        {step === 2 ? <div className="mt-6 grid gap-5 sm:grid-cols-2"><Field label="Area or society" error={errors.location?.message}><input {...register("location")} className={input} placeholder="e.g. F-11 or DHA Islamabad" /></Field><Field label="Sector, phase, or block" error={errors.sector?.message}><input {...register("sector")} className={input} placeholder="e.g. F-11/2" /></Field><div className="sm:col-span-2"><Field label="Property address" error={errors.address?.message}><input {...register("address")} className={input} placeholder="Enough detail for our verification team" /></Field></div></div> : null}
        {step === 3 ? <div className="mt-6 grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2"><Field label="Property title" error={errors.title?.message}><input {...register("title")} className={input} placeholder="A clear, factual headline" /></Field></div><div className="sm:col-span-2"><Field label="Description" error={errors.description?.message}><textarea {...register("description")} className={`${input} min-h-32 py-3`} placeholder="Describe condition, layout, access, standout features, and anything a serious buyer or tenant should know." /></Field></div><Field label="Bedrooms" error={errors.bedrooms?.message}><input {...register("bedrooms", { valueAsNumber: true })} className={input} type="number" min="0" /></Field><Field label="Bathrooms" error={errors.bathrooms?.message}><input {...register("bathrooms", { valueAsNumber: true })} className={input} type="number" min="0" /></Field><Field label="Area" error={errors.area?.message}><input {...register("area", { valueAsNumber: true })} className={input} type="number" min="0" step="0.1" /></Field><Field label="Area unit" error={errors.areaUnit?.message}><select {...register("areaUnit")} className={input}><option value="MARLA">Marla</option><option value="KANAL">Kanal</option><option value="SQUARE_FEET">Square feet</option><option value="SQUARE_YARDS">Square yards</option><option value="SQUARE_METERS">Square metres</option></select></Field></div> : null}
        {step === 4 ? <div className="mt-6 max-w-lg"><Field label={values.purpose === "RENT" ? "Expected monthly rent (PKR)" : "Expected sale price (PKR)"} error={errors.price?.message}><input {...register("price", { valueAsNumber: true })} className={input} type="number" min="1" placeholder="Enter the amount in rupees" /></Field>{values.price ? <p className="mt-3 rounded-lg bg-blue-50 p-3 text-sm font-bold text-[#0044A1]">Displayed as: {formatPropertyPrice(Number(values.price), values.purpose)}</p> : null}</div> : null}
        {step === 5 ? <div className="mt-6 grid gap-5 sm:grid-cols-2"><Field label="Full name" error={errors.name?.message}><input {...register("name")} className={input} autoComplete="name" /></Field><Field label="Email" error={errors.email?.message}><input {...register("email")} className={input} type="email" autoComplete="email" /></Field><Field label="Phone / WhatsApp" error={errors.phone?.message}><input {...register("phone")} className={input} type="tel" autoComplete="tel" /></Field></div> : null}
        {step === 6 ? <div className="mt-6"><label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-6 text-center hover:border-[#0044A1]"><ImagePlus className="size-8 text-[#0044A1]" aria-hidden="true" /><span className="mt-3 font-extrabold text-[#001B50]">Add up to 8 property photos</span><span className="mt-1 text-sm text-slate-500">JPEG, PNG, or WebP. Maximum 8 MB each.</span><input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => setPhotos(Array.from(event.target.files ?? []).slice(0, 8))} /></label>{previews.length ? <ul className="mt-4 grid gap-2 sm:grid-cols-2">{previews.map((photo) => <li key={photo.name} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"><span className="block truncate font-semibold text-slate-800">{photo.name}</span><span className="text-xs text-slate-500">{photo.size}</span></li>)}</ul> : <p className="mt-3 text-sm text-slate-500">You can continue without photos; the review team will request them before publication.</p>}</div> : null}
        {step === 7 ? <div className="mt-6 space-y-5"><dl className="grid gap-4 rounded-xl bg-[#F7F9FC] p-5 sm:grid-cols-2"><Review label="Intent" value={values.purpose === "SALE" ? "Sell" : "Rent out"} /><Review label="Type" value={propertyTypeLabel(values.type)} /><Review label="Location" value={`${values.location}, ${values.sector}`} /><Review label="Area" value={`${values.area} ${values.areaUnit?.replaceAll("_", " ").toLowerCase()}`} /><Review label="Expected price" value={values.price ? formatPropertyPrice(Number(values.price), values.purpose) : "—"} /><Review label="Photos" value={`${photos.length} selected`} /></dl><label className="flex items-start gap-3 text-sm leading-6 text-slate-600"><input {...register("consent")} type="checkbox" className="mt-1 size-4 accent-[#0044A1]" /><span>I confirm these details are accurate to the best of my knowledge and may be reviewed before publication.</span></label>{errors.consent?.message ? <p className="text-sm font-medium text-rose-700">{errors.consent.message}</p> : null}</div> : null}
      </div>

      {serverError ? <p className="mt-4 rounded-lg bg-rose-50 p-3 text-sm font-medium text-rose-700" role="alert">{serverError}</p> : null}
      <div className="mt-5 flex items-center justify-between gap-3">
        <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0 || isSubmitting} className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-bold text-slate-700 disabled:invisible"><ArrowLeft className="size-4" /> Back</button>
        {step < steps.length - 1 ? <button type="button" onClick={next} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#0044A1] px-6 text-sm font-extrabold text-white hover:bg-[#003785]">Continue <ArrowRight className="size-4" /></button> : <button type="submit" disabled={isSubmitting} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#0044A1] px-6 text-sm font-extrabold text-white disabled:opacity-70">{isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}{isSubmitting ? "Submitting…" : "Submit for review"}</button>}
      </div>
    </form>
  );
}

function stepTitle(step: number) {
  return ["What would you like to do?", "What kind of property is it?", "Where is the property?", "Describe the property", "Set your expectation", "How should we contact you?", "Add useful photos", "Review before submitting"][step];
}

function ChoiceGrid({ name, options, selected, onSelect }: { name: string; options: { value: string; label: string }[]; selected?: string; onSelect: (value: string) => void }) {
  return <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="radiogroup" aria-label={name}>{options.map((option) => <button key={option.value} type="button" role="radio" aria-checked={selected === option.value} onClick={() => onSelect(option.value)} className={`min-h-14 rounded-xl border px-4 text-left text-sm font-extrabold transition ${selected === option.value ? "border-[#0044A1] bg-blue-50 text-[#0044A1] ring-2 ring-blue-100" : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"}`}>{option.label}</button>)}</div>;
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="block text-sm font-bold text-[#101828]">{label}{children}{error ? <span className="mt-1.5 block text-xs font-medium text-rose-700">{error}</span> : null}</label>;
}

function Review({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</dt><dd className="mt-1 text-sm font-extrabold capitalize text-[#001B50]">{value}</dd></div>;
}
