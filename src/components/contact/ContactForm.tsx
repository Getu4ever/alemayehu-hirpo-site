"use client";

import { FormEvent, useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { TurnstileField } from "@/components/forms/TurnstileField";

type FormState = {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
};

const initial: FormState = {
  name: "",
  email: "",
  inquiryType: "booking",
  message: "",
};

const inputClass =
  "w-full min-h-11 px-4 py-3 bg-surface border border-border text-ivory placeholder:text-muted focus:outline-none focus:border-gold transition-colors";

export function ContactForm() {
  const { t } = useLanguage();
  const formStartedAt = useRef<number | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>(initial);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
    setSuccess(false);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(t.formError);
      return;
    }

    const startedAt = formStartedAt.current ?? Date.now();
    setError(null);
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          website: honeypot.current?.value ?? "",
          formStartedAt: startedAt,
          turnstileToken,
        }),
      });
      if (!response.ok) {
        setError(t.contactSubmitError);
        return;
      }
      setSuccess(true);
      setForm(initial);
      formStartedAt.current = Date.now();
    } catch {
      setError(t.contactSubmitError);
    } finally {
      setSending(false);
      setTurnstileToken("");
      setTurnstileReset((version) => version + 1);
    }
  }

  const inquiryOptions = Object.entries(t.inquiryTypes) as [string, string][];

  return (
    <form onSubmit={onSubmit} className="relative space-y-6" noValidate>
      <label
        htmlFor="contact-website"
        className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        Leave this field empty
      </label>
      <input
        id="contact-website"
        name="website"
        type="text"
        ref={honeypot}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label={t.name} required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field id="email" label={t.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass}
          />
        </Field>
      </div>

      <Field id="inquiryType" label={t.inquiryType} required>
        <select
          id="inquiryType"
          name="inquiryType"
          required
          value={form.inquiryType}
          onChange={(e) => update("inquiryType", e.target.value)}
          className={cn(inputClass, "bg-charcoal")}
        >
          {inquiryOptions.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label={t.message} required>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={cn(inputClass, "resize-y min-h-32")}
        />
      </Field>

      <TurnstileField onToken={setTurnstileToken} resetVersion={turnstileReset} />

      {error ? (
        <p className="text-sm text-ethio-red" role="alert">
          {error}
        </p>
      ) : null}
      {success ? (
        <p className="text-sm text-gold" role="status">
          {t.contactSubmitted}
        </p>
      ) : (
        <p className="text-xs text-muted leading-relaxed">{t.contactDeliveryNote}</p>
      )}

      <Button type="submit" disabled={sending || !turnstileToken}>
        {sending ? t.newsletterSending : t.sendMessage}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs uppercase tracking-[0.16em] text-gold mb-2"
      >
        {label}
        {required ? <span className="text-muted"> *</span> : null}
      </label>
      {children}
    </div>
  );
}
