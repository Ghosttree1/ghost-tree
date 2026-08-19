"use client";

import { useState } from "react";
import { site } from "@/data/site";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Contact form. Posts to /app/api/contact/route.ts.
 * That route is a stub today (it validates and returns success); wire it to a
 * real email service to start receiving messages. A mailto fallback is shown
 * if submission fails so no lead is ever lost.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        "Something went wrong sending your message. Please call or email us directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-md border border-sage/30 bg-sage/10 p-6">
        <h3 className="heading text-xl text-sage-dark">Thanks — message sent!</h3>
        <p className="mt-2 text-charcoal-700">
          We&apos;ll get back to you as soon as we can. For anything urgent,
          call {site.contact.phone}.
        </p>
        <button
          className="btn-outline mt-4"
          onClick={() => setStatus("idle")}
          type="button"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-md border border-charcoal/20 bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/30";
  const label = "block text-sm font-semibold text-charcoal mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name <span className="text-rust-dark">*</span>
          </label>
          <input id="name" name="name" required className={field} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={field}
            autoComplete="tel"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={label}>
          Email <span className="text-rust-dark">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={field}
          autoComplete="email"
        />
      </div>

      <div>
        <label htmlFor="lookingFor" className={label}>
          What are you looking for?
        </label>
        <input
          id="lookingFor"
          name="lookingFor"
          className={field}
          placeholder="e.g. show lamb feed, oil pipe, supplements…"
        />
      </div>

      <div>
        <label htmlFor="message" className={label}>
          Message <span className="text-rust-dark">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={field}
        />
      </div>

      {status === "error" && (
        <div className="rounded-md border border-rust/30 bg-rust/5 p-4 text-sm text-rust-dark">
          {error}{" "}
          <a
            className="font-semibold underline"
            href={`mailto:${site.contact.email}`}
          >
            Email us directly
          </a>
          .
        </div>
      )}

      <button
        type="submit"
        className="btn-primary w-full sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
