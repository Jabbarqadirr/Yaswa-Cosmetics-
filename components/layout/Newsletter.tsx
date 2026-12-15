"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email");
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setState("done");
      setMessage("Welcome to the circle. Check your inbox soon.");
      form.reset();
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <div className="flex items-center gap-3 border-b border-gold/40 pb-2 focus-within:border-gold">
        <label htmlFor="nl-email" className="sr-only">
          Email address
        </label>
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="w-full bg-transparent py-3 text-base text-ivory placeholder:text-ivory/40 focus:outline-none"
        />
        <button type="submit" className="btn btn-gold shrink-0" disabled={state === "loading"}>
          {state === "loading" ? "Joining..." : "Subscribe"}
          <Icon name="arrowRight" size={16} />
        </button>
      </div>
      <p
        className={`mt-3 min-h-5 text-sm ${state === "error" ? "text-red-300" : "text-gold-soft"}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
