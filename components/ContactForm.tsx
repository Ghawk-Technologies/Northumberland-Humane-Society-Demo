"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Frontend-only demo — no backend wired up. Client will connect this
    // to email/CRM (e.g. Formspree, a serverless function) after launch.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-golden-amber/40 bg-golden-amber/10 p-8 text-center">
        <p className="font-display text-2xl font-semibold text-teal-ink">Thank you!</p>
        <p className="mt-2 text-teal-ink/75">
          This is a demo form — no message was actually sent. We&apos;ll wire this up to
          real email delivery when the site goes live.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-tag">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-2 w-full rounded-xl border border-teal-ink/15 bg-white/70 px-4 py-3 font-body text-teal-ink outline-none transition focus:border-burnt-terracotta focus:ring-2 focus:ring-burnt-terracotta/20"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-tag">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-xl border border-teal-ink/15 bg-white/70 px-4 py-3 font-body text-teal-ink outline-none transition focus:border-burnt-terracotta focus:ring-2 focus:ring-burnt-terracotta/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="text-tag">
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          className="mt-2 w-full rounded-xl border border-teal-ink/15 bg-white/70 px-4 py-3 font-body text-teal-ink outline-none transition focus:border-burnt-terracotta focus:ring-2 focus:ring-burnt-terracotta/20"
        >
          <option>General Inquiry</option>
          <option>Adoption Question</option>
          <option>Volunteering</option>
          <option>Found / Lost Pet</option>
          <option>Donation</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-tag">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-xl border border-teal-ink/15 bg-white/70 px-4 py-3 font-body text-teal-ink outline-none transition focus:border-burnt-terracotta focus:ring-2 focus:ring-burnt-terracotta/20"
        />
      </div>

      <button type="submit" className="btn-adopt w-full sm:w-auto">
        Send Message
      </button>
    </form>
  );
}
