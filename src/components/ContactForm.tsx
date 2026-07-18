"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const name = String(data.get("name") ?? "");
        const email = String(data.get("email") ?? "");
        const message = String(data.get("message") ?? "");
        const subject = encodeURIComponent(`Message from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:hello@tulkul.in?subject=${subject}&body=${body}`;
        setSent(true);
      }}
    >
      <div>
        <label htmlFor="name" className="text-sm text-walnut">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="mt-1 w-full rounded-lg border border-tan-dark bg-cream px-4 py-2.5 text-ink outline-none focus:border-rust"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm text-walnut">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-lg border border-tan-dark bg-cream px-4 py-2.5 text-ink outline-none focus:border-rust"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm text-walnut">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1 w-full rounded-lg border border-tan-dark bg-cream px-4 py-2.5 text-ink outline-none focus:border-rust"
        />
      </div>
      <button
        type="submit"
        className="rounded-full bg-rust px-8 py-3 text-sm font-medium uppercase tracking-wider text-cream transition-colors hover:bg-rust-dark"
      >
        Send Message
      </button>
      {sent && (
        <p className="text-sm text-walnut-light">
          Opening your email client — thank you for writing in.
        </p>
      )}
    </form>
  );
}
