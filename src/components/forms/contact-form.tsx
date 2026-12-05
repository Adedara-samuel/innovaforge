"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { budgetOptions, contactSchema, engagementOptions, serviceOptions, type ContactInput } from "@/lib/contact-schema";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", company: "", email: "", phone: "", service: "", budget: "", description: "", consent: false, website: "" },
  });

  // Preselect the service from ?service= without making the page dynamic.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted && serviceOptions.some((o) => o.value === wanted)) setValue("service", wanted);
  }, [setValue]);

  const props = (name: keyof ContactInput) => ({
    id: name,
    className: "field",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  async function onSubmit(data: ContactInput) {
    setServerError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setServerError(body.error ?? "We could not send your message. Please try again.");
        return;
      }
      reset();
      setStatus("sent");
    } catch {
      setServerError("No connection. Check your network and try again.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-lg border border-cyan bg-panel p-8">
        <h2 className="text-2xl!">Enquiry sent</h2>
        <p className="mt-3 text-muted">Thank you. We have your message and will reply to the email address you gave.</p>
        <button type="button" className="btn btn-secondary mt-6" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id="name" label="Name" error={errors.name?.message}><input {...props("name")} autoComplete="name" /></Field>
      <Field id="company" label="Company or organisation" error={errors.company?.message}><input {...props("company")} autoComplete="organization" /></Field>
      <Field id="email" label="Email" error={errors.email?.message}><input type="email" {...props("email")} autoComplete="email" /></Field>
      <Field id="phone" label="Phone number" error={errors.phone?.message}><input type="tel" {...props("phone")} autoComplete="tel" /></Field>
      <Field id="service" label="Service of interest" error={errors.service?.message}>
        <select {...props("service")}>
          <option value="">Choose a service</option>
          {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </Field>
      <Field id="engagement" label="Preferred engagement type" error={errors.engagement?.message}>
        <select {...props("engagement")}>
          <option value="">Choose an engagement type</option>
          {engagementOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field id="budget" label="Project budget (optional)" error={errors.budget?.message}>
          <select {...props("budget")}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="description" label="Project description" error={errors.description?.message}><textarea rows={6} {...props("description")} /></Field>
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" className="mt-1 size-4 accent-blue" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-error" : undefined} {...register("consent")} />
          <span>I agree to my details being used to respond to this enquiry, as described in the <Link href="/privacy" className="link">privacy notice</Link>.</span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-1.5 text-sm text-danger">{errors.consent.message}</p>}
      </div>
      {serverError && <p role="alert" className="rounded border border-danger p-4 text-danger sm:col-span-2">{serverError}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto">{isSubmitting ? "Sending…" : "Send enquiry"}</button>
      </div>
    </form>
  );
}
