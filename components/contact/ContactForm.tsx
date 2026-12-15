"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

export function ContactForm({ subjects, defaultSubject }: { subjects: string[]; defaultSubject?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error);
      }
      setState("sent");
      setMsg("Thank you! We'll reply within one working day.");
      form.reset();
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error && err.message ? err.message : "Something went wrong.");
    }
  }

  const field = (k: keyof Errors) => cn("input", errors[k] && "!border-red-300");
  const err = (k: keyof Errors) =>
    errors[k] && (
      <p id={`c-${k}-error`} className="mt-1.5 text-xs text-red-300" role="alert">
        {errors[k]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-xs uppercase tracking-[0.2em] text-mute">
            Name *
          </label>
          <input id="c-name" name="name" autoComplete="name" className={field("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-error" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="c-email" className="text-xs uppercase tracking-[0.2em] text-mute">
            Email *
          </label>
          <input id="c-email" name="email" type="email" autoComplete="email" className={field("email")} aria-invalid={!!errors.email} />
          {err("email")}
        </div>
      </div>
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="c-phone" className="text-xs uppercase tracking-[0.2em] text-mute">
            Phone
          </label>
          <input id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="0300 1234567" className={field("phone")} aria-invalid={!!errors.phone} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="c-subject" className="text-xs uppercase tracking-[0.2em] text-mute">
            Subject
          </label>
          <select id="c-subject" name="subject" defaultValue={defaultSubject ?? subjects[0]} className="input bg-ink">
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="text-xs uppercase tracking-[0.2em] text-mute">
          Message *
        </label>
        <textarea id="c-message" name="message" rows={4} className={cn(field("message"), "resize-none")} aria-invalid={!!errors.message} />
        {err("message")}
      </div>
      <div className="hidden" aria-hidden>
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn-gold" disabled={state === "sending"}>
          {state === "sending" ? "Sending..." : "Send message"} <Icon name="arrowRight" size={16} />
        </button>
        <p className={cn("text-sm", state === "error" ? "text-red-300" : "text-gold-soft")} role="status" aria-live="polite">
          {state === "sent" || state === "error" ? msg : ""}
        </p>
      </div>
    </form>
  );
}
